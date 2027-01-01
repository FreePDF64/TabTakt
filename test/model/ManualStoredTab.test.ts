import { createManualStoredTab } from "../../src/model/ManualStoredTab";

describe("createManualStoredTab", () => {
  it("uses the URL as the default title without fetching metadata", () => {
    expect(createManualStoredTab("example.org/path?x=1", null)).toEqual({
      url: "https://example.org/path?x=1",
      title: "https://example.org/path?x=1",
      favIconUrl: null,
    });
  });

  it("retains a manually entered title and normalizes whitespace", () => {
    expect(createManualStoredTab(" HTTP://example.org ", " Example ")).toEqual({
      url: "http://example.org/",
      title: "Example",
      favIconUrl: null,
    });
  });

  it("allows local web addresses with a port", () => {
    expect(createManualStoredTab("localhost:8080/path", "")?.url).toBe(
      "https://localhost:8080/path",
    );
  });

  it.each([
    "",
    "   ",
    "https://",
    "https://bad host",
    "javascript:alert(1)",
    "file:///tmp/test",
    "ftp://example.org",
    "chrome://settings",
    "https://user:password@example.org",
  ])("rejects invalid or unsupported addresses: %s", (url) => {
    expect(createManualStoredTab(url, null)).toBeNull();
  });
});
