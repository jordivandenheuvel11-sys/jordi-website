import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Pagina niet gevonden op deze site | Jordi" },
  description:
    "Deze pagina bestaat niet. Ga naar de homepage, bekijk de diensten, of app 06 12 42 53 90 als je een website of software wilt laten maken.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="legal-page">
      <main className="legal">
        <h1>Deze pagina bestaat niet</h1>
        <p>De link is verouderd of het adres klopt niet. Ga terug naar de homepage, of kies een pagina hieronder.</p>
        <p>
          <Link href="/">Homepage</Link> · <Link href="/diensten/">Diensten</Link> ·{" "}
          <Link href="/noord-limburg/">Noord-Limburg</Link> · <Link href="/contact/">Contact</Link>
        </p>
        <a className="btn btn-dark" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
          App via WhatsApp
        </a>
      </main>
      <WhatsAppFloat />
    </div>
  );
}
