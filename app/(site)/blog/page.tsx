import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Blog over websites en software | Jordi" },
  description: "Lees wat een website kost, wanneer software beter past, en wat je appt bij de start. Kies een artikel en stel daarna je eigen vraag.",
  alternates: { canonical: "https://jordivdheuvel.me/blog/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Blog over websites en software | Jordi",
    description: "Lees wat een website kost, wanneer software beter past, en wat je appt bij de start. Kies een artikel en stel daarna je eigen vraag.",
    url: "https://jordivdheuvel.me/blog/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog over websites en software | Jordi",
    description: "Lees wat een website kost, wanneer software beter past, en wat je appt bij de start. Kies een artikel en stel daarna je eigen vraag.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/blog/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/blog/\",\n      \"name\": \"Blog\",\n      \"description\": \"Artikelen over websites en software.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Blog\",\n          \"item\": \"https://jordivdheuvel.me/blog/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Blog</span></nav>
      <h1>Blog</h1>
      
      <p className="lead">Langere uitleg over prijs, keuze en het eerste bericht.</p>
      <div className="prose">

        <p>Op de blog staan langere uitleggen over vragen die bij een eerste project vaak terugkomen. De artikelen blijven bij de diensten op deze site: websites vanaf €500, custom software vanaf €750, en contact via WhatsApp. Er staan geen verzonnen klantverhalen in.</p>
        <ul className="post-list">
          <li><a href="/blog/wat-kost-een-website/"><h2>Wat kost een website laten maken?</h2><p>Wat de vanafprijs van €500 wel en niet zegt, en wat de prijs later verandert.</p></a></li>
          <li><a href="/blog/website-of-custom-software/"><h2>Website of custom software?</h2><p>Wanneer een site genoeg is, en wanneer het werk een eigen tool nodig heeft.</p></a></li>
          <li><a href="/blog/website-via-whatsapp/"><h2>Een website laten maken via WhatsApp</h2><p>Wat je in het eerste bericht zet, en hoe het gesprek daarna verdergaat.</p></a></li>
        </ul>
        <p>Korte antwoorden staan bij de <a href="/vragen/">veelgestelde vragen</a>. De diensten zelf staan op <a href="/website-laten-maken/">website laten maken</a> en <a href="/custom-software/">custom software</a>.</p>

        <p>De artikelen zijn geschreven voor ondernemers die een website of software laten maken, ook als ze zoeken vanuit Venlo of een andere plaats in Noord-Limburg. De gemeenten staan op <a href="/noord-limburg/">Noord-Limburg</a>. Een vraag over jouw eigen situatie stel je via WhatsApp op 06 12 42 53 90.</p>
        <p>Lees <a href="/blog/wat-kost-een-website/">wat een website kost</a> als je wilt weten wat de vanafprijs van een website betekent. Lees <a href="/blog/website-of-custom-software/">website of custom software</a> als je twijfelt tussen een site en een tool. Lees <a href="/blog/website-via-whatsapp/">een website laten maken via WhatsApp</a> als je wilt weten wat je in het eerste bericht zet. De korte antwoorden staan bij de <a href="/vragen/">veelgestelde vragen</a>.</p>
        <p>De artikelen zijn geen vervanging van een gesprek. Ze leggen uit hoe de vanafprijs werkt, hoe je kiest tussen een site en een tool, en hoe het eerste bericht eruit kan zien. Jouw project blijft een eigen afspraak. Als een artikel een vraag openlaat, app dan 06 12 42 53 90. Ik lees het bericht en reageer zelf.</p>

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
