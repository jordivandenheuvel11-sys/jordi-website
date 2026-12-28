import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Contact via WhatsApp voor een project | Jordi" },
  description: "App 06 12 42 53 90 voor een website of software. Lees wat je in het eerste bericht zet en stuur daarna je vraag via WhatsApp.",
  alternates: { canonical: "https://jordivdheuvel.me/contact/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Contact via WhatsApp voor een project | Jordi",
    description: "App 06 12 42 53 90 voor een website of software. Lees wat je in het eerste bericht zet en stuur daarna je vraag via WhatsApp.",
    url: "https://jordivdheuvel.me/contact/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact via WhatsApp voor een project | Jordi",
    description: "App 06 12 42 53 90 voor een website of software. Lees wat je in het eerste bericht zet en stuur daarna je vraag via WhatsApp.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"ContactPage\",\n      \"@id\": \"https://jordivdheuvel.me/contact/#contact\",\n      \"url\": \"https://jordivdheuvel.me/contact/\",\n      \"name\": \"Contact\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Contact\",\n          \"item\": \"https://jordivdheuvel.me/contact/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Contact</span></nav>
      <h1>Contact</h1>
      
      <p className="lead">WhatsApp is het kanaal. Het nummer is 06 12 42 53 90.</p>
      <div className="prose">

        <p>Contact loopt via WhatsApp. Voor een nieuw project, een vraag over een prijs, of een aanpassing na livegang stuur je een bericht. Ik reageer persoonlijk. Het nummer is 06 12 42 53 90. Er is geen contactformulier en geen kantooradres op deze site. LinkedIn staat in de footer.</p>
        <h2>Wat je in het eerste bericht kunt zetten</h2>
        <ul>
          <li>Of het om een website, software, of allebei gaat</li>
          <li>Wat je doet, in één of twee zinnen</li>
          <li>Voor wie de site of tool bedoeld is</li>
          <li>Wat iemand moet kunnen doen of vinden</li>
          <li>Of je al teksten, beeld, een domein of een bestaande site hebt</li>
        </ul>
        <p>Heb je dat nog niet compleet, stuur dan wat je wel weet. Ik vraag de rest na. Een langere uitleg staat in <a href="/blog/website-via-whatsapp/">een website laten maken via WhatsApp</a>.</p>
        <h2>Waar je antwoord op krijgt</h2>
        <p>Ik zeg of de vraag bij een website vanaf €500 past, bij software vanaf €750, of dat we de omvang eerst moeten afbakenen. Ik beloof geen prijs voor een project waarvan de omvang nog niet duidelijk is. De vanafprijzen staan op <a href="/prijzen/">de prijzen</a>.</p>
        <h2>Andere pagina’s die helpen</h2>
        <p>Lees <a href="/website-laten-maken/">website laten maken</a> als je vooral een site wilt. Lees <a href="/custom-software/">custom software</a> als het om een tool gaat. De stappen staan op <a href="/werkwijze/">de werkwijze</a>. Korte antwoorden staan bij de <a href="/vragen/">veelgestelde vragen</a>. Wie het werk maakt, staat op <a href="/over/">de pagina over mij</a>.</p>
        <p>Privacy: berichten gebruik ik om je vraag of project te behandelen. Wat de site zelf doet met gegevens, staat op <a href="/privacy.html">de privacypagina</a>.</p>

        <h2>Nummer en LinkedIn</h2>
        <p>WhatsApp: <a data-whatsapp href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20of%20software%20laten%20maken." target="_blank" rel="noopener noreferrer">06 12 42 53 90</a>. Je kunt ook de knop rechtsonder gebruiken. LinkedIn: <a href="https://www.linkedin.com/in/jordi-van-den-heuvel-958680257" target="_blank" rel="noopener noreferrer">Jordi van den Heuvel</a>.</p>
        <p>Ik werk vanuit Venlo, voor ondernemers in Noord-Limburg. Noem je plaats in het bericht als die op de site moet komen. Het overzicht staat op <a href="/noord-limburg/">Noord-Limburg</a>.</p>

      </div>
      <section className="page-cta">
        <h2>Stuur het eerste bericht</h2>
        <p>Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf.</p>
        <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag een website of software laten maken." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20of%20software%20laten%20maken." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
      </section>
    </main>
    </>
  );
}
