import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Over mij: websites en software | Jordi" },
  description: "Jordi van den Heuvel uit Venlo maakt websites en software voor Noord-Limburg. Lees wie het werk doet en app als je een project wilt bespreken.",
  alternates: { canonical: "https://jordivdheuvel.me/over/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Over mij: websites en software | Jordi",
    description: "Jordi van den Heuvel uit Venlo maakt websites en software voor Noord-Limburg. Lees wie het werk doet en app als je een project wilt bespreken.",
    url: "https://jordivdheuvel.me/over/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Over mij: websites en software | Jordi",
    description: "Jordi van den Heuvel uit Venlo maakt websites en software voor Noord-Limburg. Lees wie het werk doet en app als je een project wilt bespreken.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"ProfilePage\",\n      \"@id\": \"https://jordivdheuvel.me/over/#profile\",\n      \"url\": \"https://jordivdheuvel.me/over/\",\n      \"name\": \"Over Jordi van den Heuvel\",\n      \"mainEntity\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Over\",\n          \"item\": \"https://jordivdheuvel.me/over/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Over</span></nav>
      <h1>Over Jordi van den Heuvel</h1>
      
      <p className="lead">Ik ontwerp en bouw het zelf. Je praat met degene die het werk maakt.</p>
      <div className="prose">

        <p>Ik ben Jordi van den Heuvel, uit Venlo. Ik ontwerp en bouw websites en custom software voor ondernemers in Noord-Limburg. Je praat met degene die het werk maakt. Ik studeer Entrepreneurship &amp; Business Innovation aan Tilburg University.</p>
        <h2>Wat ik maak</h2>
        <p>Een website maak ik als je wilt uitleggen wat je doet en hoe mensen je bereiken. Die sites beginnen bij €500. Custom software maak ik als het werk een eigen overzicht of tool nodig heeft. Die programma’s beginnen bij €750. De uitleg per dienst staat op <a href="/website-laten-maken/">website laten maken</a> en <a href="/custom-software/">custom software</a>.</p>
        <p>Het contact loopt via WhatsApp. Ik reageer zelf, van het eerste bericht tot de livegang. Na oplevering blijf ik bereikbaar voor aanpassingen.</p>
        <h2>Hoe ik werk</h2>
        <p>Ik houd de afspraak klein en duidelijk. Eerst moet helder zijn wat er gebouwd wordt. Daarna ontwerp en bouw ik het. Feiten die ik niet van je heb gekregen, zet ik niet op je site. Op mijn eigen site staan daarom geen verzonnen reviews en geen kantooradres. Je bereikt me via WhatsApp op 06 12 42 53 90. Mijn LinkedIn staat in de footer. Ik woon en werk vanuit Venlo, en de doelgroep is Noord-Limburg.</p>
        <p>De stappen van een project staan op <a href="/werkwijze/">de werkwijze</a>. De prijzen staan op <a href="/prijzen/">de prijzen</a>.</p>
        <h2>Werk dat op deze site staat</h2>
        <p>Op de werkpagina staan twee ontwerpen. De <a href="/werk/janssen-voetbalschool/">case Janssen Voetbalschool</a> is een site voor een voetbalschool, met trainingen, foto’s en een donkere vormgeving. De <a href="/werk/aetherfield/">case Aetherfield</a> is een lichtere site met veel beeld en een indeling per onderwerp. Bij beide cases staat een link naar de live site.</p>
        <h2>Waarom deze site zo is opgebouwd</h2>
        <p>De homepage geeft het overzicht. De dienstenpagina’s leggen uit wat je krijgt. De prijzenpagina zegt wat de vanafprijzen zijn en wat ze niet zijn. De blog legt vragen uit die te lang zijn voor een korte FAQ, zoals <a href="/blog/wat-kost-een-website/">wat een website kost</a> en <a href="/blog/website-of-custom-software/">website of custom software</a>.</p>
        <p>Wil je iets laten maken, of eerst weten of je vraag een website of software is, stuur dan een bericht via <a href="/contact/">de contactpagina</a>. Ik lees het zelf.</p>

        <h2>Venlo en Noord-Limburg</h2>
        <p>Ik woon en werk vanuit Venlo. De doelgroep van dit werk is Noord-Limburg: van Mook en Middelaar tot Beesel, en van Venray tot de Maasdorpen. De gemeenten staan op <a href="/noord-limburg/">Noord-Limburg</a>. Ik publiceer geen kantooradres. Contact gaat via WhatsApp op 06 12 42 53 90.</p>
        <p>Mijn LinkedIn is <a href="https://www.linkedin.com/in/jordi-van-den-heuvel-958680257" target="_blank" rel="noopener noreferrer">linkedin.com/in/jordi-van-den-heuvel-958680257</a>. Daar staat dat ik Entrepreneurship and Business Innovation studeer aan Tilburg University. Op deze site gaat het om het maken van websites en software, niet om andere banen.</p>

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
