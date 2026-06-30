import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { SiteLayout } from "@/components/layout/SiteLayout";
import contactBanner from "@/assets/images/contact-banner.png.asset.json";
import contactBannerAr from "@/assets/images/contact-banner-ar.png.asset.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — October Pharma" },
      {
        name: "description",
        content:
          "Reach October Pharma at our 6th of October City head office for product inquiries, partnerships, and careers.",
      },
      { property: "og:title", content: "Contact — October Pharma" },
      { property: "og:description", content: "We're here to answer your questions and support your needs." },
      { property: "og:url", content: "/contact" },
      { property: "og:image", content: contactBanner.url },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "October Pharma S.A.E",
          url: "https://octoberpharmaegx.lovable.app/contact",
          telephone: "+20-2-382-47231",
          faxNumber: "+20-2-382-47233",
          email: "info@octoberpharma.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "First Industrial Zone, Plot# 190",
            addressLocality: "6th of October City",
            addressRegion: "Giza",
            addressCountry: "EG",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
              opens: "09:00",
              closes: "17:00",
            },
          ],
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");

  return (
    <SiteLayout>
      {/* Banner */}
      <section className="relative">
        <div className="relative w-full">
          <img loading="lazy" decoding="async" src={isRtl ? contactBannerAr.url : contactBanner.url} alt="" className="block h-auto w-full" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-page grid w-full grid-cols-12">
              <div
                className={cn(
                  "col-span-4 col-start-9 pl-6 sm:pl-12 md:pl-16",
                  isRtl && "text-right",
                )}
              >
                <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-tight text-brand sm:text-[3.75rem] md:text-[5rem]">
                  {isRtl ? (
                    "اتصل بنا"
                  ) : (
                    <>
                      CONTACT<br />US
                    </>
                  )}
                </h1>
                <p className="mt-3 max-w-sm text-sm text-foreground sm:mt-5 sm:text-base">
                  {isRtl ? (
                    <>
                      نحن هنا للإجابة عن أسئلتك
                      <br className="hidden sm:block" />
                      ودعم احتياجاتك.
                    </>
                  ) : (
                    <>
                      We're here to answer your questions
                      <br className="hidden sm:block" />
                      and support your needs.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactBody isRtl={isRtl} />
    </SiteLayout>
  );
}

function ContactBody({ isRtl }: { isRtl: boolean }) {
  const T = {
    title: isRtl ? "اتصل بنا" : "Contact US",
    headOffice: isRtl ? "المكتب الرئيسي:" : "Head Office:",
    headOfficeLine: isRtl
      ? "المكتب الرئيسي: أكتوبر فارما ش.م.م"
      : "Head Office: October Pharma S.A.E",
    addressLine1: isRtl ? "المنطقة الصناعية الأولى، قطعة #190" : "First Industrial Zone, Plot# 190",
    addressLine2: isRtl
      ? "مدينة 6 أكتوبر، الجيزة، مصر"
      : null,
    phone: isRtl ? "الهاتف:" : "Phone:",
    fax: isRtl ? "الفاكس:" : "Fax:",
    email: isRtl ? "البريد الإلكتروني:" : "Email:",
    website: isRtl ? "الموقع الإلكتروني:" : "Website:",
    hours: isRtl ? "ساعات العمل:" : "Business Hours:",
    hoursValue: isRtl ? "الأحد – الخميس: 9:00 ص – 5:00 م" : "Sunday – Thursday: 9:00 AM – 5:00 PM",
    closedNote: isRtl ? "(مغلق يومَي الجمعة والسبت)" : "(Closed on Friday and Saturday)",
    weDLove: isRtl ? "يسعدنا تواصلك معنا." : "We'd love to hear from you.",
    intro: isRtl
      ? "سواء كان لديك استفسار حول منتجاتنا أو الشراكات أو فرص العمل — لا تتردّد في التواصل عبر القنوات التالية:"
      : "Whether you have an inquiry about our products, partnerships, or career opportunities — feel free to reach out through the following channels:",
    name: isRtl ? "الاسم الكامل" : "Full Name",
    emailPh: isRtl ? "البريد الإلكتروني" : "Email address",
    message: isRtl ? "الرسالة" : "Message",
    submit: isRtl ? "إرسال النموذج" : "Submit Form",
    success: isRtl ? "شكرًا! سنتواصل معك قريبًا." : "Thanks! We'll be in touch soon.",
    errName: isRtl ? "يرجى إدخال اسمك" : "Please enter your name",
    errEmail: isRtl ? "يرجى إدخال بريد إلكتروني صحيح" : "Please enter a valid email",
    errMessage: isRtl ? "يرجى إدخال رسالتك" : "Please enter a message",
  };

  const schema = z.object({
    name: z.string().trim().min(2, T.errName).max(100),
    email: z.string().trim().email(T.errEmail).max(255),
    message: z.string().trim().min(5, T.errMessage).max(1000),
  });
  type FormVals = z.infer<typeof schema>;

  const form = useForm<FormVals>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = (_vals: FormVals) => {
    toast.success(T.success);
    form.reset();
  };

  const inputClass =
    "w-full rounded-full border border-foreground/40 bg-white px-6 py-3.5 text-sm text-foreground placeholder:text-foreground/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <section className="bg-white" dir={isRtl ? "rtl" : "ltr"}>
      <div className="container-page py-16">
        <h2 className="text-2xl font-bold text-brand sm:text-3xl">{T.title}</h2>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-foreground sm:text-base">
          <div>
            <p className="font-bold">{T.headOffice}</p>
            <p>{T.headOfficeLine}</p>
            <p>{T.addressLine1}</p>
            <p>
              {isRtl ? (
                T.addressLine2
              ) : (
                <>
                  6<sup>th</sup> of October City, Giza, Egypt
                </>
              )}
            </p>
          </div>

          <div>
            <p>
              <span className="font-bold">{T.phone}</span> +20 (2) 382-47231 / 382-47232
            </p>
            <p>
              <span className="font-bold">{T.fax}</span> +20 (2) 382-47233
            </p>
            <p>
              <span className="font-bold">{T.email}</span> info@octoberpharma.com
            </p>
          </div>

          <p>
            <span className="font-bold">{T.website}</span> www.octoberpharma.com
          </p>

          <div>
            <p className="font-bold">{T.hours}</p>
            <p>{T.hoursValue}</p>
            <p className="text-brand">{T.closedNote}</p>
          </div>
        </div>

        <div className="mt-8 space-y-3 text-sm text-foreground sm:text-base">
          <p>{T.weDLove}</p>
          <p>{T.intro}</p>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="mx-auto mt-10 max-w-3xl space-y-4"
          noValidate
        >
          <div>
            <input type="text" placeholder={T.name} {...form.register("name")} className={inputClass} />
            {form.formState.errors.name && (
              <p className="mt-1 px-3 text-xs text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              placeholder={T.emailPh}
              {...form.register("email")}
              className={inputClass}
            />
            {form.formState.errors.email && (
              <p className="mt-1 px-3 text-xs text-destructive">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <textarea
              rows={5}
              placeholder={T.message}
              {...form.register("message")}
              className={`${inputClass} resize-none rounded-3xl`}
            />
            {form.formState.errors.message && (
              <p className="mt-1 px-3 text-xs text-destructive">{form.formState.errors.message.message}</p>
            )}
          </div>

          <div className={cn("flex", isRtl ? "justify-start" : "justify-end")}>
            <button
              type="submit"
              className="rounded-full bg-brand px-10 py-3 text-sm font-semibold text-white transition hover:bg-brand/90"
            >
              {T.submit}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
