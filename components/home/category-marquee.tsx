import Link from "next/link";

/** Moving strip of links; the second, hidden copy makes the loop seamless. */
export function CategoryMarquee({ links }: { links: { label: string; href: string }[] }) {
  return (
    <nav className="grammar-marquee" aria-label="Categorii de dileme">
      <div className="grammar-marquee__window">
        <div className="grammar-marquee__track">
          {[false, true].map(isCopy => (
            <div key={String(isCopy)} className="grammar-marquee__group" aria-hidden={isCopy || undefined}>
              {links.map(({ label, href }) => (
                <Link key={href} href={href} tabIndex={isCopy ? -1 : undefined} className="grammar-marquee__item">
                  Dileme de {label.toLocaleLowerCase("ro")}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
