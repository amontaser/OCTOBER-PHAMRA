import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/layout/SiteLayout";
import { a } from "@/assets";
import { cn } from "@/lib/utils";
import { PHARMACEUTICAL_PRODUCTS } from "@/data/pharmaceuticals";
import { HERBAL_PRODUCTS } from "@/data/herbal";
import { SUPPLEMENT_PRODUCTS } from "@/data/supplements";
import { COSMECEUTICAL_PRODUCTS } from "@/data/cosmeceuticals";
import pharmaBanner from "@/assets/images/pharma-banner.png.asset.json";
import herbalBanner from "@/assets/images/herbal-banner.png.asset.json";
import supplementsBanner from "@/assets/images/supplements-banner.png.asset.json";
import cosmeceuticalsBanner from "@/assets/images/cosmeceuticals-banner.png.asset.json";
import productsBannerAr from "@/assets/images/products-banner-ar.png.asset.json";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — October Pharma" },
      {
        name: "description",
        content:
          "A broad pharmaceutical portfolio across cardiology, endocrinology, neurology, and more, manufactured under strict GMP and ISO-certified standards.",
      },
      { property: "og:title", content: "Products — October Pharma" },
      { property: "og:description", content: "Innovative medicines for healthier lives." },
      { property: "og:url", content: "/products" },
      { property: "og:image", content: a.banners_page.products.img },
    ],
    links: [{ rel: "canonical", href: "/products" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "October Pharma Products",
          url: "https://octoberpharmaegx.lovable.app/products",
          description:
            "Portfolio of pharmaceutical, herbal, food supplement, and cosmeceutical products manufactured by October Pharma under GMP and ISO-certified standards.",
          isPartOf: {
            "@type": "WebSite",
            name: "October Pharma",
            url: "https://octoberpharmaegx.lovable.app",
          },
          about: [
            { "@type": "Thing", name: "Pharmaceutical Products" },
            { "@type": "Thing", name: "Herbal Products" },
            { "@type": "Thing", name: "Food Supplement Products" },
            { "@type": "Thing", name: "Cosmeceutical Products" },
          ],
          mainEntity: {
            "@type": "ItemList",
            itemListElement: [
              ...PHARMACEUTICAL_PRODUCTS,
              ...HERBAL_PRODUCTS,
              ...SUPPLEMENT_PRODUCTS,
              ...COSMECEUTICAL_PRODUCTS,
            ].map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "Product", name: p.name, brand: "October Pharma" },
            })),
          },
        }),
      },
    ],
  }),
  component: ProductsPage,
});

const CATEGORIES_EN = [
  "Pharmaceutical Products",
  "Herbal Product",
  "Food Supplement Products",
  "Cosmeceutical Products",
];

const CATEGORIES_AR = [
  "المنتجات الدوائية",
  "المنتجات العشبية",
  "المكمّلات الغذائية",
  "منتجات التجميل العلاجية",
];

const HASH_TO_INDEX: Record<string, number> = {
  pharmaceutical: 0,
  herbal: 1,
  "food-supplement": 2,
  cosmeceutical: 3,
};

const THERAPEUTIC_AREAS_EN = [
  "Cardiology",
  "Endocrinology (Diabetes)",
  "Neurology & Psychiatry",
  "Gastroenterology",
  "Respiratory & Allergy",
  "Pain Management",
  "Antibiotics & Anti-infectives",
  "Vitamins & Supplements",
];

const THERAPEUTIC_AREAS_AR = [
  "أمراض القلب",
  "الغدد الصماء (السكري)",
  "الأعصاب والطب النفسي",
  "أمراض الجهاز الهضمي",
  "الجهاز التنفسي والحساسية",
  "إدارة الألم",
  "المضادات الحيوية ومضادات العدوى",
  "الفيتامينات والمكمّلات",
];


function ProductsPage() {
  const { i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  const hash = useRouterState({ select: (s) => s.location.hash });
  const [active, setActive] = useState(() => HASH_TO_INDEX[hash] ?? 0);


  useEffect(() => {
    if (hash && hash in HASH_TO_INDEX) {
      setActive(HASH_TO_INDEX[hash]);
      const el = document.getElementById("product-categories");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <SiteLayout>
      {/* Banner with text in right clear area */}
      <section className="relative">
        <div className="relative w-full">
          <img loading="lazy" decoding="async"
            src={isRtl ? productsBannerAr.url : a.banners_page.products.img}
            alt="October Pharma laboratory"
            className="block h-auto w-full"
          />
          <div className="absolute inset-0 flex items-center">
            <div className="container-page grid w-full grid-cols-12">
              <div
                className={cn(
                  "col-span-4 col-start-9 pl-4 sm:pl-8",
                  isRtl && "text-right",
                )}
              >
                <h1 className="font-display text-[2.5rem] font-black uppercase leading-tight text-primary sm:text-[3.75rem] lg:text-[5rem]">
                  {isRtl ? (
                    "منتجاتنا"
                  ) : (
                    <>
                      Our
                      <br />
                      Products
                    </>
                  )}
                </h1>
                <p className="mt-3 max-w-sm text-xs text-muted-foreground sm:text-sm">
                  {isRtl ? "أدوية مبتكرة من أجل حياة أكثر صحة." : "Innovative medicines for healthier lives."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* October Pharma Products intro */}
      <section className="container-page py-12 lg:py-16" dir={isRtl ? "rtl" : "ltr"}>
        <h2 className="font-display text-2xl font-black uppercase sm:text-3xl">
          {isRtl ? (
            <>
              <span className="text-primary">منتجات </span>
              <span className="text-foreground">أكتوبر فارما</span>
            </>
          ) : (
            <>
              <span className="text-primary">October Pharma </span>
              <span className="text-foreground">Products</span>
            </>
          )}
        </h2>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isRtl ? (
            <>
              <p>
                في أكتوبر فارما، نُقدّم محفظة واسعة من المنتجات الدوائية المُصمَّمة لتلبية احتياجات
                الرعاية الصحية المتنوعة للمرضى عبر مجالات علاجية متعددة.
              </p>
              <p>
                طُوِّرت منتجاتنا بتركيز قوي على السلامة والفعالية والجودة — وتُصنَّع وفق معايير صارمة
                لممارسات التصنيع الجيد (GMP) وشهادات الأيزو. من إدارة الأمراض المزمنة إلى الرعاية
                الحادة، نُقدّم علاجات موثوقة في مجالات مثل:
              </p>
              <ul className="mr-6 list-disc space-y-1">
                {THERAPEUTIC_AREAS_AR.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
              <p>
                بالتزامها بالابتكار المستمر ورعاية المرضى، تفخر أكتوبر فارما بكونها اسمًا موثوقًا في
                صناعة الدواء المصرية — تُقدّم حلولًا مدعومة بالعلم تُحسّن الصحة وجودة الحياة.
              </p>
            </>
          ) : (
            <>
              <p>
                At October Pharma, we offer a wide portfolio of pharmaceutical products designed to
                address the diverse healthcare needs of patients across multiple therapeutic areas.
              </p>
              <p>
                Our products are developed with a strong focus on safety, efficacy, and quality —
                manufactured under strict GMP and ISO-certified standards. From chronic disease
                management to acute care, we provide reliable treatments in areas such as:
              </p>
              <ul className="ml-6 list-disc space-y-1">
                {THERAPEUTIC_AREAS_EN.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
              <p>
                With a commitment to continuous innovation and patient well-being, October Pharma is
                proud to be a trusted name in Egyptian medicine — delivering science-backed solutions
                that improve health and quality of life.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Production Lines */}
      <section className="container-page pb-10" dir={isRtl ? "rtl" : "ltr"}>
        <h2 className="font-display text-2xl font-black uppercase text-primary sm:text-3xl">
          {isRtl ? "خطوط الإنتاج" : "Production Lines"}
        </h2>
        <div className="mt-4 space-y-2 text-sm leading-relaxed sm:text-base">
          {isRtl ? (
            <>
              <p className="text-foreground">
                <span className="font-bold text-primary">تُصنّع أكتوبر فارما</span>
                <span className="text-muted-foreground">
                  {" "}
                  مجموعة واسعة من الأدوية في مجالات علاجية مختلفة والمكمّلات الغذائية:
                </span>
              </p>
              <p>
                <span className="font-bold text-primary">1- الأشكال الصلبة وتشمل:</span>
                <span className="text-muted-foreground"> الأقراص والكبسولات الجيلاتينية الصلبة</span>
              </p>
              <p>
                <span className="font-bold text-primary">2- الأشكال السائلة وتشمل:</span>
                <span className="text-muted-foreground">
                  {" "}
                  القطرات الفموية والشراب والمحاليل للاستخدام الخارجي.
                </span>
              </p>
              <p>
                <span className="font-bold text-primary">3- الأشكال نصف الصلبة وتشمل:</span>
                <span className="text-muted-foreground"> الكريمات واللوشن</span>
              </p>
            </>
          ) : (
            <>
              <p className="text-foreground">
                <span className="font-bold text-primary">OP manufactures</span>
                <span className="text-muted-foreground">
                  {" "}
                  a wide range of drugs in different therapeutic areas and food supplements products:
                </span>
              </p>
              <p>
                <span className="font-bold text-primary">1- Solid Dosage forms including:</span>
                <span className="text-muted-foreground"> tablets and hard gelatin capsule</span>
              </p>
              <p>
                <span className="font-bold text-primary">2- Liquid Dosage form include:</span>
                <span className="text-muted-foreground">
                  {" "}
                  oral drops, syrup products and solutions for external use.
                </span>
              </p>
              <p>
                <span className="font-bold text-primary">3- Semi-solid dosage form Include:</span>
                <span className="text-muted-foreground"> creams and lotions</span>
              </p>
            </>
          )}
        </div>
      </section>

      {/* Category tabs */}
      <section id="product-categories" className="container-page scroll-mt-40 pb-12" dir={isRtl ? "rtl" : "ltr"}>
        <div className="flex flex-wrap gap-4">
          {(isRtl ? CATEGORIES_AR : CATEGORIES_EN).map((c, i) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "rounded-md px-6 py-3 font-sans text-sm font-semibold text-primary-foreground shadow-sm transition",
                active === i ? "bg-foreground" : "bg-brand hover:bg-brand/90",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </section>


      {/* Production line banner image */}
      <section className="relative">
        <img loading="lazy" decoding="async"
          src={active === 0 ? pharmaBanner.url : active === 1 ? herbalBanner.url : active === 2 ? supplementsBanner.url : cosmeceuticalsBanner.url}
          alt="October Pharma production line"
          className="block h-auto w-full"
        />
      </section>

      {/* Product grid */}
      <section className="container-page py-12 lg:py-16">
        {(() => {
          const list =
            active === 0
              ? PHARMACEUTICAL_PRODUCTS
              : active === 1
                ? HERBAL_PRODUCTS
                : active === 2
                  ? SUPPLEMENT_PRODUCTS
                  : COSMECEUTICAL_PRODUCTS;
          if (list.length === 0) {
            return (
              <p className="text-center text-sm text-muted-foreground">
                {isRtl ? "ستُضاف المنتجات في هذه الفئة قريبًا." : "Products in this category will be added soon."}
              </p>

            );
          }
          return (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
              {list.map((p, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="flex aspect-square w-full items-center justify-center rounded-sm border-2 border-brand bg-card p-3">
                    <img loading="lazy" decoding="async" src={p.image} alt={p.name} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="mt-3 px-1 text-[11px] leading-snug text-foreground sm:text-xs">
                    <p>{p.name}</p>
                    <p>{p.form}</p>
                    <p>{p.ingredients}</p>
                    <p>{p.reg}</p>
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </section>
    </SiteLayout>
  );
}
