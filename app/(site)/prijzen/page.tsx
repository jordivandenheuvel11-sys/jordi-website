import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Prijzen voor websites en software | Jordi" },
  description: "Website vanaf €500, custom software vanaf €750. Lees wat de vanafprijs dekt en wat we eerst afspreken. Vraag daarna een prijs voor jouw project.",
  alternates: { canonical: "https://jordivdheuvel.me/prijzen/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Prijzen voor websites en software | Jordi",
    description: "Website vanaf €500, custom software vanaf €750. Lees wat de vanafprijs dekt en wat we eerst afspreken. Vraag daarna een prijs voor jouw project.",
    url: "https://jordivdheuvel.me/prijzen/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prijzen voor websites en software | Jordi",
    description: "Website vanaf €500, custom software vanaf €750. Lees wat de vanafprijs dekt en wat we eerst afspreken. Vraag daarna een prijs voor jouw project.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/prijzen/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/prijzen/\",\n      \"name\": \"Prijzen\",\n      \"description\": \"Vanafprijzen voor websites en software.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Prijzen\",\n          \"item\": \"https://jordivdheuvel.me/prijzen/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Prijzen</span></nav>
      <h1>Prijzen</h1>
      
      <p className="lead">Vanafprijzen, geen vast pakket. Het bedrag volgt de omvang van het werk.</p>
      <div className="prose">

        <p>De prijzen op deze site zijn vanafprijzen. Een website begint bij €500. Custom software begint bij €750. Het bedrag dat je uiteindelijk betaalt, hangt af van pagina’s, inhoud, functies en wensen. Dat stemmen we samen af voordat het werk groter wordt dan de startprijs.</p>
        <h2>Website vanaf €500</h2>
        <p>Een website is een complete site die uitlegt wat je doet. In de startprijs zitten een ontwerp op maat, een site die werkt op telefoon en desktop, duidelijke teksten en de livegang. Pagina’s, inhoud en extra wensen stemmen we samen af. Meer daarover staat op <a href="/website-laten-maken/">website laten maken</a>.</p>
        <p>De prijs gaat omhoog als de site meer moet zijn dan een heldere uitleg: extra pagina’s, meer eigen teksten, extra onderdelen, of inhoud die nog gemaakt moet worden. Dat is geen automatische toeslag met een vast tarief per pagina. Het is een gesprek over wat erbij komt.</p>
        <h2>Custom software vanaf €750</h2>
        <p>Custom software is een programma op maat voor jouw werkwijze. Bij de startprijs horen een overzicht of tool op maat, persoonlijk contact, livegang en nazorg na oplevering. Grotere tools stemmen we eerst samen af. De uitleg staat op <a href="/custom-software/">custom software</a>.</p>
        <p>Een programma wordt duurder als er meer schermen, meer gebruikers, meer gegevens of koppelingen bij komen. Ook hier geldt: eerst de omvang, dan de prijs. Je krijgt geen verrassing achteraf voor werk dat niet is besproken.</p>
        <h2>Wat de prijs niet is</h2>
        <p>De vanafprijs is geen abonnement en geen uurtarief dat op deze pagina staat. Ik noem hier ook geen pakketten met verzonnen namen of kortingen. Er staat geen btw-bedrag op de site, omdat dat bij de afspraak hoort en niet als losse belofte op een landingspagina.</p>
        <p>Hosting, een domeinnaam en bestaande accounts kunnen kosten hebben die niet bij mij liggen. Of die al geregeld zijn, vragen we na bij de start. Livegang staat bij beide diensten genoemd. Wat livegang in jouw geval precies inhoudt, spreken we dan af.</p>
        <h2>Hoe je een prijs vraagt</h2>
        <p>Stuur een WhatsApp met wat je wilt laten maken. Bij een website: wat je doet, voor wie de site is, en welke pagina’s je ongeveer nodig hebt. Bij software: wat er nu misgaat en wat het programma moet kunnen. Dan kan ik zeggen of de vanafprijs past, of dat we eerst de omvang moeten afbakenen.</p>
        <p>Een langere uitleg over de kosten van een website staat in <a href="/blog/wat-kost-een-website/">wat een website kost</a>. Het verschil tussen een site en software staat in <a href="/blog/website-of-custom-software/">website of custom software</a>. De stappen van het traject staan op <a href="/werkwijze/">de werkwijze</a>.</p>
        <h2>Na de oplevering</h2>
        <p>Aanpassingen na livegang zijn mogelijk: een nieuwe tekst, een extra pagina, een functie erbij. De prijs van zo’n aanpassing hangt af van het werk. Die spreken we af op het moment dat je erom vraagt. Je blijft bij mij terecht.</p>
        <p>Voorbeelden van ontwerpen staan op <a href="/werk/">de werkpagina</a>. Wie het werk maakt, staat op <a href="/over/">de pagina over mij</a>.</p>

        <h2>Dezelfde vanafprijs in de hele regio</h2>
        <p>Of je nu in Venlo, Venray, Panningen of Gennep zit: een website begint bij €500 en custom software bij €750. Ik reken geen ander startbedrag per gemeente. Wat de prijs verandert, is de omvang van het werk. Het overzicht van de gemeenten staat op <a href="/noord-limburg/">Noord-Limburg</a>.</p>
        <p>Vragen over de prijs stel je via WhatsApp, op 06 12 42 53 90. Zet erbij wat je wilt laten maken en in welke plaats je zit. Dan kan ik zeggen of de vanafprijs past.</p>

      </div>
      <section className="page-cta">
        <h2>App me over je project</h2>
        <p>Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf.</p>
        <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag een website of software laten maken." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20of%20software%20laten%20maken." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
      </section>
    </main>
    </>
  );
}
