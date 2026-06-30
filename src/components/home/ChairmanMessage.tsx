import { useTranslation } from "react-i18next";
import { a } from "@/assets";

export function ChairmanMessage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  return (
    <section className="container-page py-20" dir={isRtl ? "rtl" : "ltr"}>
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-center">
        <div className="relative">
          <img loading="lazy" decoding="async"
            src={a.chairman}
            alt={t("chairman.title")}
            className="w-full object-contain saturate-[1.2]"
          />
        </div>
        <div>
          <h2 className="headline-lg">
            {isRtl ? (
              <>
                <span className="text-primary">كلمة </span>
                <span className="text-foreground">الرئيس التنفيذي</span>
              </>
            ) : (
              <>
                <span className="text-primary">CEO's </span>
                <span className="text-foreground">Message</span>
              </>
            )}
          </h2>
          <div className="mt-6 space-y-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("chairman.body")}
          </div>

          <p className="mt-6 whitespace-pre-line font-sans text-base font-normal normal-case text-primary">
            {t("chairman.signature")}
          </p>
        </div>
      </div>
    </section>
  );
}
