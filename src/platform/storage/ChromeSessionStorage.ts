export namespace ChromeSessionStorage {
  const TAB_LAST_ACCESSES_KEY = "tab_last_accesses_in_session";

  // TabLastAccesses
  type TabLastAccessesStorageObject = {
    [TAB_LAST_ACCESSES_KEY]: {
      [tabHashKey: string]: {
        lastActivatedAt: string;
      };
    };
  };
  export const getTabLastAccesses = async () => {
    const { [TAB_LAST_ACCESSES_KEY]: lastAccessesInSession = {} } =
      (await chrome.storage.session.get(
        TAB_LAST_ACCESSES_KEY,
      )) as TabLastAccessesStorageObject;

    return lastAccessesInSession;
  };
  export const updateTabLastAccesses = async (
    tabId: number,
    lastActivatedAt: Date,
  ) => {
    const { [TAB_LAST_ACCESSES_KEY]: lastAccessesInSession = {} } =
      (await chrome.storage.session.get(
        TAB_LAST_ACCESSES_KEY,
      )) as TabLastAccessesStorageObject;
    await chrome.storage.session.set({
      [TAB_LAST_ACCESSES_KEY]: {
        ...lastAccessesInSession,
        [tabId]: {
          lastActivatedAt: lastActivatedAt.toISOString(),
        },
      },
    });
  };
  export const cleanupTabLastAccesses = async (tabId: number) => {
    const { [TAB_LAST_ACCESSES_KEY]: lastAccesses = {} } =
      (await chrome.storage.session.get(
        TAB_LAST_ACCESSES_KEY,
      )) as TabLastAccessesStorageObject;
    delete lastAccesses[tabId];
    await chrome.storage.session.set({
      [TAB_LAST_ACCESSES_KEY]: lastAccesses,
    });
  };
}
