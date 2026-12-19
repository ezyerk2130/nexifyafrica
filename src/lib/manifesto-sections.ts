import { normalizePathSegment } from "@/lib/slug";
import type { ManifestoPTBlock } from "@/sanity/lib/queries";

export type ManifestoTocItem = {
  id: string;
  title: string;
  key: string;
};

export function portableTextBlockToPlain(block: ManifestoPTBlock): string {
  if (block._type !== "block" || !Array.isArray(block.children)) {
    return "";
  }

  return block.children
    .map((child: { text?: string }) =>
      typeof child.text === "string" ? child.text : "",
    )
    .join("")
    .trim();
}

export function extractManifestoToc(
  body: ManifestoPTBlock[] | undefined,
): ManifestoTocItem[] {
  if (!body?.length) return [];

  const seen = new Map<string, number>();
  const items: ManifestoTocItem[] = [];

  for (const block of body) {
    if (block._type !== "block" || block.style !== "h2") continue;

    const title = portableTextBlockToPlain(block);
    if (!title) continue;

    const base = normalizePathSegment(title) || "section";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    const key = typeof block._key === "string" ? block._key : id;

    items.push({ id, title, key });
  }

  return items;
}

export function manifestoSectionIdMap(
  items: ManifestoTocItem[],
): Map<string, string> {
  return new Map(items.map((item) => [item.key, item.id]));
}