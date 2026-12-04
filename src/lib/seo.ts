/** Métadonnées SEO par page : title, description, canonical absolu, Open Graph et Twitter. */
export const SITE_URL = "https://ezoato.vercel.app";
export const OG_IMAGE = `${SITE_URL}/images/students-hero.png`;

export function canonicalUrl(path: string) {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `${SITE_URL}${clean}`;
}

export function pageHead(opts: {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  image?: string;
  /** Objets JSON-LD (schema.org) injectés dans <head> */
  jsonLd?: Array<Record<string, unknown>>;
}) {
  const url = canonicalUrl(opts.path);
  const image = opts.image ?? OG_IMAGE;
  const meta: Array<Record<string, string>> = [
    { title: opts.title },
    { name: "description", content: opts.description },
    { property: "og:title", content: opts.title },
    { property: "og:description", content: opts.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { name: "twitter:title", content: opts.title },
    { name: "twitter:description", content: opts.description },
    { name: "twitter:image", content: image },
  ];
  if (opts.noindex) meta.push({ name: "robots", content: "noindex, follow" });
  const scripts = (opts.jsonLd ?? []).map((d) => ({
    type: "application/ld+json",
    children: JSON.stringify(d),
  }));
  return { meta, links: [{ rel: "canonical", href: url }], ...(scripts.length ? { scripts } : {}) };
}
