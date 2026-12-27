import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import fr from "./locales/fr.json";
import en from "./locales/en.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
    },
    fallbackLng: "fr",
    supportedLngs: ["fr", "en"],
    interpolation: { escapeValue: false },
    detection: {
      // ?lang=fr|en (links from the CVs) wins over the remembered choice, then the browser.
      order: ["querystring", "localStorage", "navigator"],
      lookupQuerystring: "lang",
      caches: ["localStorage"],
    },
  });

// Keep <html lang> in sync with the active language (SEO + screen readers).
const syncHtmlLang = (lng: string) => {
  if (typeof document !== "undefined")
    document.documentElement.lang = lng.startsWith("en") ? "en" : "fr";
};
if (i18n.language) syncHtmlLang(i18n.language);
i18n.on("languageChanged", syncHtmlLang);

// Drop ?lang once applied, so that a reload keeps a language switched by hand.
if (typeof window !== "undefined") {
  const url = new URL(window.location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
  }
}

export default i18n;
