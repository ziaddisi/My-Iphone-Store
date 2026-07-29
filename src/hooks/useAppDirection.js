import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import useUiStore from "../store/uiStore";

export default function useAppDirection() {
  const { i18n } = useTranslation();
  const { language, theme } = useUiStore();

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [i18n, language]);

  useEffect(() => {
    document.documentElement.dataset.bsTheme = theme;
    document.body.classList.toggle("app-dark", theme === "dark");
  }, [theme]);
}
