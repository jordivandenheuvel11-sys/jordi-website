import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Werkwijze van app tot livegang | Jordi" },
  description: "Van het eerste WhatsApp-bericht tot livegang: zo loopt een project. Lees de stappen en stuur een bericht als je wilt beginnen.",
  alternates: { canonical: "https://jordivdheuvel.me/werkwijze/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Werkwijze van app tot livegang | Jordi",
    description: "Van het eerste WhatsApp-bericht tot livegang: zo loopt een project. Lees de stappen en stuur een bericht als je wilt beginnen.",
    url: "https://jordivdheuvel.me/werkwijze/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werkwijze van app tot livegang | Jordi",
    description: "Van het eerste WhatsApp-bericht tot livegang: zo loopt een project. Lees de stappen en stuur een bericht als je wilt beginnen.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/werkwijze/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/werkwijze/\",\n      \"name\": \"Werkwijze\",\n      \"description\": \"Hoe een project loopt.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Werkwijze\",\n          \"item\": \"https://jordivdheuvel.me/werkwijze/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Werkwijze</span></nav>
      <h1>Werkwijze</h1>
      
      <p className="lead">Persoonlijk contact, van het eerste bericht tot de aanpassing na livegang.</p>
      <div className="prose">

        <p>Een project begint met een bericht en eindigt pas als het online staat en je weet waar je terechtkunt voor een aanpassing. Ik doe het ontwerp en de bouw zelf. Er zit geen accountmanager tussen jou en het werk.</p>
        <h2>1. Je stuurt een bericht</h2>
        <p>Het contact loopt via WhatsApp. Schrijf kort wat je zoekt: een website, software, of allebei. Zeg wat je doet en wat de site of tool moet kunnen. Een perfecte briefing is niet nodig. Een paar zinnen zijn genoeg om te beginnen.</p>
        <p>Ik lees het bericht en reageer zelf. Als iets ontbreekt, vraag ik dat na. Wat je handig kunt meesturen, staat in <a href="/blog/website-via-whatsapp/">een website laten maken via WhatsApp</a>.</p>
        <h2>2. We bakenen de vraag af</h2>
        <p>Daarna maken we duidelijk wat de eerste versie moet doen. Bij een website gaat het over pagina’s, inhoud en wat een bezoeker moet begrijpen. Bij software gaat het over wie het gebruikt en welke stappen het programma moet ondersteunen. De vanafprijzen staan op <a href="/prijzen/">de prijzen</a>. Als de wens groter is, zeggen we dat hier, niet pas aan het eind.</p>
        <h2>3. Ontwerp en bouw</h2>
        <p>Ik ontwerp en bouw het werk. Je kunt meekijken en zeggen wat nog niet klopt. Bij een website gaat het om indeling, teksten en of het op een telefoon leesbaar blijft. Bij software gaat het om of de stappen kloppen met hoe jij werkt.</p>
        <p>Beeld en teksten kunnen tijdens dit deel nog worden aangevuld. Als jij teksten aanlevert, gebruik ik die. Als teksten nog ontbreken, stemmen we af wat er moet komen te staan. Ik verzin geen feiten over jouw bedrijf.</p>
        <h2>4. Nalopen en livegang</h2>
        <p>Voordat iets live gaat, lopen we het na. Werkt de site op een telefoon en op een computer. Kloppen de teksten. Doet de tool wat is afgesproken. Daarna volgt de livegang. Livegang staat bij zowel de website als de software genoemd.</p>
        <h2>5. Bereikbaar blijven</h2>
        <p>Na livegang blijf ik bereikbaar. Een nieuwe tekst, een extra pagina of een functie erbij kan later. Je stuurt weer een bericht. We spreken af wat de aanpassing inhoudt, en daarna pas ik het aan.</p>
        <h2>Wat deze werkwijze niet is</h2>
        <p>Er is geen vast aantal gesprekken, geen beloofde doorlooptijd en geen portaal waarin je tickets aanmaakt. Het contact is persoonlijk. Dat past bij projecten waarin je de maker zelf wilt spreken. Het past minder als je een groot team en een formeel inkooptraject zoekt.</p>
        <p>De diensten zelf staan op <a href="/website-laten-maken/">website laten maken</a> en <a href="/custom-software/">custom software</a>. Voorbeelden staan op <a href="/werk/">de werkpagina</a>. Vragen die vaker terugkomen, staan op <a href="/vragen/">veelgestelde vragen</a>.</p>

        <h2>Contact vanuit Noord-Limburg</h2>
        <p>Of je nu in Venlo, Blerick, Venray of een kleinere kern zit, het traject begint met een WhatsApp naar 06 12 42 53 90. Ik reageer zelf. Een bezoekadres staat niet op de site. Als een project daarom vraagt, spreken we een moment af. De start blijft een bericht.</p>
        <p>Noem in dat bericht de plaats, als die op de site moet komen. Een verkeerde kern of een werkgebied dat te groot is, corrigeren we voordat de site live gaat. Het regio-overzicht staat op <a href="/noord-limburg/">Noord-Limburg</a>.</p>
        <p>Tijdens het maken kun je laten weten wat nog niet klopt. Na livegang blijft hetzelfde nummer bereikbaar voor een aanpassing. LinkedIn staat in de footer, voor wie het profiel wil bekijken. Voor het werk zelf is WhatsApp het kanaal.</p>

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
