import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/insights/mdx";
import { Container } from "@/components/ui/primitives";
import { rehypeHeadingIds } from "@/lib/heading-ids";
import { formatDate, getArticle, getArticles } from "@/lib/insights";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Note not found" };
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `/insights/${article.slug}`,
      type: "article",
      publishedTime: article.published,
    },
  };
}

function ArticleFallback() {
  return (
    <Container className="py-20">
      <p className="eyebrow">Insights</p>
      <p className="mt-6 text-body">Loading the note…</p>
    </Container>
  );
}

async function ArticleView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const all = await getArticles();
  const related = article.related
    .map((relatedSlug) => all.find((item) => item.slug === relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/insights/${article.slug}`,
    inLanguage: "en-US",
  };

  return (
    <Container className="py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <p className="font-mono text-[12px] text-muted">
        <Link href="/insights" className="text-accent-deep">
          Insights
        </Link>
        <span> · {article.category}</span>
      </p>
      <h1 className="mt-4 max-w-[20em] text-[2.1rem] leading-[1.15] font-medium tracking-[-0.022em] text-navy md:text-[2.5rem]">
        {article.title}
      </h1>
      <p className="lede mt-5">{article.description}</p>
      <p className="mt-5 font-mono text-[12px] text-muted">
        {article.author} · {formatDate(article.published)} · {article.readingMinutes} min read
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_200px]">
        <div>
          <nav aria-label="Contents" className="mb-10 border border-line bg-paper p-5 lg:hidden">
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Contents</p>
            <ol className="mt-3 space-y-2">
              {article.headings
                .filter((heading) => heading.level === 2)
                .map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className="text-sm text-ink">
                      {heading.text}
                    </a>
                  </li>
                ))}
            </ol>
          </nav>
          <article className="prose-article max-w-[68ch]">
            <MDXRemote
              source={article.body}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeHeadingIds],
                },
              }}
            />
          </article>

          {related.length ? (
            <aside className="mt-14 max-w-[68ch] border-t border-line pt-8">
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Related notes</p>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/insights/${item.slug}`} className="text-navy">
                      {item.title}
                    </Link>
                    <span className="mt-1 block text-sm text-muted">{item.category}</span>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>

        <nav aria-label="Contents" className="hidden lg:block">
          <div className="sticky top-32">
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Contents</p>
            <ol className="mt-4 space-y-2">
              {article.headings
                .filter((heading) => heading.level === 2)
                .map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className="text-sm leading-5 text-body hover:text-navy">
                      {heading.text}
                    </a>
                  </li>
                ))}
            </ol>
          </div>
        </nav>
      </div>
    </Container>
  );
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<ArticleFallback />}>
      <ArticleView params={params} />
    </Suspense>
  );
}
