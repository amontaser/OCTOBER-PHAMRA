import { ReactNode, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

function LanguageSync() {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("op_lang");
    const next =
      stored && ["en", "ar"].includes(stored)
        ? stored
        : window.navigator.language?.startsWith("ar")
          ? "ar"
          : "en";
    if (i18n.language !== next) {
      i18n.changeLanguage(next);
    }
  }, [i18n]);

  return null;
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <LanguageSync />
      <Header />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  );
}
