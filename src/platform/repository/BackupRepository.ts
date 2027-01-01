import { tabGroupColors } from "../../model/TabContainer";
import { ChromeLocalStorage } from "../storage/ChromeLocalStorage";

type StoredWindow = ChromeLocalStorage.SerializedStoredWindow;
type StoredGroup = ChromeLocalStorage.SerializedStoredTabGroup;
type StoredTab = ChromeLocalStorage.SerializedStoredTab;
type StoredChild = StoredWindow["children"][number];

export const MAX_BACKUP_BYTES = 20 * 1024 * 1024;
export type BackupMode = "merge" | "replace";
export type Backup = {
  format: "TabTakt";
  version: 1;
  exportedAt: string;
  windows: StoredWindow[];
  groups: StoredGroup[];
};

const invalid = (): never => {
  throw new Error("Invalid TabTakt backup");
};
const record = (value: unknown): Record<string, unknown> => {
  if (!value || typeof value !== "object" || Array.isArray(value)) invalid();
  return value as Record<string, unknown>;
};
const array = (value: unknown): unknown[] => {
  if (!Array.isArray(value)) invalid();
  return value as unknown[];
};
const nonemptyArray = (value: unknown) => {
  const values = array(value);
  if (!values.length) invalid();
  return values;
};
const string = (value: unknown): string => {
  if (typeof value !== "string") invalid();
  return value as string;
};
const uid = (value: unknown, used: Set<string>) => {
  const id = string(value);
  if (!id.trim() || used.has(id)) invalid();
  used.add(id);
  return id;
};
const date = (value: unknown) => {
  const result = string(value);
  if (!Number.isFinite(Date.parse(result))) invalid();
  return result;
};
const url = (value: unknown) => {
  const result = string(value);
  const parsed = new URL(result);
  if (["javascript:", "vbscript:"].includes(parsed.protocol)) invalid();
  return result;
};
const tab = (value: unknown, used: Set<string>): StoredTab => {
  const item = record(value);
  if (item.type !== "tab") invalid();
  return {
    type: "tab",
    internalUid: uid(item.internalUid, used),
    title: string(item.title),
    url: url(item.url),
    favIconUrl:
      item.favIconUrl == null || item.favIconUrl === ""
        ? null
        : url(item.favIconUrl),
  };
};
const group = (value: unknown, used: Set<string>, nested: boolean) => {
  const item = record(value);
  if (item.type !== "tabGroup") invalid();
  const color = tabGroupColors.find((color) => color === item.color);
  if (!color) invalid();
  return {
    type: "tabGroup" as const,
    internalUid: uid(item.internalUid, used),
    // Chrome allows an unnamed tab group.
    name: item.name === undefined ? "" : string(item.name),
    color,
    ...(nested && item.storedAt === undefined
      ? {}
      : { storedAt: date(item.storedAt) }),
    children: nonemptyArray(item.children).map((child) => tab(child, used)),
  };
};
const windowEntry = (value: unknown, topLevel: Set<string>): StoredWindow => {
  const item = record(value);
  if (item.type !== "window") invalid();
  const internalUid = uid(item.internalUid, topLevel);
  const used = new Set([internalUid]);
  const children: StoredChild[] = nonemptyArray(item.children).map(
    (value, index) => {
      const child = record(value);
      if (child.type === "tab") return tab(child, used);
      if (child.type === "tabGroup") return group(child, used, true);
      // Pinned tabs must precede all other tabs as in Chrome's saved model.
      if (child.type !== "pinned" || index !== 0) invalid();
      return {
        type: "pinned",
        internalUid: uid(child.internalUid, used),
        children: nonemptyArray(child.children).map((item) => tab(item, used)),
      };
    },
  );
  return {
    type: "window",
    internalUid,
    name: string(item.name),
    storedAt: date(item.storedAt),
    children,
  };
};
const standaloneGroup = (
  value: unknown,
  topLevel: Set<string>,
): StoredGroup => {
  const item = record(value);
  const result = group(item, new Set(), false);
  uid(result.internalUid, topLevel);
  return { ...result, storedAt: date(item.storedAt) };
};

const validateBackup = (value: unknown): Backup => {
  const root = record(value);
  if (root.format !== "TabTakt" || root.version !== 1) invalid();
  const windows = new Set<string>();
  const groups = new Set<string>();
  return {
    format: "TabTakt",
    version: 1,
    exportedAt: date(root.exportedAt),
    windows: array(root.windows).map((item) => windowEntry(item, windows)),
    groups: array(root.groups).map((item) => standaloneGroup(item, groups)),
  };
};

export const parseBackup = (text: string): Backup =>
  validateBackup(JSON.parse(text.replace(/^\uFEFF/, "")));

export const exportBackup = async (): Promise<string> => {
  const stored = await ChromeLocalStorage.getStoredBackup();
  return JSON.stringify(
    validateBackup({
      format: "TabTakt",
      version: 1,
      exportedAt: new Date().toISOString(),
      ...stored,
    }),
    null,
    2,
  );
};

const merge = <T extends { internalUid: string }>(
  current: T[],
  imported: T[],
) => {
  const existing = new Set(current.map((item) => item.internalUid));
  return [
    ...current,
    ...imported.filter((item) => !existing.has(item.internalUid)),
  ];
};

export const importBackup = async (backup: Backup, mode: BackupMode) => {
  // Validate again before any storage write. Never open tabs from an import.
  const validated = validateBackup(backup);
  if (mode !== "merge" && mode !== "replace") invalid();
  const current = await ChromeLocalStorage.getStoredBackup();
  const windows =
    mode === "merge"
      ? merge(current.windows, validated.windows)
      : validated.windows;
  const groups =
    mode === "merge"
      ? merge(current.groups, validated.groups)
      : validated.groups;
  await ChromeLocalStorage.updateStoredBackup(windows, groups);
  return {
    windows:
      mode === "merge"
        ? windows.length - current.windows.length
        : windows.length,
    groups:
      mode === "merge" ? groups.length - current.groups.length : groups.length,
  };
};
