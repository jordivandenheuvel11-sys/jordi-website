import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { SITE, whatsappHref } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link className="brand" href="/">
            <BrandMark />
            Jordi
          </Link>
          <p>Websites en software op maat, met persoonlijk contact via WhatsApp.</p>
        </div>
        <div>
          <h2>Diensten</h2>
          <Link href="/website-laten-maken/">Website laten maken</Link>
          <Link href="/custom-software/">Custom software</Link>
          <Link href="/prijzen/">Prijzen</Link>
          <Link href="/werkwijze/">Werkwijze</Link>
        </div>
        <div>
          <h2>Lezen</h2>
          <Link href="/werk/">Werk</Link>
          <Link href="/blog/">Blog</Link>
          <Link href="/vragen/">Vragen</Link>
          <Link href="/over/">Over Jordi</Link>
        </div>
        <div>
          <h2>Regio</h2>
          <Link href="/noord-limburg/">Noord-Limburg</Link>
          <Link href="/website-maken-venlo/">Venlo</Link>
          <Link href="/website-maken-venray/">Venray</Link>
          <Link href="/contact/">Contact</Link>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            {SITE.whatsappDisplay}
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Link href="/privacy.html">Privacy</Link>
        </div>
      </div>
      <svg className="footer-mark" viewBox="0 0 1200 640" width="1200" height="640" aria-hidden="true">
        <path d="M20 620a580 580 0 0 1 1160 0" fill="none" stroke="#e9e9e9" strokeWidth="36" />
        <path d="M250 620a350 350 0 0 1 700 0" fill="none" stroke="#f0f0f0" strokeWidth="32" />
      </svg>
      <div className="footer-bottom">
        <span>© 2026 Jordi</span>
        <span>
          <Link href="/privacy.html">Privacy</Link>
          <Link href="/prijzen/">Prijzen</Link>
          <Link href="/contact/">Contact</Link>
        </span>
      </div>
    </footer>
  );
}
