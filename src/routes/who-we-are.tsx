import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { a } from "@/assets";
import whoWeAreBannerAr from "@/assets/images/who-we-are-banner-ar.png.asset.json";
import facilityOverviewAr from "@/assets/images/facility-overview-ar.png.asset.json";

export const Route = createFileRoute("/who-we-are")({
  head: () => ({
    meta: [
      { title: "Who We Are — October Pharma" },
      {
        name: "description",
        content:
          "Founded in 1987, October Pharma is committed to delivering quality, accessible healthcare across Egypt and the region.",
      },
      { property: "og:title", content: "Who We Are — October Pharma" },
      { property: "og:description", content: "About, history, and vision of October Pharma." },
      { property: "og:url", content: "/who-we-are" },
      { property: "og:image", content: a.banners_page.whoWeAre.img },
    ],
    links: [{ rel: "canonical", href: "/who-we-are" }],
  }),
  component: WhoWeArePage,
});

function WhoWeArePage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");

  const values = isRtl
    ? [
        { icon: a.valueCircles.innovation, label: "الابتكار" },
        { icon: a.valueCircles.quality, label: "الجودة" },
        { icon: a.valueCircles.trust, label: "الثقة" },
        { icon: a.valueCircles.community, label: "رعاية المجتمع" },
        { icon: a.valueCircles.affordability, label: "إتاحة السعر" },
      ]
    : [
        { icon: a.valueCircles.innovation, label: "Innovation" },
        { icon: a.valueCircles.quality, label: "Quality" },
        { icon: a.valueCircles.trust, label: "Trust" },
        { icon: a.valueCircles.community, label: "Community Care" },
        { icon: a.valueCircles.affordability, label: "Affordability" },
      ];

  return (
    <SiteLayout>
      {/* Banner with text in right-side clear area */}
      <section className="relative">
        <div className="relative w-full">
          <img loading="lazy" decoding="async"
            src={isRtl ? whoWeAreBannerAr.url : a.banners_page.whoWeAre.img}
            alt="October Pharma headquarters"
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
                    "من نحن؟"
                  ) : (
                    <>
                      Who
                      <br />
                      We Are?
                    </>
                  )}
                </h1>
                <p className="mt-3 max-w-sm text-xs text-muted-foreground sm:text-sm">
                  {isRtl
                    ? "نحن أكتوبر فارما — شركاء في الصحة والابتكار ورعاية المجتمع."
                    : "We are October Pharma — partners in health, innovation, and community care"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About October Pharma */}
      <section className="container-page py-16 lg:py-20" dir={isRtl ? "rtl" : "ltr"}>
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-2xl font-black uppercase sm:text-3xl">
              {isRtl ? (
                <>
                  <span className="text-foreground">عن </span>
                  <span className="text-primary">أكتوبر فارما</span>
                </>
              ) : (
                <>
                  <span className="text-foreground">About </span>
                  <span className="text-primary">October Pharma</span>
                </>
              )}
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {isRtl ? (
                <>
                  <p>
                    بخبرة تمتد لعقود، تُعدّ أكتوبر فارما شركة دوائية موثوقة تكرّس جهودها لتقديم
                    أدوية عالية الجودة تُحسّن الحياة وتصنع مستقبلًا أكثر صحة.
                  </p>
                  <p>
                    أكتوبر فارما شركة دوائية مصرية راسخة تأسست عام 1987 وبدأت إنتاجها الأول عام 1992،
                    وتقوم بتصنيع وتوزيع مجموعة واسعة من الأدوية عالية الجودة وبأسعار في متناول الجميع.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    With decades of experience, October Pharma is a trusted pharmaceutical company
                    dedicated to delivering quality medicines that improve lives and shape a healthier
                    future.
                  </p>
                  <p>
                    October Pharma is a well-established Egyptian pharmaceutical manufacturer company
                    established in 1987 and started its first production on 1992, that manufactures and
                    distributes a wide range of high-quality affordable pharmaceutical drugs.
                  </p>
                </>
              )}
            </div>
          </div>
          <div>
            <img loading="lazy" decoding="async" src={a.whoImages.facility} alt="October Pharma facility" className="w-full" />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="container-page pb-16 lg:pb-20" dir={isRtl ? "rtl" : "ltr"}>
        <h2 className="text-center font-display text-2xl font-black uppercase text-primary sm:text-3xl">
          {isRtl ? "الرؤية والرسالة" : "Vision & Mission"}
        </h2>
        <div className="relative mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-3/5 w-px -translate-x-1/2 -translate-y-1/2 bg-border md:block"
          />
          <div>
            <h3 className="font-display text-xl font-black uppercase text-foreground">
              {isRtl ? "الرؤية" : "Vision"}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {isRtl
                ? "رؤيتنا أن نكون شركة دوائية مصرية رائدة وضمن أفضل 20 شركة في مصر بحلول عام 2030."
                : "Our vision is to become an Egyptian leading pharmaceutical company and one among the top 20 companies in Egypt by 2030."}
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-black uppercase text-foreground">
              {isRtl ? "الرسالة" : "Mission"}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {isRtl
                ? "رسالتنا تطوير منتجات آمنة وفعّالة من خلال البحث المستمر القائم على الأدلة وتصنيع مجموعة واسعة من المنتجات الدوائية بأعلى المعايير التنظيمية."
                : "Our mission is to develop safe and effective products by carrying out continuous evidence-based research and manufacturing a wide range of pharmaceutical products with the highest regulatory standards."}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="container-page pb-16 lg:pb-20" dir={isRtl ? "rtl" : "ltr"}>
        <h2 className="text-center font-display text-2xl font-black uppercase text-primary sm:text-3xl">
          {isRtl ? "قيمنا الجوهرية" : "Our Core Values"}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
          {isRtl
            ? "الابتكار والجودة والثقة ورعاية المجتمع — قيم تُوجّه كل خطوة نخطوها."
            : "Innovation, Quality, Trust, and Community Care are the values that guide every step we take."}
        </p>
        <div className="mt-12 grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {values.map((v) => (
            <div key={v.label} className="flex flex-col items-center text-center">
              <img loading="lazy" decoding="async" src={v.icon} alt={v.label} className="h-36 w-36 object-contain" />
              <h3 className="mt-4 font-sans text-base font-bold text-foreground">{v.label}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Journey / Timeline + Social Responsibility + CTA */}
      <section className="container-page pb-16 lg:pb-20" dir={isRtl ? "rtl" : "ltr"}>
        <div className="text-center">
          <h2 className="font-display text-2xl font-black uppercase text-primary sm:text-3xl">
            {isRtl ? "رحلتنا / الخط الزمني" : "Our Journey / Timeline"}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm text-muted-foreground sm:text-base">
            {isRtl
              ? "من نشأتنا حتى اليوم، نمت أكتوبر فارما بالعلم والتفاني والشراكات — لبناء إرث من الرعاية للأجيال."
              : "From our foundation to today, October Pharma has grown through science, dedication, and partnerships — building a legacy of care for generations."}
          </p>
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:items-start">
          <div className="flex flex-col">
            <h2 className="font-display text-2xl font-black uppercase text-primary sm:text-3xl">
              {isRtl ? "المسؤولية الاجتماعية" : "Social Responsibility"}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              {isRtl
                ? "نؤمن بردّ الجميل للمجتمع من خلال دعم المبادرات الصحية والتعليمية والبرامج التي تُحدث فرقًا حقيقيًا في حياة الناس."
                : "We believe in giving back to society by supporting health initiatives, education, and programs that make a lasting difference in people's lives."}
            </p>

            <h2 className="mt-8 font-display text-2xl font-black uppercase text-primary sm:text-3xl">
              {isRtl ? "دعوة للعمل" : "Call to Action"}
            </h2>
            <p
              className={cn(
                "mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base",
                isRtl && "text-right"
              )}
              dir={isRtl ? "rtl" : "ltr"}
            >
              {isRtl
                ? "اكتشف منتجاتنا وانضم إلينا في صياغة مستقبل أكثر صحة."
                : "Discover our products and join us in shaping a healthier future."}
            </p>
            <div className="mt-4 flex justify-end" dir="ltr">
              <Button
                asChild
                className="rounded-md border-2 border-brand bg-white px-8 py-2 font-semibold text-brand hover:bg-brand hover:text-primary-foreground"
              >
                <Link to="/products">{t("common.learnMore")}</Link>
              </Button>
            </div>
          </div>
          <div>
            <img
              loading="lazy"
              decoding="async"
              src={a.whoImages.social}
              alt="Hands holding a young plant"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* CEO's Message */}
      <section className="container-page py-16 lg:py-20" dir={isRtl ? "rtl" : "ltr"}>
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <img loading="lazy" decoding="async"
              src={a.chairman}
              alt={t("chairman.title")}
              className="w-full object-contain saturate-[1.2]"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl font-black sm:text-3xl">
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
            <p className="mt-6 whitespace-pre-line font-sans text-base text-primary">
              {t("chairman.signature")}
            </p>
          </div>
        </div>
      </section>

      {/* Facility Overview Banner */}
      <section className="relative">
        <div className="relative w-full">
          <img
            loading="lazy"
            decoding="async"
            src={isRtl ? facilityOverviewAr.url : a.whoImages.overview}
            alt="October Pharma Facility Overview"
            className="block h-auto w-full"
          />
          {isRtl && (
            <div className="absolute inset-0 flex items-center" dir="rtl">
              <div className="container-page grid w-full grid-cols-12">
                <div className="col-span-6 col-start-1 pl-4 text-right sm:pl-8 lg:col-span-5">
                  <h2 className="font-display text-xl font-black text-primary sm:text-3xl lg:text-4xl">
                    نظرة عامة على المنشأة
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground sm:mt-4 sm:text-sm lg:text-base">
                    <li>
                      • تم إنشاء المصنع على مساحة 7,205 متر مربع، وهو ما يمثل 48٪ من إجمالي مساحة الأرض.
                    </li>
                    <li>
                      • شركة أكتوبر فارما مجهزة بـ أنظمة آلية مصممة لتنفيذ عمليات التصنيع والتعبئة والتغليف.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Accreditations */}
      <section className="container-page py-16 lg:py-20" dir={isRtl ? "rtl" : "ltr"}>
        <h2 className="text-center font-display text-2xl font-black uppercase sm:text-3xl">
          {isRtl ? (
            <>
              <span className="text-primary">الاعتمادات </span>
              <span className="text-foreground">(شهادات الأيزو)</span>
            </>
          ) : (
            <>
              <span className="text-primary">Accreditations </span>
              <span className="text-foreground">(ISO Certificates)</span>
            </>
          )}
        </h2>
        <div className="mx-auto mt-6 max-w-4xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          <p>
            {isRtl
              ? "حصلت أكتوبر فارما على عدّة شهادات أيزو معترف بها دوليًا، بما يعكس التزامها بالجودة والسلامة والتميّز التشغيلي:"
              : "October Pharma has earned several internationally recognized ISO certifications, reflecting its commitment to quality, safety, and operational excellence:"}
          </p>
          <ul className={cn("mt-2 space-y-1", isRtl && "mr-4 list-disc")}>
            <li>{isRtl ? "ISO 9001:2015 – نظام إدارة الجودة" : "ISO 9001:2015 – Quality Management System"}</li>
            <li>{isRtl ? "ISO 14001:2015 – نظام الإدارة البيئية" : "ISO 14001:2015 – Environmental Management System"}</li>
            <li>
              {isRtl
                ? "ISO 45001:2018 – نظام إدارة الصحة والسلامة المهنية (المرحلة 1)"
                : "ISO 45001:2018 – Occupational Health & Safety Management System (Phase 1)"}
            </li>
            <li>{isRtl ? "ISO 17025:2017 – اعتماد المختبرات" : "ISO 17025:2017 – Laboratory Accreditation"}</li>
          </ul>
        </div>

        <h2 className="mt-16 text-center font-display text-2xl font-black uppercase sm:text-3xl">
          {isRtl ? (
            <>
              <span className="text-primary">شهادات GMP </span>
              <span className="text-foreground">(شهادات هيئة الدواء المصرية)</span>
            </>
          ) : (
            <>
              <span className="text-primary">Certified GMP </span>
              <span className="text-foreground">(EDA GMP Certificates)</span>
            </>
          )}
        </h2>
        <div className="mx-auto mt-6 max-w-4xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isRtl ? (
            <>
              <p>
                أكتوبر فارما (مصر) شركة دوائية رائدة معتمدة من هيئة الدواء المصرية (EDA) بشهادات GMP
                لإنتاج أشكال صيدلانية متعددة تشمل الأقراص والكبسولات والشراب والمحاليل.
              </p>
              <p>
                تُؤكّد هذه الشهادات التزام الشركة الكامل بممارسات التصنيع الجيد (GMP)، مما يضمن
                الالتزام بأعلى معايير الجودة والمعايير التنظيمية للأسواق المحلية والدولية.
              </p>
            </>
          ) : (
            <>
              <p>
                October Pharma (Egypt) is a leading pharmaceutical manufacturer accredited by the
                Egyptian Drug Authority (EDA) with GMP certifications for producing multiple dosage
                forms, including tablets, capsules, syrups, and liquids.
              </p>
              <p>
                These certifications confirm the company's full compliance with Good Manufacturing
                Practices (GMP), ensuring adherence to the highest quality and regulatory standards
                for both national and international markets.
              </p>
            </>
          )}
        </div>

        <h3 className="mt-16 text-center font-display text-xl font-bold text-foreground sm:text-2xl">
          {isRtl ? "ضمان الجودة وفق المعايير العالمية" : "Quality Assurance Backed by Global Standards"}
        </h3>
        <div className="mt-10 grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {a.certificates.map((src, i) => (
            <img loading="lazy" decoding="async"
              key={i}
              src={src}
              alt={`October Pharma international pharmaceutical quality certification ${i + 1}`}
              className="h-28 w-auto object-contain"
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            asChild
            className="rounded-md bg-brand px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-brand/90"
          >
            <a
              href="/__l5e/assets-v1/66f98b19-2632-477d-bc80-2c303201b088/October-Pharma-ISO-Certificates.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
            >
              {isRtl ? "عرض الشهادات وتحميلها" : "View & Download Certificates"}
            </a>
          </Button>
        </div>

      </section>
    </SiteLayout>
  );
}
