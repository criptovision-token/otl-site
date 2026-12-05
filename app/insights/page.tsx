import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageIntro } from "@/components/ui/primitives";
import { formatDate, getArticles, insightCategories } from "@/lib/insights";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Insights",
  description:
    "Engineering notes from OrionTrustLabs on blockchain infrastructure, smart contract monitoring, and protocol intelligence. Not a feed of fabricated announcements.",
  path: "/insights",
});

export default async function InsightsPage() {
  const articles = await getArticles();
  const [featured, ...rest] = articles;
  const counts = new Map(insightCategories.map((category) => [category, articles.filter((article) => article.category === category).length]));

  return (
    <>
      <PageIntro
        eyebrow="Insights"
        title="Notes from the engineering work."
        lede="Technical writing on infrastructure, contract monitoring, and the assumptions a real-time system has to make. Company announcements are published only when there is something confirmed to report. There are none in this index."
      />
      <Container className="grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <aside className="lg:col-span-4">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Categories</p>
          <ul className="mt-4 border-t border-line">
            {insightCategories.map((category) => (
              <li key={category} className="flex items-baseline justify-between gap-4 border-b border-line py-3 text-sm">
                <span className="text-ink">{category}</span>
                <span className="font-mono text-[12px] text-muted">{counts.get(category) || "—"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted">
            Company Updates stays empty until a confirmed note exists. Research notes here are engineering commentary, not experimental results.
          </p>
        </aside>

        <div className="lg:col-span-8">
          {featured ? (
            <article className="border-b border-line pb-10">
              <p className="eyebrow">{featured.category}</p>
              <h2 className="mt-4 text-[1.85rem] leading-snug font-medium tracking-[-0.02em] text-navy">
                <Link href={`/insights/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="mt-4 max-w-[62ch] text-[16.5px] leading-7 text-body">{featured.description}</p>
              <p className="mt-4 font-mono text-[12px] text-muted">
                {formatDate(featured.published)} · {featured.readingMinutes} min read
              </p>
            </article>
          ) : (
            <p className="text-body">No notes have been published yet.</p>
          )}

          <ul className="mt-2">
            {rest.map((article) => (
              <li key={article.slug} className="grid gap-3 border-b border-line py-6 md:grid-cols-12">
                <p className="font-mono text-[12px] text-muted md:col-span-4">
                  {formatDate(article.published)}
                  <span className="mt-1 block text-ink">{article.category}</span>
                </p>
                <div className="md:col-span-8">
                  <h3 className="text-lg text-navy">
                    <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-body">{article.description}</p>
                  <p className="mt-2 font-mono text-[12px] text-muted">{article.readingMinutes} min read</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </>
  );
}
