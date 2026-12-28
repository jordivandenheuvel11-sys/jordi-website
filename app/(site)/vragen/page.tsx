import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Vragen over websites en software | Jordi" },
  description: "Antwoorden over prijzen, werkwijze, WhatsApp en Noord-Limburg. Lees de vragen en app 06 12 42 53 90 als jouw vraag er niet tussen staat.",
  alternates: { canonical: "https://jordivdheuvel.me/vragen/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Vragen over websites en software | Jordi",
    description: "Antwoorden over prijzen, werkwijze, WhatsApp en Noord-Limburg. Lees de vragen en app 06 12 42 53 90 als jouw vraag er niet tussen staat.",
    url: "https://jordivdheuvel.me/vragen/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vragen over websites en software | Jordi",
    description: "Antwoorden over prijzen, werkwijze, WhatsApp en Noord-Limburg. Lees de vragen en app 06 12 42 53 90 als jouw vraag er niet tussen staat.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/vragen/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/vragen/\",\n      \"name\": \"Veelgestelde vragen\",\n      \"description\": \"Vragen over websites en software.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Vragen\",\n          \"item\": \"https://jordivdheuvel.me/vragen/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Vragen</span></nav>
      <h1>Veelgestelde vragen</h1>
      
      <p className="lead">Prijzen, werkwijze, contact en het werkgebied.</p>
      <div className="prose">

        <p>Hier staan de vragen die bij een eerste gesprek vaak terugkomen. De antwoorden blijven bij wat deze site belooft: websites vanaf €500, custom software vanaf €750, persoonlijk contact via WhatsApp, en werk dat ik zelf maak.</p>
        <h2>Hoe neem ik contact op?</h2>
        <p>Via WhatsApp, op 06 12 42 53 90. Voor een nieuw project, een vraag of een aanpassing stuur je een bericht. Ik reageer persoonlijk. Er is geen formulier. De knoppen openen WhatsApp met een bericht dat je nog kunt aanpassen. Meer over het eerste bericht staat op <a href="/contact/">de contactpagina</a> en in <a href="/blog/website-via-whatsapp/">een website laten maken via WhatsApp</a>.</p>
        <h2>Wat heb je van mij nodig om te starten?</h2>
        <p>Een korte uitleg van wat je doet, voor wie het is, en wat de site of tool moet kunnen. Beeld en teksten kunnen we daarna samen aanvullen. Bij software helpt het als je beschrijft wat er nu misgaat. Je hoeft geen technische specificatie te schrijven.</p>
        <h2>Wat kost een website?</h2>
        <p>Een website begint bij €500. Wat het precies wordt, hangt af van de pagina’s, inhoud en wensen. Dat stemmen we samen af. In de start hoort een ontwerp op maat, een site die werkt op telefoon en desktop, duidelijke teksten en livegang. De langere uitleg staat op <a href="/prijzen/">de prijzen</a> en in <a href="/blog/wat-kost-een-website/">wat een website kost</a>.</p>
        <h2>Wat kost custom software?</h2>
        <p>Een custom softwareprogramma begint bij €750. Grotere of complexere tools bespreken we eerst, daarna krijg je een heldere prijs. De startprijs is een ondergrens. Een tool met meer schermen, meer gebruikers of koppelingen is een ander gesprek. Zie <a href="/custom-software/">custom software</a>.</p>
        <h2>Is de vanafprijs inclusief domein en hosting?</h2>
        <p>Op de site staat dat livegang inbegrepen is. Er staat niet dat een domeinnaam of hosting altijd bij de vanafprijs zit. Of die al geregeld zijn, en wat livegang in jouw geval inhoudt, bespreken we bij de start. Zo blijft de prijsafspraak gekoppeld aan wat we echt hebben gezegd.</p>
        <h2>Wat is het verschil tussen een website en custom software?</h2>
        <p>Een website legt uit wat je doet en hoe iemand contact opneemt. Software ondersteunt een werkwijze: bijhouden, ordenen, invoeren of terugzoeken. Soms heb je allebei nodig. Het verschil staat in <a href="/blog/website-of-custom-software/">website of custom software</a>, en de twee diensten staan op <a href="/website-laten-maken/">website laten maken</a> en <a href="/custom-software/">custom software</a>.</p>
        <h2>Kan ik later nog dingen laten aanpassen?</h2>
        <p>Ja. Nieuwe tekst, een extra pagina of een functie erbij. Je blijft bij mij terecht. De prijs van een latere aanpassing hangt af van het werk en spreken we af wanneer je erom vraagt.</p>
        <h2>Wie maakt het werk?</h2>
        <p>Ik. Je praat met degene die ontwerpt en bouwt. Ik studeer Entrepreneurship &amp; Business Innovation. Meer daarover staat op <a href="/over/">de pagina over mij</a>.</p>
        <h2>Hoe lang duurt een project?</h2>
        <p>Op deze site staat geen vaste levertijd. De duur hangt af van de omvang, van hoe snel teksten en beeld er zijn, en van hoeveel er onderweg nog verandert. Een termijn spreken we af als de vraag duidelijk is, niet als algemene belofte vooraf.</p>
        <h2>Maak je ook webshops of apps?</h2>
        <p>De site noemt twee diensten: websites en custom software. Een webshop of een app is geen apart pakket met een eigen vanafprijs. Als jouw vraag daaronder valt, bespreken we eerst of het past bij een website of bij software, en wat de omvang is. Past het niet, dan zeg ik dat.</p>
        <h2>Werk je met een vast aantal revisies?</h2>
        <p>Er staat geen vast aantal revisierondes op de site. Tijdens het maken kun je zeggen wat nog niet klopt. Grote nieuwe wensen, die buiten de eerste afspraak vallen, bespreken we apart. Zo blijft duidelijk wat bij het project hoort.</p>
        <h2>Kan ik een voorbeeld zien?</h2>
        <p>Ja. Op <a href="/werk/">de werkpagina</a> staan de ontwerpen van Janssen Voetbalschool en Aetherfield, met links naar de live sites. Die voorbeelden laten de vorm zien. Jouw site of tool wordt afgestemd op jouw vraag.</p>
        <h2>Wat gebeurt er met mijn bericht?</h2>
        <p>Een bericht gebruik ik om je vraag of project te behandelen. Ik verkoop geen gegevens. De site gebruikt geen advertentieprofielen. De lettertypen worden vanaf deze site geladen. De korte privacytekst staat op <a href="/privacy.html">de privacypagina</a>.</p>

        <h2>Werk je alleen in Venlo?</h2>
        <p>Nee. Ik zit in Venlo, en ik maak websites en software voor ondernemers in heel Noord-Limburg. De gemeenten staan op <a href="/noord-limburg/">Noord-Limburg</a>. De pagina voor Venlo staat op <a href="/website-maken-venlo/">website maken in Venlo</a>.</p>
        <h2>Wat is je WhatsApp-nummer?</h2>
        <p>06 12 42 53 90. De knoppen op de site openen dat nummer. Rechtsonder staat een vaste WhatsApp-knop.</p>
        <h2>Waar staat je LinkedIn?</h2>
        <p>In de footer van elke pagina, en op <a href="/contact/">de contactpagina</a>. Het profiel is <a href="https://www.linkedin.com/in/jordi-van-den-heuvel-958680257" target="_blank" rel="noopener noreferrer">Jordi van den Heuvel op LinkedIn</a>.</p>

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
