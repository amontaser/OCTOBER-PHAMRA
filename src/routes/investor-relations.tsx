import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { SiteLayout } from "@/components/layout/SiteLayout";
import investorBanner from "@/assets/images/investor-banner.png.asset.json";
import investorBannerAr from "@/assets/images/investor-banner-ar.png.asset.json";

export const Route = createFileRoute("/investor-relations")({
  head: () => ({
    meta: [
      { title: "Investor Relations — October Pharma" },
      {
        name: "description",
        content:
          "Clear insights, financial updates, and transparent communication for October Pharma investors.",
      },
      { property: "og:title", content: "Investor Relations — October Pharma" },
      {
        property: "og:description",
        content: "Connecting investors with financial highlights and corporate updates.",
      },
      { property: "og:url", content: "/investor-relations" },
      { property: "og:image", content: investorBanner.url },
    ],
    links: [{ rel: "canonical", href: "/investor-relations" }],
  }),
  component: InvestorPage,
});

const IR_BASE = "https://ir.egidegypt.com";
const IR_TOKEN = "8pAFoyYIG7sEWP5j5Ond577-aoLv2bMtmKO_xSWHn1U!";

interface IRLink {
  slug: string;
  en: string;
  ar: string;
}

const LINKS: IRLink[] = [
  { slug: "stockoverview", en: "Stock Overview", ar: "نظرة عامة على السهم" },
  { slug: "companyprofile", en: "Company Profile", ar: "ملف الشركة" },
  { slug: "announcements", en: "Announcements", ar: "الإفصاحات" },
  { slug: "news", en: "News", ar: "الأخبار" },
  { slug: "disclosures", en: "Disclosures", ar: "الإفصاحات الجوهرية" },
  { slug: "financialstatement", en: "Financial Statements", ar: "القوائم المالية" },
  { slug: "boardofdirectors", en: "Board of Directors", ar: "مجلس الإدارة" },
  { slug: "governance", en: "Governance", ar: "الحوكمة" },
  { slug: "corporateactions", en: "Corporate Actions", ar: "إجراءات الشركة" },
  { slug: "insidertransactions", en: "Insider Transactions", ar: "تعاملات المطلعين" },
  { slug: "calculator", en: "Investment Calculator", ar: "حاسبة الاستثمار" },
  { slug: "ircontacts", en: "IR Contacts", ar: "تواصل علاقات المستثمرين" },
];

function buildUrl(lang: "ar" | "en", slug: string) {
  return `${IR_BASE}/${lang}/${slug}/${IR_TOKEN}`;
}

function InvestorPage() {
  const { i18n } = useTranslation();
  const lang: "ar" | "en" = i18n.language?.startsWith("ar") ? "ar" : "en";
  const isRtl = lang === "ar";
  const [activeSlug, setActiveSlug] = useState(LINKS[0].slug);
  const active = LINKS.find((l) => l.slug === activeSlug) ?? LINKS[0];
  const activeUrl = buildUrl(lang, active.slug);
  const activeLabel = isRtl ? active.ar : active.en;
  const bannerUrl = isRtl ? investorBannerAr.url : investorBanner.url;

  return (
    <SiteLayout>
      <div dir={isRtl ? "rtl" : "ltr"}>
        {/* Banner */}
        <section className="relative">
          <div className="relative w-full">
            <img loading="lazy" decoding="async" src={bannerUrl} alt="" className="block h-auto w-full" />
            <div className="absolute inset-0 flex items-center pb-[8%]">
              <div className="container-page grid w-full grid-cols-12">
                <div
                  className={cn(
                    "col-span-4 col-start-9",
                    isRtl ? "pr-4 text-right sm:pr-8" : "pl-4 text-left sm:pl-8",
                  )}
                >
                  <h1 className="font-display text-[2.5rem] font-black uppercase leading-tight text-primary sm:text-[3.75rem] lg:text-[5rem]">
                    {isRtl ? "علاقات المستثمرين" : "Investor Relations"}
                  </h1>
                  <p
                    className={cn(
                      "mt-3 max-w-sm text-xs text-muted-foreground sm:text-sm",
                      isRtl && "ms-auto leading-relaxed",
                    )}
                  >
                    {isRtl
                      ? "تواصل واضح وشفاف مع المستثمرين، وتحديثات مالية موثوقة."
                      : "Connecting investors with clear insights, financial updates, and transparent communication."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IR portal layout */}
        <section className="container-page py-10 lg:py-14">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
            {/* Sidebar */}
            <nav className="flex flex-col gap-2">
              {LINKS.map((link) => {
                const isActive = link.slug === activeSlug;
                return (
                  <button
                    key={link.slug}
                    type="button"
                    onClick={() => setActiveSlug(link.slug)}
                    className={cn(
                      "rounded-md px-5 py-3 font-sans text-sm font-medium transition",
                      isRtl ? "text-right" : "text-left",
                      isActive
                        ? "bg-brand text-primary-foreground shadow-sm"
                        : "text-foreground hover:bg-muted",
                    )}
                  >
                    {isRtl ? link.ar : link.en}
                  </button>
                );
              })}
            </nav>

            {/* Content panel */}
            <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
              <div className="flex items-center justify-between gap-4 border-b border-border bg-muted/40 px-5 py-3">
                <h2 className="font-display text-base font-semibold text-foreground sm:text-lg">
                  {activeLabel}
                </h2>
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  {isRtl ? "فتح في علامة تبويب جديدة" : "Open in new tab"}
                </a>
              </div>
              <iframe
                key={activeUrl}
                src={activeUrl}
                title={activeLabel}
                className="block h-[80vh] min-h-[600px] w-full bg-background"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
