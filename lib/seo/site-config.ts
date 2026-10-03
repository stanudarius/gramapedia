const fallbackSiteUrl = "https://gramapedia.ro";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || fallbackSiteUrl;

export const siteConfig = {
  name: "Gramapedia",
  url: configuredSiteUrl.replace(/\/+$/, ""),
  email: "clubul.de.gramatica@gmail.com",
  instagramUrl: "https://instagram.com/gramapedia",
};

/** `/teorie/` → `https://gramapedia.ro/teorie/` */
export const absoluteUrl = (path: string) => `${siteConfig.url}${path}`;
