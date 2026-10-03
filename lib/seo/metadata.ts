import type { Metadata } from "next";
import { truncate } from "@/lib/text";
import { absoluteUrl, siteConfig } from "./site-config";

/** Longer descriptions are cut in search results anyway. */
const MAX_DESCRIPTION_LENGTH = 160;

type PageMetadata = {
  /** Path of the page, with slashes at both ends. */
  path: string;
  /** Without the site name: the root layout adds „ | Gramapedia”. */
  title: string;
  description: string;
  type?: "website" | "article";
  robots?: Metadata["robots"];
};

/** Search engine and sharing data of a page. X and the others read the Open Graph fields. */
export function pageMetadata({ path, title, description: text, type = "website", robots }: PageMetadata): Metadata {
  const url = absoluteUrl(path);
  const description = truncate(text, MAX_DESCRIPTION_LENGTH);
  return {
    title,
    description,
    robots,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "ro_RO",
      type,
      images: [{ url: absoluteUrl("/og-image.png"), width: 1200, height: 630, alt: "Gramapedia: Limbă. Logică. Claritate." }],
    },
  };
}
