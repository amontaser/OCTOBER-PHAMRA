import { useTranslation } from "react-i18next";
import { a } from "@/assets";

export function QualityStrip() {
  const { t } = useTranslation();
  return (
    <section className="bg-white py-20">
      <div className="container-page">
        <h2 className="text-center text-3xl font-bold text-balance text-[#3f4044] md:text-4xl">
          {t("quality.title")}
        </h2>
        <div className="mt-16 grid grid-cols-2 items-center justify-items-center gap-10 sm:grid-cols-3 md:grid-cols-5 md:gap-6">
          {a.certificates.map((c, i) => (
            <img loading="lazy" decoding="async"
              key={i}
              src={c}
              alt={`Certificate ${i + 1}`}
              className="h-32 w-auto object-contain md:h-36"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
