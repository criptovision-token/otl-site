import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/insights";
import { staticPaths } from "@/lib/navigation";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  const updated = "2026-12-05";

  return [
    ...staticPaths.map((path) => ({
      url: new URL(path, site.url).toString(),
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...articles.map((article) => ({
      url: new URL(`/insights/${article.slug}`, site.url).toString(),
      lastModified: article.published,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
