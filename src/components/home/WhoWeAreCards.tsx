import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { a } from "@/assets";
import { Button } from "@/components/ui/button";

function SplitTitle({ text }: { text: string }) {
  // Break the line before "October Pharma" so the title renders on two lines.
  const marker = "October Pharma";
  const idx = text.indexOf(marker);
  if (idx === -1) {
    return <>{text}</>;
  }
  const lead = text.slice(0, idx).trim();
  return (
    <>
      <span className="block">{lead}</span>
      <span className="block">{marker}</span>
    </>
  );
}

export function WhoWeAreCards() {
  const { t } = useTranslation();

  const cards = [
    { icon: a.icons.about, key: "about" },
    { icon: a.icons.history, key: "history" },
    { icon: a.icons.vision, key: "vision" },
  ] as const;

  return (
    <section className="container-page py-20">
      <h2 className="headline-lg mb-12 text-center font-display font-bold uppercase text-foreground">
        {t("who.title")}
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <article
            key={c.key}
            className="group flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-muted/60">
              <img loading="lazy" decoding="async" src={c.icon} alt="" className="h-16 w-16 object-contain saturate-[1.2]" />
            </div>
            <h3 className="mt-6 font-display text-xl font-bold text-foreground">
              <SplitTitle text={t(`who.${c.key}.title`)} />
            </h3>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground" style={{ textAlign: "justify", textAlignLast: "center" }}>
              {t(`who.${c.key}.body`)}
            </p>
            <Button
              asChild
              className="mt-6 h-auto rounded-md border-2 border-brand bg-white px-5 py-2 text-xs font-semibold text-brand hover:bg-brand hover:text-primary-foreground"
            >
              <Link to="/who-we-are">{t("common.learnMore")}</Link>
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
