import type { ReactNode } from "react";

interface PageBannerProps {
  image: string;
  title: string;
  subtitle?: string;
  textImage?: string;
  children?: ReactNode;
}

export function PageBanner({ image, title, subtitle, textImage, children }: PageBannerProps) {
  return (
    <section className="relative">
      <div className="relative aspect-[1440/520] max-h-[520px] w-full">
        <img loading="lazy" decoding="async" src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/55 to-primary/20" />
        <div className="container-page absolute inset-0 flex items-center">
          <div className="max-w-2xl text-primary-foreground">
            {textImage ? (
              <img loading="lazy" decoding="async" src={textImage} alt={title} className="mb-4 max-h-32 w-auto" />
            ) : (
              <h1 className="headline-xl text-balance">{title}</h1>
            )}
            {subtitle && (
              <p className="mt-4 max-w-xl text-base opacity-90 sm:text-lg">{subtitle}</p>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
