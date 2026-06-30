import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { a } from "@/assets";

interface Slide {
  title: string;
  body: string;
}

function StyledTitle({
  text,
  nowrap = false,
  firstPhraseAllBrand = false,
}: {
  text: string;
  nowrap?: boolean;
  firstPhraseAllBrand?: boolean;
}) {
  // Split title by comma into phrases. In each phrase, the last word is red,
  // the leading words are dark. Each phrase renders on its own line(s).
  const phrases = text
    .trim()
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  return (
    <span className="block uppercase">
      {phrases.map((phrase, idx) => {
        const isLast = idx === phrases.length - 1;
        const suffix = isLast ? "." : ",";
        const clean = phrase.replace(/\.$/, "");
        const words = clean.split(/\s+/);
        const lastWord = words.pop() ?? "";
        const lead = words.join(" ");
        const allBrand = firstPhraseAllBrand && idx === 0;
        return (
          <span key={idx} className={`block ${nowrap ? "whitespace-nowrap" : ""}`}>
            {lead && (
              <span className={allBrand ? "text-brand" : "text-foreground"}>{lead} </span>
            )}
            <span className="text-brand">
              {lastWord}
              {suffix}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function HeroSlider() {
  const { t, i18n } = useTranslation();
  const slides = t("hero.slides", { returnObjects: true }) as Slide[];
  const isRtl = i18n.language?.startsWith("ar");

  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    direction: isRtl ? "rtl" : "ltr",
  });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    embla.reInit({ loop: true, direction: isRtl ? "rtl" : "ltr" });
  }, [embla, isRtl]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    onSelect();
    const id = setInterval(() => embla.scrollNext(), 6500);
    return () => {
      clearInterval(id);
      embla.off("select", onSelect);
    };
  }, [embla]);

  return (
    <section className="relative" aria-label="Hero">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((s, i) => (
            <div
              key={i}
              className="relative min-w-0 flex-[0_0_100%]"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
            >
              <div className="relative aspect-[1440/759] w-full">
                <img
                  src={a.banners[i % a.banners.length]}
                  alt=""
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={i === 0 ? "high" : "auto"}
                  width={1440}
                  height={759}
                  className="absolute inset-0 h-full w-full object-cover saturate-[1.2]"
                />
                <div
                  className={`absolute inset-0 ${
                    i === 2
                      ? "bg-gradient-to-l from-background/80 via-background/40 to-transparent"
                      : i === 3
                      ? "bg-gradient-to-tl from-background/70 via-background/30 to-transparent"
                      : i === 4
                      ? "bg-gradient-to-bl from-background/70 via-background/30 to-transparent"
                      : "bg-gradient-to-r from-background/80 via-background/40 to-transparent"
                  }`}
                />
                <div
                  dir="ltr"
                  className={`container-page absolute inset-0 flex ${
                    i === 2
                      ? "items-center justify-end"
                      : i === 3
                      ? "items-end justify-end pb-16 sm:pb-20 lg:pb-28"
                      : i === 4
                      ? "items-start justify-end pt-24 sm:pt-32 lg:pt-44"
                      : "items-center"
                  }`}
                >
                  <div
                    dir={isRtl ? "rtl" : "ltr"}
                    className={`${i === 0 || i === 1 ? "max-w-md lg:-ml-8 xl:-ml-16" : "max-w-xl"} ${i === 2 ? "lg:-mr-16 xl:-mr-28" : ""}`}
                  >
                    {i === 0 ? (
                      <h1 className="headline-xl text-balance">
                        <StyledTitle text={s.title} />
                      </h1>
                    ) : (
                      <h2 className="headline-xl text-balance">
                        <StyledTitle text={s.title} nowrap={i === 3 || i === 4} firstPhraseAllBrand={i === 4} />
                      </h2>
                    )}
                    <p className="mt-8 max-w-md text-sm leading-relaxed text-foreground/80 sm:text-base" style={{ textAlign: "justify" }}>
                      {s.body}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous"
        onClick={() => embla?.scrollPrev()}
        className="absolute start-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/30 p-2 backdrop-blur transition hover:bg-background/60"
      >
        <img src={a.prevBtn} alt="" className="h-8 w-8 rtl:rotate-180" />
      </button>
      <button
        type="button"
        aria-label="Next"
        onClick={() => embla?.scrollNext()}
        className="absolute end-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/30 p-2 backdrop-blur transition hover:bg-background/60"
      >
        <img src={a.nextBtn} alt="" className="h-8 w-8 rtl:rotate-180" />
      </button>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => embla?.scrollTo(i)}
            className={`h-2 rounded-full transition-all ${
              selected === i ? "w-8 bg-primary-foreground" : "w-2 bg-primary-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
