import { useTranslation } from "react-i18next";
import { a } from "@/assets";

interface Item {
  label: string;
  value: string;
  note: string;
}

export function FinancialHighlights() {
  const { t } = useTranslation();
  const items = t("investor.highlights.items", { returnObjects: true }) as Item[];

  return (
    <section className="container-page py-20">
      <h2 className="headline-lg text-primary">{t("investor.highlights.title")}</h2>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border bg-card p-8 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              {it.label}
            </p>
            <p className="mt-4 font-display text-4xl font-black text-primary">
              {it.value}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{it.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-10 rounded-2xl bg-muted/40 p-10 md:grid-cols-[1fr_1.4fr] md:items-center">
        <img loading="lazy" decoding="async" src={a.investorImage} alt="" className="w-full rounded-xl object-cover" />
        <div>
          <p className="text-base leading-relaxed text-muted-foreground">
            {t("investor.intro")}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">{t("investor.cta")}</p>
        </div>
      </div>
    </section>
  );
}
