import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { NewsGrid } from "@/components/home/NewsGrid";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Updates — October Pharma" },
      {
        name: "description",
        content:
          "Latest news, product launches, scientific events and community initiatives from October Pharma.",
      },
      { property: "og:title", content: "News & Updates — October Pharma" },
      {
        property: "og:description",
        content:
          "Stay up to date with October Pharma's milestones, partnerships, and healthcare initiatives.",
      },
      { property: "og:url", content: "/news" },
    ],
    links: [{ rel: "canonical", href: "/news" }],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <SiteLayout>
      <NewsGrid showLearnMore={false} />
    </SiteLayout>
  );
}
