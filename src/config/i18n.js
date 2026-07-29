import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../locales/en/translation.json";
import ar from "../locales/ar/translation.json";

const storedUi = JSON.parse(localStorage.getItem("ziad-phone-ui") || "null");
const initialLanguage = storedUi?.state?.language || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLanguage,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
