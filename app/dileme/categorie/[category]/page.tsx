import type { Metadata } from "next";
import Link from "next/link";
import { DilemmaPreview } from "@/components/dilemmas/dilemma-preview";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { LearningHeader } from "@/components/learning/learning-header";
import { getDilemmaCategories, getDilemmaCategory, getDilemmaCategoryPath } from "@/lib/content/dilemma-categories";
import { getDilemmasByCategory } from "@/lib/content/dilemmas";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return getDilemmaCategories().map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const category = getDilemmaCategory((await params).category);
  if (!category) notFound();

  return pageMetadata({
    path: getDilemmaCategoryPath(category.name),
    title: `Dileme de ${category.name.toLocaleLowerCase("ro")} cu exemple`,
    description: category.description,
  });
}

export default async function CategoryHubPage({ params }: PageProps) {
  const category = getDilemmaCategory((await params).category);
  if (!category) notFound();

  const { slug, name, description } = category;
  const path = getDilemmaCategoryPath(name);
  const dilemmas = getDilemmasByCategory(name);

  return (
    <main className="knowledge-page dilemma-category-hub">
      <LearningHeader />

      <JsonLd graph={[breadcrumbList({ name: "Dileme", path: "/dileme/" }, { name, path })]} />

      <div className="knowledge-shell">
        <nav className="knowledge-breadcrumbs" aria-label="Fir de navigare">
          <Link href="/"><ArrowLeft size={14} aria-hidden="true" /> Acasă</Link>
          <span>/</span>
          <Link href="/dileme/">Dileme</Link>
          <span>/</span>
          <span>{name}</span>
        </nav>

        <header className="knowledge-hero">
          <div>
            <h1>Dileme de {name.toLocaleLowerCase("ro")}</h1>
            <p className="knowledge-lede">{description}</p>
          </div>
        </header>

        <nav className="category-filter-nav" aria-label="Filtrare pe categorii">
          {getDilemmaCategories().map((item) => item.slug === slug ? (
            <span key={item.slug} className="category-filter-chip is-active" aria-current="page">{item.name}</span>
          ) : (
            <Link key={item.slug} href={getDilemmaCategoryPath(item.name)} className="category-filter-chip">
              {item.name}
            </Link>
          ))}
        </nav>

        {slug === "morfologie" && (
          <section className="knowledge-callout" aria-label="Ghid de morfologie">
            <div>
              <h2>De la forma corectă la regula de acord</h2>
              <p>La verbe, verifică persoana și numărul. La formele posesive, identifică substantivul cu care se face acordul.</p>
              <div className="knowledge-inline-links">
                <Link className="knowledge-text-link" href="/teorie/MOR-002/">Recapitulează pronumele</Link>
                <Link className="knowledge-text-link" href="/teorie/MOR-003/">Recapitulează articolul</Link>
              </div>
            </div>
          </section>
        )}

        <section aria-label={`Lista dilemelor de ${name}`}>
          <div className="related-dilemmas-grid">
            {dilemmas.map((d) => (
              <DilemmaPreview key={d.id} dilemma={d} heading="h2" />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
