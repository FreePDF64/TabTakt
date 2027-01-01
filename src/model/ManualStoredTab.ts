// Create a stored tab using local URL parsing only. No metadata or icon
// requests are made for addresses entered into the saved-tab form.
export const createManualStoredTab = (
  input: string,
  title: string | null,
): { url: string; title: string; favIconUrl: null } | null => {
  const value = input.trim();
  if (!value) return null;

  // Allow addresses without a scheme, including hostnames with a port.
  // Never reinterpret an explicit non-web scheme as a web address.
  if (
    /^[a-z][a-z\d+.-]*:/i.test(value) &&
    !/^https?:\/\//i.test(value) &&
    !/^[^:/?#\s]+:\d+(?:[/?#]|$)/.test(value)
  ) {
    return null;
  }

  try {
    const url = new URL(
      /^https?:\/\//i.test(value) ? value : `https://${value}`,
    );
    if (!url.hostname || url.username || url.password) return null;
    return {
      url: url.href,
      title: title?.trim() || url.href,
      favIconUrl: null,
    };
  } catch {
    return null;
  }
};
