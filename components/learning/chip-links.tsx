import Link from "next/link";

type ChipLinksProps = {
  title: string;
  /** Name of the section for screen readers. */
  label: string;
  links: { href: string; label: string }[];
};

export function ChipLinks({ title, label, links }: ChipLinksProps) {
  return (
    <section className="knowledge-related-questions" aria-label={label}>
      <div className="knowledge-section-header">
        <h2>{title}</h2>
      </div>
      <div className="category-filter-nav">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="category-filter-chip">
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
