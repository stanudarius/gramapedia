import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LearningHeader } from "@/components/learning/learning-header";
import { LearningPageHeader } from "@/components/learning/learning-page-header";

export const metadata: Metadata = { title: { absolute: "Pagină negăsită | Gramapedia" } };

const destinations = [
  { href: "/dileme/", title: "Dileme", description: "Compară două forme și vezi care e corectă" },
  { href: "/teorie/", title: "Teorie", description: "Recitește o lecție" },
  { href: "/grile/", title: "Grile", description: "Exersează pe o temă" },
  { href: "/dictionar/", title: "Dicționar", description: "Caută sensul unui cuvânt" },
];

export default function NotFound() {
  return (
    <main className="knowledge-page">
      <LearningHeader />
      <div className="knowledge-shell knowledge-shell--detail">
        <LearningPageHeader
          eyebrow="Eroare 404"
          title="Pagina nu a fost găsită"
          description={<>Adresa poate fi scrisă greșit sau pagina a fost mutată. Încearcă una dintre secțiunile de mai jos ori mergi la <Link href="/">prima pagină</Link>.</>}
        />
        <nav className="knowledge-children" aria-label="Secțiunile site-ului">
          <div className="knowledge-child-grid">
            {destinations.map(({ href, title, description }) => (
              <Link className="knowledge-child-card" href={href} key={href}>
                <div className="knowledge-child-card__body">
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </main>
  );
}
