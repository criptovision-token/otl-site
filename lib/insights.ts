import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const insightCategories = [
  "Blockchain Infrastructure",
  "Smart Contract Security",
  "Protocol Intelligence",
  "Engineering",
  "Research",
  "Company Updates",
] as const;

export type InsightCategory = (typeof insightCategories)[number];

export type Heading = { id: string; text: string; level: 2 | 3 };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: InsightCategory;
  published: string;
  author: string;
  related: string[];
  body: string;
  readingMinutes: number;
  headings: Heading[];
};

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return `${months[month - 1]} ${day}, ${year}`;
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function headingsFrom(markdown: string): Heading[] {
  const seen = new Map<string, number>();
  const headings: Heading[] = [];
  for (const line of markdown.split("\n")) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const text = match[2].replace(/[`*_]/g, "").trim();
    const base = slugify(text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    headings.push({
      id: count === 0 ? base : `${base}-${count}`,
      text,
      level: match[1].length === 2 ? 2 : 3,
    });
  }
  return headings;
}

function readingMinutes(markdown: string) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_\[\]()`]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(4, Math.round(words / 220));
}

function isCategory(value: unknown): value is InsightCategory {
  return typeof value === "string" && insightCategories.includes(value as InsightCategory);
}

function loadArticles(): Article[] {
  const directory = path.join(process.cwd(), "content", "insights");
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(directory, file), "utf8");
      const { data, content } = matter(raw);
      if (!isCategory(data.category)) {
        throw new Error(`Invalid category in ${file}`);
      }
      const slug = file.replace(/\.mdx$/, "");
      return {
        slug,
        title: String(data.title),
        description: String(data.description),
        category: data.category,
        published: String(data.published),
        author: String(data.author || "OrionTrustLabs Engineering"),
        related: Array.isArray(data.related) ? data.related.map(String) : [],
        body: content.trim(),
        readingMinutes: readingMinutes(content),
        headings: headingsFrom(content),
      } satisfies Article;
    })
    .sort((a, b) => (a.published < b.published ? 1 : -1));
}

export async function getArticles() {
  "use cache";
  return loadArticles();
}

export async function getArticle(slug: string) {
  const articles = await getArticles();
  return articles.find((article) => article.slug === slug) ?? null;
}
