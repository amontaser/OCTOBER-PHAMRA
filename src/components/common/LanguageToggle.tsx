import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";

export function LanguageToggle() {
  const { i18n } = useTranslation();
  const isAr = i18n.language?.startsWith("ar");

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = isAr ? "ar" : "en";
      document.documentElement.dir = isAr ? "rtl" : "ltr";
    }
  }, [isAr]);

  return (
    <button
      type="button"
      onClick={() => {
        const next = isAr ? "en" : "ar";
        i18n.changeLanguage(next);
        if (typeof window !== "undefined") {
          window.localStorage.setItem("op_lang", next);
        }
      }}
      className="font-display inline-flex items-center gap-2 text-white hover:opacity-80 transition-opacity"
      aria-label="Toggle language"
    >
      <Globe className="h-6 w-6" strokeWidth={2} />
      <span className="text-base font-semibold">{isAr ? "العربية" : "English"}</span>
      <ChevronDown className="h-4 w-4" strokeWidth={2} />
    </button>
  );
}
