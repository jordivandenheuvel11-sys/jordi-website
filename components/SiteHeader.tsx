"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { whatsappHref } from "@/lib/site";

const NAV = [
  ["/werk/", "Werk"],
  ["/diensten/", "Diensten"],
  ["/prijzen/", "Prijzen"],
  ["/blog/", "Blog"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [bannerOpen, setBannerOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("banner-hidden", !bannerOpen);
  }, [bannerOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#inhoud">
        Ga naar inhoud
      </a>

      {bannerOpen ? (
        <div className="banner" id="banner">
          <p>
            <span className="banner-tag">Nieuw</span>
            <span className="banner-full">Websites vanaf €500. Custom software vanaf €750.</span>
            <span className="banner-short">Vanaf €500.</span>
            <Link href="/prijzen/">Bekijk prijzen →</Link>
          </p>
          <button
            className="banner-close"
            type="button"
            aria-label="Melding sluiten"
            onClick={() => setBannerOpen(false)}
          >
            ×
          </button>
        </div>
      ) : null}

      <header className="site-header">
        <Link className="brand" href="/" aria-label="Jordi, naar de homepage">
          <BrandMark />
          Jordi
        </Link>

        <nav className="pill-nav" aria-label="Hoofdmenu">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname.startsWith(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="btn btn-ghost btn-sm" href="/prijzen/">
            Prijzen
          </Link>
          <a
            className="btn btn-dark btn-sm"
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
          >
            App via WhatsApp
          </a>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span className="sr-only">Menu</span>
        </button>
      </header>

      <div className={menuOpen ? "mobile-menu is-open" : "mobile-menu"} id="mobile-menu" hidden={!menuOpen}>
        {NAV.map(([href, label]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <Link href="/noord-limburg/">Noord-Limburg</Link>
        <Link href="/over/">Over</Link>
        <Link href="/contact/">Contact</Link>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
          App via WhatsApp
        </a>
      </div>
    </>
  );
}
