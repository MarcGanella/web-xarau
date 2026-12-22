import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import esCommon from "./resources/es/common.json";
import caCommon from "./resources/ca/common.json";
import esHome from "./resources/es/home.json";
import caHome from "./resources/ca/home.json";
import esZones from "./resources/es/zones.json";
import caZones from "./resources/ca/zones.json";
import esZoneDetail from "./resources/es/zoneDetail.json";
import caZoneDetail from "./resources/ca/zoneDetail.json";

const resources = {
  es: {
    common: esCommon,
    home: esHome,
    zones: esZones,
    zoneDetail: esZoneDetail,
  },
  ca: {
    common: caCommon,
    home: caHome,
    zones: caZones,
    zoneDetail: caZoneDetail,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .on("languageChanged", (language) => {
    document.documentElement.lang = language;
  })
  .init({
    resources,
    supportedLngs: ["es", "ca"],
    fallbackLng: "es",
    ns: ["common", "home", "zones", "zoneDetail"],
    defaultNS: "common",
    interpolation: { escapeValue: false },
    detection: {
      // Al entrar, ?lang= tiene prioridad sobre la preferencia guardada.
      order: ["querystring", "localStorage"],
      lookupQuerystring: "lang",
      caches: ["localStorage"],
      convertDetectedLanguage: (language) =>
        language.toLowerCase() === "ca" ? "ca" : "es",
    },
  });

export default i18n;
