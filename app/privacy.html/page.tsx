import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE } from "@/lib/site";

const title = "Privacy van berichten en deze site | Jordi";
const description =
  "Lees hoe deze site omgaat met WhatsApp-berichten, lettertypen, paginatellingen en je gegevens. Vragen via WhatsApp op 06 12 42 53 90.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://jordivdheuvel.me/privacy.html" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title,
    description,
    url: "https://jordivdheuvel.me/privacy.html",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function PrivacyPage() {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link className="brand" href="/">
          Jordi
        </Link>
        <Link className="btn btn-dark btn-sm" href="/">
          Terug naar home
        </Link>
      </header>
      <main className="legal">
        <h1>Privacy</h1>
        <p>
          Deze website is bedoeld om contact op te nemen voor websites en software. Als je op WhatsApp
          klikt, ga je naar WhatsApp met het nummer {SITE.whatsappDisplay}. Daar gelden de voorwaarden
          van WhatsApp.
        </p>
        <p>
          Berichten gebruik ik alleen om je vraag of project te behandelen. Ik verkoop geen gegevens en
          gebruik deze site niet voor advertentieprofielen.
        </p>
        <p>De lettertypen worden vanaf deze site geladen. Daarvoor gaat geen verzoek naar Google Fonts.</p>
        <p>Vercel telt de paginaweergaven van deze site. Dat gebeurt zonder advertentieprofiel.</p>
        <p>
          LinkedIn staat als gewone link in de footer. Als je die link opent, gelden de voorwaarden van
          LinkedIn.
        </p>
        <p>
          Vragen over privacy? App {SITE.whatsappDisplay} of ga naar de{" "}
          <Link href="/contact/">contactpagina</Link>.
        </p>
        <p>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
        <Link className="btn btn-dark" href="/">
          Naar de homepage
        </Link>
      </main>
      <WhatsAppFloat />
    </div>
  );
}
