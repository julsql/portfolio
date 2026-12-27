import { beforeEach, describe, expect, it, vi } from "vitest";

async function loadAt(path: string) {
  window.history.replaceState(null, "", path);
  vi.resetModules();
  const { default: i18n } = await import("./index");
  return i18n;
}

describe("language selection", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it.each([
    ["en-US", "en"],
    ["fr-FR", "fr"],
    ["de-DE", "fr"],
  ])("follows the browser (%s gives %s) without ?lang", async (browser, expected) => {
    vi.spyOn(window.navigator, "languages", "get").mockReturnValue([browser]);
    vi.spyOn(window.navigator, "language", "get").mockReturnValue(browser);
    expect((await loadAt("/")).resolvedLanguage).toBe(expected);
  });

  it.each(["fr", "en"])("forces %s with ?lang whatever the browser says", async (lang) => {
    vi.spyOn(window.navigator, "languages", "get").mockReturnValue([lang === "fr" ? "en" : "fr"]);
    expect((await loadAt(`/?lang=${lang}`)).resolvedLanguage).toBe(lang);
  });

  it("uses ?lang over the remembered language, then removes it from the URL", async () => {
    window.localStorage.setItem("i18nextLng", "fr");
    expect((await loadAt("/?lang=en")).resolvedLanguage).toBe("en");
    expect(window.location.search).toBe("");
  });

  it("ignores an unsupported ?lang and follows the browser", async () => {
    vi.spyOn(window.navigator, "languages", "get").mockReturnValue(["en-US"]);
    expect((await loadAt("/?lang=de")).resolvedLanguage).toBe("en");
  });
});
