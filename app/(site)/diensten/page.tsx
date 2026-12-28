import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Diensten: websites en software | Jordi" },
  description: "Twee diensten: websites vanaf €500 en custom software vanaf €750. Lees welke past bij jouw vraag en app Jordi als je wilt beginnen.",
  alternates: { canonical: "https://jordivdheuvel.me/diensten/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Diensten: websites en software | Jordi",
    description: "Twee diensten: websites vanaf €500 en custom software vanaf €750. Lees welke past bij jouw vraag en app Jordi als je wilt beginnen.",
    url: "https://jordivdheuvel.me/diensten/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diensten: websites en software | Jordi",
    description: "Twee diensten: websites vanaf €500 en custom software vanaf €750. Lees welke past bij jouw vraag en app Jordi als je wilt beginnen.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/diensten/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/diensten/\",\n      \"name\": \"Diensten\",\n      \"description\": \"Websites en custom software.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Diensten\",\n          \"item\": \"https://jordivdheuvel.me/diensten/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Diensten</span></nav>
      <h1>Websites en software</h1>
      
      <p className="lead">Twee diensten, allebei zelf gemaakt. Kies wat bij de vraag past.</p>
      <div className="prose">

        <p>Ik maak twee dingen: websites en custom software. Allebei ontwerp en bouw ik zelf. Het contact loopt via WhatsApp. Een website begint bij €500. Custom software begint bij €750.</p>
        <h2>Website laten maken</h2>
        <p>Een website is voor als mensen moeten begrijpen wat je doet en hoe ze je bereiken. Het ontwerp is op maat. De site werkt op telefoon en desktop. De teksten zijn duidelijk. Livegang hoort erbij. De volledige uitleg staat op <a href="/website-laten-maken/">website laten maken</a>.</p>
        <h2>Custom software</h2>
        <p>Custom software is voor als het werk een eigen overzicht of tool nodig heeft. Bij de startprijs horen een programma op maat, persoonlijk contact, livegang en nazorg. Grotere tools spreken we eerst af. De volledige uitleg staat op <a href="/custom-software/">custom software</a>.</p>
        <h2>Hoe je kiest</h2>
        <p>Moet iemand vooral kunnen lezen en contact opnemen, begin dan bij een website. Moet iemand gegevens bijhouden of een vaste reeks stappen doen, begin dan bij software. Weet je het niet, lees <a href="/blog/website-of-custom-software/">website of custom software</a> of stuur een bericht met wat er nu misgaat.</p>
        <p>De vanafprijzen staan op <a href="/prijzen/">de prijzen</a>. De stappen van een project staan op <a href="/werkwijze/">de werkwijze</a>. Voorbeelden van websites staan op <a href="/werk/">de werkpagina</a>.</p>

        <h2>Voor ondernemers in Noord-Limburg</h2>
        <p>Beide diensten zijn bedoeld voor ondernemers in Noord-Limburg. Ik zit in Venlo. Een website begint bij €500, custom software bij €750, in elke gemeente van de regio. Het overzicht staat op <a href="/noord-limburg/">Noord-Limburg</a>. De pagina voor wie zoekt op website maken in Venlo staat op <a href="/website-maken-venlo/">website maken in Venlo</a>.</p>
        <p>Contact gaat via WhatsApp op 06 12 42 53 90. Rechtsonder op het scherm staat een vaste knop. LinkedIn staat in de footer. Kies <a href="/website-laten-maken/">website laten maken</a> als mensen vooral moeten lezen wat je doet. Kies <a href="/custom-software/">custom software</a> als het werk een eigen tool nodig heeft.</p>
        <p>Twijfel je tussen de twee, beschrijf dan wat er nu misgaat. “Mensen vinden niet wat ik doe” wijst naar een website. “Ik raak mijn overzicht kwijt” wijst naar software. Je hoeft de juiste naam niet te kennen voordat je appt. De uitleg van het verschil staat in <a href="/blog/website-of-custom-software/">website of custom software</a>.</p>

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
