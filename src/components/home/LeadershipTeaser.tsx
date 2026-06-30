import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import leadershipAsset from "@/assets/images/leadership-team.jpg.asset.json";

export function LeadershipTeaser() {
  const { t } = useTranslation();
  return (
    <section className="container-page py-20">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-4xl font-bold text-brand sm:text-5xl">
            {t("leadership.title")}
          </h2>
          <p
            className="mt-6 max-w-lg text-sm leading-relaxed text-foreground sm:text-base"
            style={{ textAlign: "justify" }}
          >
            {t("leadership.intro")}
          </p>
          <Button
            asChild
            className="mt-8 rounded-md border-2 border-brand bg-white px-8 py-2 font-semibold text-brand hover:bg-brand hover:text-primary-foreground"
          >
            <Link to="/leadership">{t("common.learnMore")}</Link>
          </Button>
        </div>
        <div className="relative overflow-hidden rounded-3xl">
          <img loading="lazy" decoding="async"
            src={leadershipAsset.url}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
