import { IngestionSketch } from "@/components/diagrams/figures";

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 border-l-2 border-accent bg-sand px-5 py-4 text-[15px] leading-7 text-ink">{children}</aside>
  );
}

export const mdxComponents = {
  Note,
  IngestionSketch,
};
