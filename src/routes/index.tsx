import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { HeroSlider } from "@/components/home/HeroSlider";
import { WhoWeAreCards } from "@/components/home/WhoWeAreCards";
import { ProductsTeaser } from "@/components/home/ProductsTeaser";
import { ChairmanMessage } from "@/components/home/ChairmanMessage";
import { LeadershipTeaser } from "@/components/home/LeadershipTeaser";
import { QualityStrip } from "@/components/home/QualityStrip";
import { NewsGrid } from "@/components/home/NewsGrid";
import { ContactSection } from "@/components/home/ContactSection";
import banner1 from "@/assets/images/banner-photo-01-1440x759.png.asset.json";
import ogHome from "@/assets/images/og-home.jpg";
import logo from "@/assets/october-pharma-logo.png";

const SITE_URL = "https://octoberpharmaegx.lovable.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "October Pharma — Quality You Trust, Care Patients Deserve" },
      {
        name: "description",
        content:
          "October Pharma is a trusted Egyptian pharmaceutical company delivering innovative, high-quality medicines to patients in 35+ countries.",
      },
      { property: "og:title", content: "October Pharma — Quality You Trust, Care Patients Deserve" },
      {
        property: "og:description",
        content:
          "Trusted Egyptian pharmaceutical company delivering quality medicines, herbal, supplement, and cosmeceutical products since 1987.",
      },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}${ogHome}` },
      { name: "twitter:image", content: `${SITE_URL}${ogHome}` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "preload", as: "image", href: banner1.url, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "October Pharma",
          legalName: "October Pharma S.A.E",
          url: SITE_URL,
          logo: `${SITE_URL}${logo}`,
          foundingDate: "1987",
          description:
            "Trusted Egyptian pharmaceutical company delivering quality medicines, herbal, supplement, and cosmeceutical products since 1987.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "First Industrial Zone, Plot# 190",
            addressLocality: "6th of October City",
            addressRegion: "Giza",
            addressCountry: "EG",
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+20-2-382-47231",
              contactType: "customer service",
              email: "info@octoberpharma.com",
              areaServed: "EG",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "October Pharma",
          url: SITE_URL,
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <HeroSlider />
      <WhoWeAreCards />
      <ProductsTeaser />
      <ChairmanMessage />
      <LeadershipTeaser />
      <QualityStrip />
      <NewsGrid />
      <ContactSection />
    </SiteLayout>
  );
}
