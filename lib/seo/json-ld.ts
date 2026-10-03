import { absoluteUrl, siteConfig } from "./site-config";

/** schema.org nodes shared by the pages. Only the types that search engines use: other markup would just repeat the page. */

export const organization = {
  "@type": "EducationalOrganization",
  "@id": absoluteUrl("/#organization"),
  name: siteConfig.name,
  url: absoluteUrl("/"),
};

type Article = {
  path: string;
  headline: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  /** Person who reviewed the text; the club is the author otherwise. */
  reviewer?: string;
};

export function article({ path, headline, description, datePublished, dateModified, reviewer }: Article) {
  const url = absoluteUrl(path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    image: absoluteUrl("/og-image.png"),
    inLanguage: "ro",
    datePublished,
    dateModified,
    author: reviewer ? { "@type": "Person", name: reviewer, url: absoluteUrl("/") } : organization,
    publisher: organization,
    mainEntityOfPage: url,
  };
}

/** Trail under „Acasă”; the last item is the page itself. */
export function breadcrumbList(...trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Acasă", path: "/" }, ...trail].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}
