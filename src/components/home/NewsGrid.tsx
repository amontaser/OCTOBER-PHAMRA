import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { a } from "@/assets";

interface NewsItem {
  date: string;
  title: string;
  location: string;
  body: string;
}

interface NewsGridProps {
  showLearnMore?: boolean;
}

export function NewsGrid({ showLearnMore = true }: NewsGridProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  const items = t("news.items", { returnObjects: true }) as NewsItem[];
  const introRaw = t("news.intro", { returnObjects: true });
  const paragraphs = Array.isArray(introRaw) ? (introRaw as string[]) : [introRaw as unknown as string];


  return (
    <section className="bg-background">
      <div
        style={{
          background:
            "linear-gradient(180deg, var(--brand) 0%, #8a1c33 18%, #6b2734 32%, #4a3a3e 55%, #414042 100%)",
        }}
        className="pb-72"
      >
        <div className="container-page pt-20">
          <h2 className="text-center text-4xl font-bold text-white md:text-5xl">
            {t("news.title")}
          </h2>
          <div className="mx-auto mt-8 max-w-4xl space-y-5 text-white/95">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-justify text-base leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="container-page -mt-48 pb-16">
        <div className="grid gap-8 md:grid-cols-3">
          {items.map((n, i) => (
            <article
              key={i}
              id={`news-${i}`}
              className="flex scroll-mt-44 flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
            >

              <div className="relative aspect-[16/10] overflow-hidden">
                <img loading="lazy" decoding="async"
                  src={a.events[i] ?? a.events[0]}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>





              <div className="flex flex-1 flex-col p-6" dir={isRtl ? "rtl" : "ltr"}>
                <p className="text-sm text-foreground">
                  <span className="font-bold">{isRtl ? "التاريخ:" : "Date:"}</span> {n.date}
                </p>
                <h3 className="mt-2 text-xl font-bold text-foreground">
                  {n.title}
                </h3>
                <p className="mt-3 text-sm text-foreground">
                  <span className="font-bold">{isRtl ? "المكان:" : "Location:"}</span> {n.location}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80 text-justify">
                  {n.body}
                </p>

                {showLearnMore && (
                  <div className="mt-5 flex justify-center">
                    <Link
                      to="/news"
                      className="inline-flex items-center rounded-full border-2 border-brand bg-white px-5 py-2 text-sm font-semibold text-brand shadow-sm transition hover:bg-brand hover:text-primary-foreground"
                    >
                      {t("common.learnMore")}
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
