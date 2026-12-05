type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

function textOf(node: Node): string {
  if (node.type === "text" || node.type === "inlineCode") return node.value || "";
  return (node.children || []).map(textOf).join("");
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function rehypeHeadingIds() {
  const seen = new Map<string, number>();
  return (tree: Node) => {
    const walk = (node: Node) => {
      if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
        const base = slugify(textOf(node));
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        node.properties = { ...(node.properties || {}), id: count === 0 ? base : `${base}-${count}` };
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
