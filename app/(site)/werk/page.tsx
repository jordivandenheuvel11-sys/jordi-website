import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Werk en ontwerpen van websites | Jordi" },
  description: "Bekijk de landingpagina’s van Janssen Voetbalschool en Aetherfield. Lees wat erop staat en open daarna de live site of de case.",
  alternates: { canonical: "https://jordivdheuvel.me/werk/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Werk en ontwerpen van websites | Jordi",
    description: "Bekijk de landingpagina’s van Janssen Voetbalschool en Aetherfield. Lees wat erop staat en open daarna de live site of de case.",
    url: "https://jordivdheuvel.me/werk/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werk en ontwerpen van websites | Jordi",
    description: "Bekijk de landingpagina’s van Janssen Voetbalschool en Aetherfield. Lees wat erop staat en open daarna de live site of de case.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/werk/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/werk/\",\n      \"name\": \"Werk\",\n      \"description\": \"Landingpagina’s van websites.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Werk\",\n          \"item\": \"https://jordivdheuvel.me/werk/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page page-wide">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Werk</span></nav>
      <h1>Werk</h1>
      
      <p className="lead">Twee sites, met de landingpagina en een link naar de live site.</p>
      <div className="prose">

        <p>Op deze pagina staan twee websites die live staan. Bij elke case zie je de landingpagina: het eerste scherm dat een bezoeker krijgt, op desktop en op een telefoon. Het zijn geen stockfoto’s van een andere maker. Daarna kun je de case openen of de live site.</p>
        <h2>Janssen Voetbalschool</h2>
        <div className="shot-pair">
          <img src="/assets/work/janssen-landing.jpg?v=1" alt="Landingpagina van Janssen Voetbalschool op desktop" width="1440" height="900" />
          <img className="shot-mobile" src="/assets/work/janssen-landing-mobile.jpg?v=1" alt="Landingpagina van Janssen Voetbalschool op een telefoon" width="390" height="844" />
        </div>
        <p className="caption">Landingpagina van Janssen Voetbalschool, op desktop en op een telefoon.</p>
        <p>De landingpagina is donker. Bovenaan staan het menu en de knop Proefles aanvragen. De kop luidt Individuele voetbaltraining in Velden. Rechts staat een speler, met rood licht. Op de telefoon blijft dezelfde kop staan, met de knop voor de proefles onder de tekst. De case staat op <a href="/werk/janssen-voetbalschool/">case Janssen Voetbalschool</a>. De live site staat op janssenvoetbalschool.nl.</p>
        <h2>Aetherfield</h2>
        <div className="shot-pair">
          <img src="/assets/work/aether-landing.jpg?v=1" alt="Landingpagina van Aetherfield op desktop" width="1440" height="900" />
          <img className="shot-mobile" src="/assets/work/aether-landing-mobile.jpg?v=1" alt="Landingpagina van Aetherfield op een telefoon" width="390" height="844" />
        </div>
        <p className="caption">Landingpagina van Aetherfield, op desktop en op een telefoon.</p>
        <p>De landingpagina is lichtblauw. Bovenaan staat de naam Aetherfield, met het menu ernaast. De kop luidt Sustainability insights, built for business. Daaronder staan twee knoppen en een voorbeeld van het dashboard. Op de telefoon staan de knoppen onder elkaar. De case staat op <a href="/werk/aetherfield/">case Aetherfield</a>. De live site staat op aetherfield12.netlify.app.</p>
        <h2>Wat deze voorbeelden wel en niet zeggen</h2>
        <p>De landingpagina’s laten zien hoe een bezoeker de site binnenkomt: kop, beeld, menu en de eerste knop. Ze zijn geen resultaatcijfers en geen reviews. De cijfers op het dashboard van Aetherfield horen bij dat voorbeeld, niet bij een resultaat dat ik voor een klant claim. Jouw project krijgt een eigen indeling, afgestemd op wat jij moet uitleggen of laten doen.</p>
        <p>Wil je een website in deze orde van aandacht, lees dan <a href="/website-laten-maken/">website laten maken</a>. Gaat het om een tool in plaats van een site, lees dan <a href="/custom-software/">custom software</a>. De prijzen staan op <a href="/prijzen/">de prijzen</a>.</p>

        <h2>Voorbeelden, geen lokale klantcases</h2>
        <p>De twee ontwerpen op deze pagina zijn geen projecten die ik aan een gemeente in Noord-Limburg koppel. Ze laten zien hoe een website is opgebouwd. Wil je een site voor een bedrijf in Venlo of een andere gemeente, dan krijgt die site een eigen indeling. Het regio-overzicht staat op <a href="/noord-limburg/">Noord-Limburg</a>. De dienst staat op <a href="/website-laten-maken/">website laten maken</a>.</p>
        <p>Vragen over een vergelijkbaar project stel je via WhatsApp op 06 12 42 53 90. Stuur gerust een link naar een site die je goed vindt, en zeg wat jouw site moet uitleggen.</p>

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
