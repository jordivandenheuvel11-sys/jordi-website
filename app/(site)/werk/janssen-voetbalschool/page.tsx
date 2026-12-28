import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Janssen Voetbalschool website | Jordi" },
  description: "Bekijk de landingpagina van Janssen Voetbalschool. Lees wat erop staat en open de live site of vraag een eigen ontwerp aan.",
  alternates: { canonical: "https://jordivdheuvel.me/werk/janssen-voetbalschool/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Janssen Voetbalschool website | Jordi",
    description: "Bekijk de landingpagina van Janssen Voetbalschool. Lees wat erop staat en open de live site of vraag een eigen ontwerp aan.",
    url: "https://jordivdheuvel.me/werk/janssen-voetbalschool/",
    images: [{ url: "https://jordivdheuvel.me/assets/work/janssen-landing.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Janssen Voetbalschool website | Jordi",
    description: "Bekijk de landingpagina van Janssen Voetbalschool. Lees wat erop staat en open de live site of vraag een eigen ontwerp aan.",
    images: ["https://jordivdheuvel.me/assets/work/janssen-landing.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/werk/janssen-voetbalschool/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/werk/janssen-voetbalschool/\",\n      \"name\": \"Janssen Voetbalschool\",\n      \"description\": \"Landingpagina van de website Janssen Voetbalschool.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Werk\",\n          \"item\": \"https://jordivdheuvel.me/werk/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 3,\n          \"name\": \"Janssen Voetbalschool\",\n          \"item\": \"https://jordivdheuvel.me/werk/janssen-voetbalschool/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/werk/">Werk</a><span aria-hidden="true">/</span><span>Janssen Voetbalschool</span></nav>
      <h1>Janssen Voetbalschool</h1>
      
      <p className="lead">Een donkere landingpagina rond training, foto’s en de naam Janssen.</p>
      <div className="prose">

        <p>Janssen Voetbalschool is een van de twee ontwerpen op deze site. De landingpagina is het eerste scherm van de live site. Die staat op <a href="https://www.janssenvoetbalschool.nl/" target="_blank" rel="noopener noreferrer">janssenvoetbalschool.nl</a>.</p>
        <div className="shot-pair">
          <img src="/assets/work/janssen-landing.jpg?v=1" alt="Landingpagina van Janssen Voetbalschool op desktop" width="1440" height="900" />
          <img className="shot-mobile" src="/assets/work/janssen-landing-mobile.jpg?v=1" alt="Landingpagina van Janssen Voetbalschool op een telefoon" width="390" height="844" />
        </div>
        <p className="caption">Landingpagina van Janssen Voetbalschool, op desktop en op een telefoon.</p>
        <h2>Wat er op de landingpagina te zien is</h2>
        <p>De pagina is donker. Bovenaan staan het logo, het menu en de knop Proefles aanvragen. De grote kop is Individuele voetbaltraining in Velden. Daaronder staat dat het extra training is naast de club, in kleine groepjes, voor jeugd uit Limburg. Rechts staat een speler, met rood licht op de achtergrond.</p>
        <p>Op een telefoon blijft dezelfde kop staan. Het menu wordt een knop, en de knop voor de proefles staat onder de tekst. Zo ziet een ouder of speler meteen waar de site over gaat en wat de volgende stap is. De site gebruikt veel foto’s van het veld en van spelers. Dat past bij een voetbalschool: bezoekers willen zien hoe de training eruitziet, niet alleen een lijst met tijden.</p>
        <h2>Het ontwerp achter de pagina</h2>
        <img src="/assets/work/janssen-board.png?v=5" alt="Ontwerpbord met pagina’s van de website Janssen Voetbalschool" width="642" height="564" />
        <p className="caption">Ontwerpbord van Janssen Voetbalschool, met de lange pagina en smallere schermen ernaast.</p>
        <p>Het bord laat de rest van de site zien. Onder de donkere kop volgen lichte blokken met foto’s van trainingen, korte teksten en knoppen. Verder naar beneden worden de blokken donkerder, tot een zwarte voet. De rode kleur komt terug in knoppen en in de naam onderaan.</p>
        <h2>Wat dit voorbeeld laat zien</h2>
        <p>Een site voor een school of club heeft een duidelijke kop nodig, herkenbare foto’s en blokken die op een telefoon onder elkaar kunnen staan. De landingpagina laat die eerste indruk zien. De pagina zegt niets over aantallen leden, omzet of zoekposities. Die cijfers staan hier niet, omdat ik ze niet als resultaat van deze pagina presenteer.</p>
        <h2>Als je zelf zo’n site wilt</h2>
        <p>Een vergelijkbare vraag begint bij wat bezoekers moeten vinden: het aanbod, voor wie het is, en hoe ze zich aanmelden of contact opnemen. Dat is het werk van een <a href="/website-laten-maken/">website laten maken</a>. De vanafprijs staat op <a href="/prijzen/">de prijzen</a>. Het andere voorbeeld is <a href="/werk/aetherfield/">case Aetherfield</a>. Allebei de ontwerpen staan op <a href="/werk/">de werkpagina</a>.</p>
        <p>Wil je dat ik meekijk naar jouw site, stuur dan een bericht met wat de site moet uitleggen. De stappen staan op <a href="/werkwijze/">de werkwijze</a>.</p>

        <h2>Wat dit betekent voor een site in Noord-Limburg</h2>
        <p>Een club, een school of een vereniging in Venlo, Venray of een andere gemeente heeft vaak dezelfde vraag als dit voorbeeld: bezoekers moeten snel zien wat er gebeurt, waar het is, en hoe ze contact opnemen. De indeling volgt dat aanbod. Deze landingpagina is geen bewijs van een project in een bepaalde gemeente. Ze is een ontwerpvoorbeeld.</p>
        <p>Wil je zo’n opbouw voor je eigen organisatie, app dan 06 12 42 53 90 en zeg in welke plaats je zit. Het regio-overzicht staat op <a href="/noord-limburg/">Noord-Limburg</a>.</p>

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
