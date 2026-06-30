import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import bannerAsset from "@/assets/images/products-banner-1440x450.jpg.asset.json";

export function ProductsTeaser() {
  const { t } = useTranslation();
  return (
    <section dir="ltr" className="relative w-full overflow-hidden">
      <div className="relative aspect-[1440/450] w-full">
        <img loading="lazy" decoding="async"
          src={bannerAsset.url}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="container-page absolute inset-0 flex items-center">
          <div className="flex max-w-md flex-col items-start text-primary-foreground">
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              {t("products.title")}
            </h2>
            <p
              className="mt-5 text-sm leading-relaxed sm:text-base"
              style={{ textAlign: "justify" }}
            >
              {t("products.intro")}
            </p>
            <Button
              asChild
              className="mt-8 w-fit self-start rounded-md border-2 border-brand bg-white px-8 py-2 font-semibold text-brand hover:bg-brand hover:text-primary-foreground"
            >
              <Link to="/products">{t("common.learnMore")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
