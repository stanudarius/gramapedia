import type { Metadata } from "next";
import { siteConfig } from "./site-config";

export function articleMetadata({ title, description, canonicalUrl, imageAlt }: {
  title: string;
  description: string;
  canonicalUrl: string;
  imageAlt: string;
}): Metadata {
  const image = `${siteConfig.url}/og-image.png`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title, description, url: canonicalUrl,
      siteName: "Gramapedia", locale: "ro_RO", type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
