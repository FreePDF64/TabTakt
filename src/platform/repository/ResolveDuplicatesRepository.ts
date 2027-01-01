export const RESOLVE_DUPLICATES_REQUEST = "tabtakt:resolveAllDuplicates";

export type ResolveDuplicatesResult = { closed: number; failed: number };
export type ResolveDuplicatesResponse =
  | { ok: true; result: ResolveDuplicatesResult }
  | { ok: false };

export const resolveAllDuplicatesInBackground =
  async (): Promise<ResolveDuplicatesResult> => {
    const response: ResolveDuplicatesResponse =
      await chrome.runtime.sendMessage({
        type: RESOLVE_DUPLICATES_REQUEST,
      });
    if (!response?.ok) throw new Error("Duplicate cleanup failed");
    return response.result;
  };
