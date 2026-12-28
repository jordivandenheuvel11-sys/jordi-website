import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Custom software laten maken | Jordi" },
  description: "Laat een programma op maat maken voor jouw werkwijze, vanaf €750. Grotere tools spreken we eerst af. Stuur een WhatsApp met wat er nu misgaat.",
  alternates: { canonical: "https://jordivdheuvel.me/custom-software/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Custom software laten maken | Jordi",
    description: "Laat een programma op maat maken voor jouw werkwijze, vanaf €750. Grotere tools spreken we eerst af. Stuur een WhatsApp met wat er nu misgaat.",
    url: "https://jordivdheuvel.me/custom-software/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom software laten maken | Jordi",
    description: "Laat een programma op maat maken voor jouw werkwijze, vanaf €750. Grotere tools spreken we eerst af. Stuur een WhatsApp met wat er nu misgaat.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/custom-software/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/custom-software/\",\n      \"name\": \"Custom software laten maken\",\n      \"description\": \"Custom software vanaf €750.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"Service\",\n      \"name\": \"Custom software\",\n      \"provider\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"areaServed\": {\n        \"@type\": \"AdministrativeArea\",\n        \"name\": \"Noord-Limburg\"\n      },\n      \"url\": \"https://jordivdheuvel.me/custom-software/\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"priceCurrency\": \"EUR\",\n        \"price\": \"750\",\n        \"priceSpecification\": {\n          \"@type\": \"PriceSpecification\",\n          \"minPrice\": \"750\",\n          \"priceCurrency\": \"EUR\"\n        }\n      }\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Custom software\",\n          \"item\": \"https://jordivdheuvel.me/custom-software/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Custom software</span></nav>
      <h1>Custom software laten maken</h1>
      
      <p className="lead">Een programma op maat, als een gewone website niet genoeg is. Vanaf €750.</p>
      <div className="prose">

        <p>Custom software laten maken is zinvol als een gewone website niet genoeg is. Een website legt uit. Software doet iets: bijhouden, ordenen, invoeren, terugzoeken of een vaste werkwijze ondersteunen. Ik bouw dat programma zelf. Je praat met degene die het maakt.</p>
        <p>De vanafprijs is €750. Grotere of complexere tools bespreken we eerst. Daarna krijg je een heldere prijs. De startprijs is dus een ondergrens, geen vaste prijs voor elk programma.</p>
        <h2>Wanneer software beter past dan een website</h2>
        <p>Kies software als het werk vastloopt op lijstjes, losse bestanden of steeds dezelfde handmatige stappen. Voorbeelden zijn een overzicht van aanmeldingen, een eenvoudige planning, een formulier waarvan de uitkomst bewaard moet worden, of een tool die alleen voor jouw manier van werken bedoeld is.</p>
        <p>Kies een website als mensen vooral moeten lezen wat je doet en contact moeten kunnen opnemen. Dat staat op <a href="/website-laten-maken/">website laten maken</a>. Twijfel je tussen de twee, lees dan <a href="/blog/website-of-custom-software/">website of custom software</a>. Soms is de uitkomst allebei: een site voor bezoekers, en een apart stuk software voor het werk erachter. Dat spreken we af voordat er gebouwd wordt.</p>
        <h2>Wat je bij de startprijs mag verwachten</h2>
        <p>Een programma vanaf €750 is bedoeld als een overzicht of tool op maat, met persoonlijk contact, livegang en nazorg na oplevering. Het is geen belofte van een groot platform met accounts voor honderden gebruikers, koppelingen met elk systeem, of een app in de stores. Zulke wensen kunnen, maar dan bespreken we eerst de omvang en de prijs.</p>
        <ul>
          <li>Een tool die past bij één concrete werkwijze</li>
          <li>Persoonlijk contact tijdens het maken</li>
          <li>Livegang, zodat je het kunt gebruiken</li>
          <li>Nazorg na oplevering, voor vragen en aanpassingen</li>
        </ul>
        <h2>Wat ik van je nodig heb</h2>
        <p>Een korte uitleg van het probleem is genoeg om te beginnen. Beschrijf wie het gaat gebruiken, wat er nu misgaat, en wat het programma minstens moet kunnen. Een voorbeeld van een lijst, een formulier of een scherm dat je nu gebruikt, helpt. Je hoeft geen technische specificatie te schrijven.</p>
        <p>Tijdens het maken blijven we bij dezelfde afspraak: jij zegt wat het werk moet kunnen, ik bouw het en laat zien wat er staat. Als iets buiten de afgesproken omvang valt, zeg ik dat voordat ik het erbij bouw.</p>
        <h2>Hoe het traject loopt</h2>
        <p>Het contact start op WhatsApp. Ik reageer zelf. Daarna bakenen we af wat de eerste versie moet kunnen. Dan bouw ik het programma, laten we het nalopen, en zet ik het live. Na oplevering blijf ik bereikbaar. Een extra veld, een ander overzicht of een aanpassing in de werkwijze kan later nog.</p>
        <p>De algemene stappen staan op <a href="/werkwijze/">de werkwijze</a>. De prijzen van website en software staan naast elkaar op <a href="/prijzen/">de prijzen</a>.</p>
        <h2>Wat ik niet beloof</h2>
        <p>Ik noem geen vaste levertijd die niet is afgesproken. Ik verzin geen klantcijfers. Ik zeg ook niet dat elk bestaand programma zomaar vervangen kan worden. Als een standaardpakket je probleem al oplost, is maatwerk niet vanzelf de beste keuze. Dat zeg ik als het zo is.</p>
        <p>Software die persoonsgegevens bijhoudt, vraagt om een zorgvuldige afspraak over wat er bewaard wordt en wie erbij kan. Die afspraak hoort bij het project, niet bij een algemene zin op deze pagina.</p>
        <h2>Na oplevering</h2>
        <p>Een tool verandert als het werk verandert. Nieuwe velden, een extra overzicht of een andere volgorde van stappen kunnen later. Je blijft bij mij terecht, via hetzelfde WhatsApp-contact als bij de start.</p>
        <p>Wil je weten of jouw vraag software is, stuur dan een bericht met wat er nu misgaat. Dan zeg ik of een programma vanaf €750 past, of dat een website genoeg is. Achtergrond over wie het bouwt, staat op <a href="/over/">de pagina over mij</a>. Andere uitleg staat op <a href="/blog/">de blog</a> en bij de <a href="/vragen/">veelgestelde vragen</a>.</p>

        <h2>Software voor bedrijven in Noord-Limburg</h2>
        <p>Een tool op maat kan net zo goed voor een bedrijf in Venray of Horst zijn als voor een bedrijf in Venlo. Het contact blijft WhatsApp, op 06 12 42 53 90. De plaats doet ertoe als de tool moet laten zien waar het werk gebeurt, of als gebruikers uit een bepaalde kern komen. De vanafprijs van €750 verandert niet per gemeente.</p>
        <p>Het overzicht van de regio staat op <a href="/noord-limburg/">Noord-Limburg</a>. De pagina voor Venlo staat op <a href="/website-maken-venlo/">website maken in Venlo</a>. Als je nog niet weet of je een tool of een website nodig hebt, beschrijf dan wat er nu misgaat. Dan zeg ik welke dienst past.</p>

      </div>
      <section className="page-cta">
        <h2>App me over je project</h2>
        <p>Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf.</p>
        <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag custom software laten maken." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20custom%20software%20laten%20maken." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
      </section>
    </main>
    </>
  );
}
