import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { siteConfig } from "@/lib/seo/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <div>
          <a href="#top" aria-label="Înapoi la început"><BrandMark /></a>
        </div>
        <div className="site-footer__links">
          <p className="eyebrow">Explorează</p>
          <Link href="/dileme/">Dileme</Link>
          <Link href="/teorie/">Teorie</Link>
          <Link href="/grile/">Grile</Link>
          <Link href="/conjugare/">Conjugare</Link>
          <a href="#concurs">Concurs</a>
          <a href="#inscrieri">Înscrieri</a>
        </div>
        <div className="site-footer__links">
          <p className="eyebrow">Contact</p>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email} <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="shell site-footer__bottom">
        <span>© {new Date().getFullYear()} Gramapedia</span>
        <span>Colegiul Național „Gheorghe Lazăr”</span>
      </div>
    </footer>
  );
}
