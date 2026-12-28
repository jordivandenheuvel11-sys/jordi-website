#!/usr/bin/env python3
"""Generate the static SEO pages for jordivdheuvel.me."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://jordivdheuvel.me"
TODAY = "2026-12-28"
CSS = "css/styles.css?v=12"

BRAND_SVG = """<svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true">
          <path d="M5.5 18.5a8.5 8.5 0 0 1 17 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M9.2 18.5a4.8 4.8 0 0 1 9.6 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        </svg>"""

FOOTER_MARK = """<svg class="footer-mark" viewBox="0 0 1200 640" width="1200" height="640" aria-hidden="true">
        <path d="M20 620a580 580 0 0 1 1160 0" fill="none" stroke="#e9e9e9" stroke-width="36"/>
        <path d="M250 620a350 350 0 0 1 700 0" fill="none" stroke="#f0f0f0" stroke-width="32"/>
      </svg>"""


def prefix(depth: int) -> str:
    return "../" * depth


def href(depth: int, target: str) -> str:
    pre = prefix(depth)
    if target in ("", "/"):
        return pre or "./"
    return pre + target


def chrome_open(depth: int, current: str) -> str:
    pre = prefix(depth)
    home = href(depth, "")
    nav = [
        ("werk/", "Werk"),
        ("diensten/", "Diensten"),
        ("prijzen/", "Prijzen"),
        ("blog/", "Blog"),
    ]
    nav_html = []
    mobile = []
    for path, label in nav:
        current_attr = ' aria-current="page"' if current.startswith(path) else ""
        nav_html.append(f'<a href="{href(depth, path)}"{current_attr}>{label}</a>')
        mobile.append(f'<a href="{href(depth, path)}">{label}</a>')
    return f"""    <a class="skip-link" href="#inhoud">Ga naar inhoud</a>

    <div class="banner" id="banner">
      <p>
        <span class="banner-tag">Nieuw</span>
        <span class="banner-full">Websites vanaf €500. Custom software vanaf €750.</span>
        <span class="banner-short">Vanaf €500.</span>
        <a href="{href(depth, "prijzen/")}">Bekijk prijzen →</a>
      </p>
      <button class="banner-close" type="button" aria-label="Melding sluiten">×</button>
    </div>

    <header class="site-header">
      <a class="brand" href="{home}" aria-label="Jordi, naar de homepage">
        {BRAND_SVG}
        Jordi
      </a>

      <nav class="pill-nav" aria-label="Hoofdmenu">
        {"".join(nav_html)}
      </nav>

      <div class="header-actions">
        <a class="btn btn-ghost btn-sm" href="{href(depth, "prijzen/")}">Prijzen</a>
        <a class="btn btn-dark btn-sm" data-whatsapp href="{href(depth, "contact/")}">App via WhatsApp</a>
      </div>

      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu">
        <span></span><span></span>
        <span class="sr-only">Menu</span>
      </button>
    </header>

    <div class="mobile-menu" id="mobile-menu" hidden>
      {"".join(mobile)}
      <a href="{href(depth, "noord-limburg/")}">Noord-Limburg</a>
      <a href="{href(depth, "over/")}">Over</a>
      <a href="{href(depth, "contact/")}">Contact</a>
      <a data-whatsapp href="{href(depth, "contact/")}">App via WhatsApp</a>
    </div>
"""


def chrome_close(depth: int) -> str:
    pre = prefix(depth)
    home = href(depth, "")
    return f"""    <footer class="site-footer">
      <div class="footer-grid">
        <div>
          <a class="brand" href="{home}">
            {BRAND_SVG}
            Jordi
          </a>
          <p>Websites en software op maat, met persoonlijk contact via WhatsApp.</p>
        </div>
        <div>
          <h2>Diensten</h2>
          <a href="{href(depth, "website-laten-maken/")}">Website laten maken</a>
          <a href="{href(depth, "custom-software/")}">Custom software</a>
          <a href="{href(depth, "prijzen/")}">Prijzen</a>
          <a href="{href(depth, "werkwijze/")}">Werkwijze</a>
        </div>
        <div>
          <h2>Lezen</h2>
          <a href="{href(depth, "werk/")}">Werk</a>
          <a href="{href(depth, "blog/")}">Blog</a>
          <a href="{href(depth, "vragen/")}">Vragen</a>
          <a href="{href(depth, "over/")}">Over Jordi</a>
        </div>
        <div>
          <h2>Regio</h2>
          <a href="{href(depth, "noord-limburg/")}">Noord-Limburg</a>
          <a href="{href(depth, "website-maken-venlo/")}">Venlo</a>
          <a href="{href(depth, "website-maken-venray/")}">Venray</a>
          <a href="{href(depth, "contact/")}">Contact</a>
          <a data-whatsapp href="{href(depth, "contact/")}">06 12 42 53 90</a>
          <a href="https://www.linkedin.com/in/jordi-van-den-heuvel-958680257" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="{href(depth, "privacy.html")}">Privacy</a>
        </div>
      </div>
      {FOOTER_MARK}
      <div class="footer-bottom">
        <span>© 2026 Jordi</span>
        <span>
          <a href="{href(depth, "privacy.html")}">Privacy</a>
          <a href="{href(depth, "prijzen/")}">Prijzen</a>
          <a href="{href(depth, "contact/")}">Contact</a>
        </span>
      </div>
    </footer>

    <a class="wa-float" data-whatsapp href="{href(depth, "contact/")}" aria-label="App Jordi via WhatsApp op 06 12 42 53 90">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path fill="#128C3E" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.98c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.56-.35.75-.35h.54c.17 0 .4-.06.63.48.24.56.8 1.94.87 2.08.07.14.12.3.02.49-.1.19-.14.3-.28.47-.14.16-.3.36-.42.48-.14.14-.28.29-.12.56.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.28.36-.23.61-.14.24.1 1.55.73 1.82.86.27.14.45.2.51.31.07.12.07.66-.17 1.34z"/>
      </svg>
      <span aria-hidden="true">WhatsApp</span>
    </a>

    <script src="{pre}js/config.js"></script>
    <script src="{pre}js/main.js"></script>
    <script>
      window.va = window.va || function () {{ (window.vaq = window.vaq || []).push(arguments); }};
    </script>
    <script defer src="/_vercel/insights/script.js"></script>
"""


def crumbs(depth: int, items: list[tuple[str, str]]) -> str:
    if not items:
        return ""
    parts = [f'<a href="{href(depth, "")}">Home</a>']
    for i, (path, label) in enumerate(items):
        parts.append("<span aria-hidden=\"true\">/</span>")
        if i == len(items) - 1:
            parts.append(f"<span>{label}</span>")
        else:
            parts.append(f'<a href="{href(depth, path)}">{label}</a>')
    return f'<nav class="crumbs" aria-label="Broodkruimel">{"".join(parts)}</nav>'


def breadcrumb_schema(items: list[tuple[str, str]]) -> dict:
    elements = [{"@type": "ListItem", "position": 1, "name": "Home", "item": BASE + "/"}]
    for i, (path, label) in enumerate(items, start=2):
        elements.append(
            {
                "@type": "ListItem",
                "position": i,
                "name": label,
                "item": BASE + "/" + path,
            }
        )
    return {"@type": "BreadcrumbList", "itemListElement": elements}


def person() -> dict:
    return {
        "@type": "Person",
        "@id": BASE + "/#person",
        "name": "Jordi van den Heuvel",
        "url": BASE + "/",
        "jobTitle": "Freelance maker van websites en software",
        "description": "Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.",
        "telephone": "+31612425390",
        "sameAs": ["https://www.linkedin.com/in/jordi-van-den-heuvel-958680257"],
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Venlo",
            "addressRegion": "Limburg",
            "addressCountry": "NL",
        },
    }


def website() -> dict:
    return {
        "@type": "WebSite",
        "@id": BASE + "/#website",
        "url": BASE + "/",
        "name": "Jordi",
        "inLanguage": "nl-NL",
        "publisher": {"@id": BASE + "/#person"},
    }


def head(page: dict) -> str:
    depth = page["depth"]
    pre = prefix(depth)
    canonical = page["canonical"]
    robots = page.get("robots", "index, follow")
    image = page.get("image", BASE + "/assets/photos/hero.jpg")
    og_type = page.get("og_type", "website")
    schema = json.dumps(page["schema"], ensure_ascii=False, indent=2)
    return f"""    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{page["title"]}</title>
    <meta name="description" content="{page["description"]}" />
    <meta name="robots" content="{robots}" />
    <link rel="canonical" href="{canonical}" />
    <meta property="og:locale" content="nl_NL" />
    <meta property="og:type" content="{og_type}" />
    <meta property="og:site_name" content="Jordi" />
    <meta property="og:title" content="{page["title"]}" />
    <meta property="og:description" content="{page["description"]}" />
    <meta property="og:url" content="{canonical}" />
    <meta property="og:image" content="{image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="{page["title"]}" />
    <meta name="twitter:description" content="{page["description"]}" />
    <meta name="twitter:image" content="{image}" />
    <link rel="icon" href="{pre}assets/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>
      .brand svg {{ width: 22px; height: 22px; }}
      .banner-short {{ display: none; }}
      .footer-mark {{ display: block; width: min(1200px, 100%); height: auto; }}
      @media (max-width: 900px) {{ .banner-short {{ display: inline; }} .banner-full {{ display: none; }} }}
    </style>
    <link rel="stylesheet" href="{pre}{CSS}" />
    <script type="application/ld+json">
{schema}
    </script>
"""


def write_page(rel_path: str, page: dict, body: str) -> None:
    html = f"""<!DOCTYPE html>
<html lang="nl">
  <head>
{head(page)}  </head>
  <body>
{chrome_open(page["depth"], page.get("current", ""))}
{body}
{chrome_close(page["depth"])}  </body>
</html>
"""
    path = ROOT / rel_path
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html, encoding="utf-8")


def graph(page_schema: list[dict]) -> dict:
    return {"@context": "https://schema.org", "@graph": [website(), person(), *page_schema]}


def inner(
    *,
    rel: str,
    depth: int,
    current: str,
    title: str,
    description: str,
    canonical: str,
    h1: str,
    lead: str,
    body: str,
    crumbs_items: list[tuple[str, str]],
    schema_nodes: list[dict],
    cta_title: str,
    cta_text: str,
    cta_message: str,
    image: str | None = None,
    og_type: str = "website",
    meta_line: str = "",
    wide: bool = False,
) -> None:
    page = {
        "depth": depth,
        "current": current,
        "title": title,
        "description": description,
        "canonical": canonical,
        "og_type": og_type,
        "schema": graph([*schema_nodes, breadcrumb_schema(crumbs_items)]),
    }
    if image:
        page["image"] = image
    meta = f'<p class="meta-line">{meta_line}</p>' if meta_line else ""
    wide_class = " page-wide" if wide else ""
    html = f"""    <main id="inhoud" class="page{wide_class}">
      {crumbs(depth, crumbs_items)}
      <h1>{h1}</h1>
      {meta}
      <p class="lead">{lead}</p>
      <div class="prose">
{body}
      </div>
      <section class="page-cta">
        <h2>{cta_title}</h2>
        <p>{cta_text}</p>
        <a class="btn btn-dark" data-whatsapp data-message="{cta_message}" href="{href(depth, "contact/")}">App via WhatsApp</a>
      </section>
    </main>
"""
    write_page(rel, page, html)


def webpage(canonical: str, name: str, description: str, extra: dict | None = None) -> dict:
    node = {
        "@type": "WebPage",
        "@id": canonical + "#webpage",
        "url": canonical,
        "name": name,
        "description": description,
        "inLanguage": "nl-NL",
        "isPartOf": {"@id": BASE + "/#website"},
        "about": {"@id": BASE + "/#person"},
        "dateModified": TODAY,
    }
    if extra:
        node.update(extra)
    return node
