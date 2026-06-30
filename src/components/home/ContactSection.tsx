import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { a } from "@/assets";

export function ContactSection() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");


  const schema = z.object({
    name: z.string().trim().min(2, t("contact.form.errors.name")).max(100),
    email: z.string().trim().email(t("contact.form.errors.email")).max(255),
    message: z.string().trim().min(5, t("contact.form.errors.message")).max(1000),
  });
  type FormVals = z.infer<typeof schema>;

  const form = useForm<FormVals>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = (_vals: FormVals) => {
    toast.success(t("contact.form.success"));
    form.reset();
  };

  const inputClass =
    "w-full rounded-full border border-foreground/40 bg-white px-6 py-3.5 text-sm text-foreground placeholder:text-foreground/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <section id="contact" className="flex-1 bg-white" dir={isRtl ? "rtl" : "ltr"}>
      <div className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT: Heading + form */}
          <div>
            <h2 className="text-4xl font-bold text-[#3f4044] md:text-5xl">
              {t("contact.title")}
            </h2>
            <p className="mt-6 text-base text-foreground">
              {isRtl ? "يسعدنا تواصلك معنا." : "We'd love to hear from you."}
            </p>
            <p className="mt-4 max-w-xl text-justify text-base leading-relaxed text-foreground">
              {isRtl
                ? "سواء كان لديك استفسار حول منتجاتنا أو الشراكات أو فرص العمل — لا تتردّد في التواصل عبر القنوات التالية:"
                : "Whether you have an inquiry about our products, partnerships, or career opportunities — feel free to reach out through the following channels:"}
            </p>


            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-8 space-y-4"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <input
                    type="text"
                    placeholder={t("contact.form.name")}
                    {...form.register("name")}
                    className={inputClass}
                  />
                  {form.formState.errors.name && (
                    <p className="mt-1 px-3 text-xs text-destructive">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    placeholder={t("contact.form.email")}
                    {...form.register("email")}
                    className={inputClass}
                  />
                  {form.formState.errors.email && (
                    <p className="mt-1 px-3 text-xs text-destructive">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <textarea
                  rows={5}
                  placeholder={t("contact.form.message")}
                  {...form.register("message")}
                  className={`${inputClass} resize-none rounded-3xl`}
                />
                {form.formState.errors.message && (
                  <p className="mt-1 px-3 text-xs text-destructive">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-brand py-4 text-base font-semibold text-white transition hover:bg-brand/90"
              >
                {t("contact.form.submit")}
              </button>
            </form>
          </div>

          {/* RIGHT: Dotted map + business hours */}
          <div className="flex flex-col justify-center">
            <img
              src={a.dottedMap}
              alt="World map"
              loading="lazy"
              className="w-full"
            />
            <div className="mt-8 text-sm leading-relaxed text-foreground">
              <p>
                <span className="font-bold">{isRtl ? "ساعات العمل:" : "Business Hours:"}</span>
              </p>
              <p>
                {isRtl
                  ? "الأحد – الخميس: 8:00 ص – 4:00 م  |  (مغلق يومَي الجمعة والسبت)"
                  : "Sunday – Thursday: 8:00 AM – 4:00 PM  |  (Closed on Friday and Saturday)"}
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
