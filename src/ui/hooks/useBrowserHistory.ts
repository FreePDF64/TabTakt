import { useCallback, useEffect, useState } from "react";
import {
  type HistoryEntry,
  type HistoryRange,
  historyPermission,
  searchBrowserHistory,
} from "../../platform/repository/HistoryRepository";

type HistoryAccess =
  | "checking"
  | "denied"
  | "allowed"
  | "unavailable"
  | "error";
type HistoryResult = {
  key: string;
  entries: HistoryEntry[];
  capped: boolean;
  error: boolean;
};

const useBrowserHistory = (
  enabled: boolean,
  query: string,
  range: HistoryRange = "all",
) => {
  const [access, setAccess] = useState<HistoryAccess>("checking");
  const [result, setResult] = useState<HistoryResult | null>(null);
  const [revision, setRevision] = useState(0);
  const [busy, setBusy] = useState(false);
  const [permissionError, setPermissionError] = useState(false);
  const key = JSON.stringify([query.trim(), range]);

  useEffect(() => {
    if (!enabled) {
      setAccess("checking");
      setResult(null);
      return;
    }
    if (chrome.extension.inIncognitoContext || !chrome.permissions) {
      setAccess("unavailable");
      return;
    }
    let alive = true;
    let generation = 0;
    const check = () => {
      const current = ++generation;
      void chrome.permissions.contains(historyPermission).then(
        (allowed) => {
          if (alive && generation === current) {
            setAccess(allowed ? "allowed" : "denied");
            if (!allowed) setResult(null);
          }
        },
        () => {
          if (alive && generation === current) {
            setResult(null);
            setAccess("error");
          }
        },
      );
    };
    const added = (permissions: chrome.permissions.Permissions) => {
      if (permissions.permissions?.includes("history")) check();
    };
    const removed = (permissions: chrome.permissions.Permissions) => {
      if (permissions.permissions?.includes("history")) {
        ++generation;
        setResult(null);
        setAccess("denied");
      }
    };
    chrome.permissions.onAdded.addListener(added);
    chrome.permissions.onRemoved.addListener(removed);
    check();
    return () => {
      alive = false;
      chrome.permissions.onAdded.removeListener(added);
      chrome.permissions.onRemoved.removeListener(removed);
    };
  }, [enabled]);

  const changePermission = useCallback(async (grant: boolean) => {
    setBusy(true);
    setPermissionError(false);
    try {
      // Called directly from a click handler; request must have a user gesture.
      if (grant) {
        const allowed = await chrome.permissions.request(historyPermission);
        setAccess(allowed ? "allowed" : "denied");
      } else {
        await chrome.permissions.remove(historyPermission);
        const allowed = await chrome.permissions.contains(historyPermission);
        setAccess(allowed ? "allowed" : "denied");
        if (!allowed) setResult(null);
      }
    } catch {
      setPermissionError(true);
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled || access !== "allowed") return;
    if (!chrome.history) {
      setAccess("unavailable");
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setRevision((value) => value + 1), 300);
    };
    const removed = () => {
      // Do not retain deleted history on screen until the next search finishes.
      setResult(null);
      clearTimeout(timer);
      setRevision((value) => value + 1);
    };
    const api = chrome.history;
    api.onVisited.addListener(refresh);
    api.onVisitRemoved.addListener(removed);
    return () => {
      clearTimeout(timer);
      api.onVisited.removeListener(refresh);
      api.onVisitRemoved.removeListener(removed);
    };
  }, [enabled, access]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: revision triggers a fresh browser query after a history change.
  useEffect(() => {
    if (!enabled || access !== "allowed" || !chrome.history) return;
    let alive = true;
    const timer = setTimeout(
      () => {
        void searchBrowserHistory(query, range).then(
          (data) => {
            if (alive) setResult({ key, ...data, error: false });
          },
          () => {
            if (alive)
              setResult({ key, entries: [], capped: false, error: true });
          },
        );
      },
      query.trim() ? 200 : 0,
    );
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [enabled, access, key, query, range, revision]);

  const current =
    enabled && access === "allowed" && result?.key === key ? result : null;
  return {
    access,
    entries: current?.entries ?? [],
    capped: current?.capped ?? false,
    loading:
      enabled &&
      (access === "checking" || (access === "allowed" && current === null)),
    error: current?.error || access === "error" || permissionError,
    count:
      !enabled ||
      access === "denied" ||
      access === "unavailable" ||
      access === "error" ||
      current?.error
        ? null
        : current?.entries.length,
    busy,
    changePermission,
  };
};

export default useBrowserHistory;
export type BrowserHistoryState = ReturnType<typeof useBrowserHistory>;
