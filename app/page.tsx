import type { Metadata } from "next";
import { AboutSection } from "@/components/home/about-section";
import { AnnouncementBar } from "@/components/home/announcement-bar";
import { AudienceSection } from "@/components/home/audience-section";
import { ContestSection } from "@/components/home/contest-section";
import { DilemmaSection } from "@/components/home/dilemma-section";
import { EnrollmentSection } from "@/components/home/enrollment-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProcessSection } from "@/components/home/process-section";
import { ReasonsSection } from "@/components/home/reasons-section";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { JsonLd } from "@/components/json-ld";
import { organization } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl, siteConfig } from "@/lib/seo/site-config";

const title = "Gramapedia — Clubul de Gramatică CNGL | Limbă, Logică, Claritate";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/",
    title,
    description:
      "Gramapedia: platformă educațională de gramatică a limbii române (CN „Gheorghe Lazăr”). Teorie DOOM3, dileme frecvente explicate și teste grilă de antrenament.",
  }),
  title: { absolute: title },
};

const website = {
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  url: absoluteUrl("/"),
  name: siteConfig.name,
  alternateName: "Clubul de Gramatică Gramapedia",
  inLanguage: "ro",
};

const club = {
  ...organization,
  description: "Clubul de gramatică al Colegiului Național „Gheorghe Lazăr”.",
  logo: absoluteUrl("/gramapedia-logo.jpg"),
  email: siteConfig.email,
  sameAs: [siteConfig.instagramUrl],
};

export default function HomePage() {
  return (
    <>
      <JsonLd graph={[website, club]} />
      <a className="skip-link" href="#main-content">
        Saltă la conținut
      </a>
      <AnnouncementBar />
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProcessSection />
        <ReasonsSection />
        <DilemmaSection />
        <ContestSection />
        <AudienceSection />
        <EnrollmentSection />
      </main>
      <SiteFooter />
    </>
  );
}
