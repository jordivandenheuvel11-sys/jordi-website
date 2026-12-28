import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Aetherfield website ontwerp | Jordi" },
  description: "Bekijk de landingpagina van Aetherfield, met de kop en het dashboard. Lees wat er te zien is en open de live site of vraag een eigen ontwerp.",
  alternates: { canonical: "https://jordivdheuvel.me/werk/aetherfield/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Aetherfield website ontwerp | Jordi",
    description: "Bekijk de landingpagina van Aetherfield, met de kop en het dashboard. Lees wat er te zien is en open de live site of vraag een eigen ontwerp.",
    url: "https://jordivdheuvel.me/werk/aetherfield/",
    images: [{ url: "https://jordivdheuvel.me/assets/work/aether-landing.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aetherfield website ontwerp | Jordi",
    description: "Bekijk de landingpagina van Aetherfield, met de kop en het dashboard. Lees wat er te zien is en open de live site of vraag een eigen ontwerp.",
    images: ["https://jordivdheuvel.me/assets/work/aether-landing.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/werk/aetherfield/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/werk/aetherfield/\",\n      \"name\": \"Aetherfield\",\n      \"description\": \"Landingpagina van de website Aetherfield.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Werk\",\n          \"item\": \"https://jordivdheuvel.me/werk/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 3,\n          \"name\": \"Aetherfield\",\n          \"item\": \"https://jordivdheuvel.me/werk/aetherfield/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/werk/">Werk</a><span aria-hidden="true">/</span><span>Aetherfield</span></nav>
      <h1>Aetherfield</h1>
      
      <p className="lead">Een lichte landingpagina met veel beeld en de naam Aetherfield.</p>
      <div className="prose">

        <p>Aetherfield is het tweede ontwerp op deze site. De landingpagina is het eerste scherm van de live site. Die staat op <a href="https://aetherfield12.netlify.app/" target="_blank" rel="noopener noreferrer">aetherfield12.netlify.app</a>.</p>
        <div className="shot-pair">
          <img src="/assets/work/aether-landing.jpg?v=1" alt="Landingpagina van Aetherfield op desktop" width="1440" height="900" />
          <img className="shot-mobile" src="/assets/work/aether-landing-mobile.jpg?v=1" alt="Landingpagina van Aetherfield op een telefoon" width="390" height="844" />
        </div>
        <p className="caption">Landingpagina van Aetherfield, op desktop en op een telefoon.</p>
        <h2>Wat er op de landingpagina te zien is</h2>
        <p>De pagina is lichtblauw. Bovenaan staat de naam Aetherfield, met het menu ernaast. De grote kop is Sustainability insights, built for business. Daaronder staat een korte zin over impact, uitstoot en voortgang, en twee knoppen: Request a demo en Explore the platform.</p>
        <p>Onder de kop staat een voorbeeld van het dashboard, met een begroeting en een grafiek. Op een telefoon staan de knoppen onder elkaar, en het dashboard blijft in beeld. De cijfers op dat scherm horen bij het voorbeeld. Ik presenteer ze niet als resultaat van een klant.</p>
        <h2>Het ontwerp achter de pagina</h2>
        <img src="/assets/work/aetherfield-board.png?v=5" alt="Ontwerpbord met stijlgids en pagina’s van de website Aetherfield" width="1106" height="592" />
        <p className="caption">Ontwerpbord van Aetherfield, met links de stijlgids en daarnaast de pagina’s.</p>
        <p>Het bord laat de rest van het ontwerp zien. Helemaal links staat een lange strook met kleuren, letters en losse onderdelen. Dat is de stijlgids. Daarnaast staan schermen met een lichte achtergrond, blauwe luchten, groene velden en gele vlakken. Op die gele vlakken staat de naam Aetherfield. De naam blijft op meerdere plekken terugkomen, zodat de site herkenbaar blijft als je doorscrollt.</p>
        <h2>Wat dit voorbeeld laat zien</h2>
        <p>Een site met veel beeld heeft een vaste stijl nodig, anders valt elke pagina uit elkaar. De landingpagina laat die stijl meteen zien: kleur, letter en beeld horen bij elkaar. Ook hier staan geen bezoekersaantallen of andere resultaatcijfers die ik als uitkomst presenteer. De landingpagina is het bewijs van het ontwerp, niet van een campagne.</p>
        <h2>Als je zelf zo’n site wilt</h2>
        <p>Een site met deze rust vraagt om een keuze in beeld, tekst en volgorde. Dat hoort bij een <a href="/website-laten-maken/">website laten maken</a>. De vanafprijs staat op <a href="/prijzen/">de prijzen</a>. Het andere voorbeeld is <a href="/werk/janssen-voetbalschool/">case Janssen Voetbalschool</a>. Beide cases staan op <a href="/werk/">de werkpagina</a>.</p>
        <p>Wil je een site die bij jouw onderwerp past, stuur dan een bericht. In <a href="/werkwijze/">de werkwijze</a> staat hoe dat gesprek loopt.</p>

        <h2>Wat dit betekent voor een site in Noord-Limburg</h2>
        <p>Een site met veel beeld vraagt om een vaste stijl, of het bedrijf nu in Venlo zit of in een kleinere kern. Deze landingpagina laat zo’n stijl zien. Ze is geen lokaal klantverhaal uit Noord-Limburg. Jouw site krijgt beeld en tekst die bij jouw aanbod horen.</p>
        <p>Wil je een site in deze orde van rust, app dan 06 12 42 53 90. Zeg wat je doet en in welke plaats je zit. De gemeenten staan op <a href="/noord-limburg/">Noord-Limburg</a>.</p>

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
