"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { navigation } from "@/lib/site-data";

function positionMobileMenu(menu: HTMLDetailsElement) {
  const summary = menu.querySelector("summary");
  if (!summary || !menu.open) return;
  const top = Math.max(8, summary.getBoundingClientRect().bottom + 10);
  menu.style.setProperty("--mobile-menu-top", `${top}px`);
  menu.style.setProperty("--mobile-menu-height", `${Math.max(0, window.innerHeight - top - 12)}px`);
}

export function SiteHeader() {
  const mobileNavRef = useRef<HTMLDetailsElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const menu = mobileNavRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      const menu = mobileNavRef.current;
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    const desktopQuery = window.matchMedia("(min-width: 981px)");
    const handleDesktopChange = () => {
      if (desktopQuery.matches && mobileNavRef.current) {
        mobileNavRef.current.open = false;
      }
    };
    const handleFocus = (event: FocusEvent) => {
      const menu = mobileNavRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    const updateMenuPosition = () => {
      if (mobileNavRef.current) positionMobileMenu(mobileNavRef.current);
    };
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, { passive: true });
    desktopQuery.addEventListener("change", handleDesktopChange);
    document.addEventListener("focusin", handleFocus);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition);
      desktopQuery.removeEventListener("change", handleDesktopChange);
      document.removeEventListener("focusin", handleFocus);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMobileNav = () => {
    if (mobileNavRef.current) {
      mobileNavRef.current.open = false;
    }
  };

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="site-header__brand" href="/" aria-label="Gramapedia — începutul paginii">
          <BrandMark />
        </Link>

        <nav className="desktop-nav" aria-label="Navigație principală">
          {navigation.map((item) =>
            item.href.startsWith("/") ? (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ) : (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            )
          )}
        </nav>

        <a className="button button--small button--coral header-cta" href="#inscrieri">
          Înscrieri
        </a>

        <details
          className="mobile-nav"
          ref={mobileNavRef}
          onToggle={(event) => {
            positionMobileMenu(event.currentTarget);
            setIsMenuOpen(event.currentTarget.open);
          }}
        >
          <summary aria-label={isMenuOpen ? "Închide meniul" : "Deschide meniul"}>
            {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </summary>
          <nav aria-label="Navigație mobilă">
            {navigation.map((item) =>
              item.href.startsWith("/") ? (
                <Link key={item.href} href={item.href} onClick={closeMobileNav}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.href} href={item.href} onClick={closeMobileNav}>
                  {item.label}
                </a>
              )
            )}
            <a className="mobile-nav__cta" href="#inscrieri" onClick={closeMobileNav}>
              Înscrieri
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
