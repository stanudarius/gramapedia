"use client";

import { usePathname } from "next/navigation";
import { BookA, BookOpen, Languages, PenLine, Sparkles } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

const tabs = [
  { href: "/dileme/", label: "Dileme", icon: Sparkles },
  { href: "/teorie/", label: "Teorie", icon: BookOpen },
  // The page carries all the questions, so it is loaded only on click.
  { href: "/grile/", label: "Grile", icon: PenLine, prefetch: false },
  { href: "/conjugare/", label: "Conjugare", icon: Languages },
  { href: "/dictionar/", label: "Dicționar", icon: BookA },
];

export function LearningHeader() {
  const pathname = usePathname();

  return (
    <>
      <a className="skip-link" href="#continut">
        Saltă la conținut
      </a>
      <header className="learning-header">
        <div className="shell learning-header__inner">
          <Link className="learning-header__brand" href="/" prefetch={false} aria-label="Înapoi la Gramapedia">
            <BrandMark />
          </Link>
          <nav className="learning-header__nav" aria-label="Navigație de învățare">
            {tabs.map(({ href, label, icon: Icon, prefetch }) => {
              const isActive = pathname?.startsWith(href.slice(0, -1));
              return (
                <Link
                  key={href}
                  className={`learning-header__tab${isActive ? " is-active" : ""}`}
                  href={href}
                  prefetch={prefetch}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <span id="continut" tabIndex={-1} />
    </>
  );
}
