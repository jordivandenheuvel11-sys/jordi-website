import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Website maken in Venlo | Jordi" },
  description: "Website laten maken in Venlo, Blerick, Tegelen en de andere kernen. Vanaf €500. App 06 12 42 53 90 en vertel wat de site moet doen.",
  alternates: { canonical: "https://jordivdheuvel.me/website-maken-venlo/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Website maken in Venlo | Jordi",
    description: "Website laten maken in Venlo, Blerick, Tegelen en de andere kernen. Vanaf €500. App 06 12 42 53 90 en vertel wat de site moet doen.",
    url: "https://jordivdheuvel.me/website-maken-venlo/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website maken in Venlo | Jordi",
    description: "Website laten maken in Venlo, Blerick, Tegelen en de andere kernen. Vanaf €500. App 06 12 42 53 90 en vertel wat de site moet doen.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/website-maken-venlo/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/website-maken-venlo/\",\n      \"name\": \"Website maken in Venlo\",\n      \"description\": \"Website laten maken in Venlo, Blerick, Tegelen en de andere kernen. Vanaf €500. App 06 12 42 53 90 en vertel wat de site moet doen.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"Service\",\n      \"name\": \"Website laten maken\",\n      \"provider\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"areaServed\": {\n        \"@type\": \"AdministrativeArea\",\n        \"name\": \"Venlo\"\n      },\n      \"url\": \"https://jordivdheuvel.me/website-maken-venlo/\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"priceCurrency\": \"EUR\",\n        \"price\": \"500\",\n        \"priceSpecification\": {\n          \"@type\": \"PriceSpecification\",\n          \"minPrice\": \"500\",\n          \"priceCurrency\": \"EUR\"\n        }\n      }\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Noord-Limburg\",\n          \"item\": \"https://jordivdheuvel.me/noord-limburg/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 3,\n          \"name\": \"Venlo\",\n          \"item\": \"https://jordivdheuvel.me/website-maken-venlo/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/noord-limburg/">Noord-Limburg</a><span aria-hidden="true">/</span><span>Venlo</span></nav>
      <h1>Website maken in Venlo</h1>
      
      <p className="lead">Voor Venlo, Blerick, Tegelen en de andere kernen van de gemeente.</p>
      <div className="prose">

        <p>Wil je een website laten maken in Venlo, dan ben je bij de grootste gemeente van Noord-Limburg. Venlo ligt aan de Maas, tegen de Duitse grens. Ik woon en werk vanuit Venlo. Een website begint bij €500. Custom software begint bij €750. Je appt me op 06 12 42 53 90.</p>
        <h2>Kernen in de gemeente Venlo</h2>
        <p>De gemeente is meer dan de binnenstad. Wie in een van deze kernen een website zoekt, hoort bij dezelfde pagina:</p>
        <ul>
          <li>Venlo, met de binnenstad en de wijken daaromheen</li>
          <li>Blerick, Hout-Blerick en Boekend, aan de westkant van de Maas</li>
          <li>Tegelen, Steyl en Belfeld, ten zuiden van de stad</li>
          <li>Velden, Arcen en Lomm, langs de Maas richting het noorden</li>
        </ul>
        <p>Blerick is via de Maasbrug met de stad verbonden. Tegelen, Steyl en Belfeld horen sinds 2001 bij Venlo. Arcen, Velden en Lomm volgden in 2010. Een site voor een bedrijf in Tegelen of Arcen moet die plaats kunnen noemen, als klanten daar zoeken. Dat spreken we af. Ik zet geen plaatsnaam op een site als het bedrijf daar niet zit.</p>
        <h2>Wat Venlo anders maakt</h2>
        <p>Venlo is een handels- en logistieke stad. Rond Trade Port en Greenport Venlo liggen bedrijventerreinen, tuinbouw en agrofood. De binnenstad trekt ook bezoekers, onder meer uit Duitsland. Aan de Duitse kant liggen onder meer Straelen, Nettetal, Geldern en Brüggen. Een deel van de ondernemers in Venlo heeft daardoor klanten die Nederlands lezen, en soms klanten die Duits verwachten.</p>
        <p>Als jouw klanten vooral uit Venlo en de regio komen, is een Nederlandse site de basis. Als je ook Duitse bezoekers wilt aanspreken, bespreken we of er een Duitse tekst bij komt. Dat is extra werk en hoort bij de afspraak, niet stilzwijgend bij de vanafprijs van €500.</p>
        <p>Greenport Venlo is een samenwerking van onder meer Venlo, Horst aan de Maas en Venray. Op het oude Floriadeterrein zit de Brightlands Campus. Die namen horen bij de regio. Ze horen niet als versiering op elke lokale website. Ze zijn alleen nuttig als jouw bedrijf echt met die omgeving te maken heeft.</p>
        <h2>Welke site past bij een bedrijf in Venlo</h2>
        <p>Een winkel, een praktijk, een club of een zelfstandige in Venlo heeft meestal een website nodig die uitlegt wat je doet, waar je zit, en hoe iemand contact opneemt. Openingstijden, het werkgebied en een WhatsApp-knop zijn vaak belangrijker dan een lange bedrijfsgeschiedenis. De uitleg van de dienst staat op <a href="/website-laten-maken/">website laten maken</a>.</p>
        <p>Een logistiek bedrijf, een tuinder of een groothandel heeft soms meer nodig dan uitleg: een overzicht, een aanmelding, of een lijst die nu in een spreadsheet staat. Dan kijken we naar <a href="/custom-software/">custom software</a>. Het verschil staat in <a href="/blog/website-of-custom-software/">website of custom software</a>.</p>
        <h2>Zoeken op website maken Venlo</h2>
        <p>Mensen zoeken met verschillende woorden: website maken Venlo, website laten maken Venlo, of webdesigner Venlo. Deze pagina is bedoeld voor die vraag. Hij belooft geen positie in Google. Hij zegt wel duidelijk wat ik maak, wat het kost, en hoe je contact opneemt.</p>
        <p>Andere gemeenten in de regio staan op <a href="/noord-limburg/">Noord-Limburg</a>. Dichtbij liggen <a href="/website-maken-beesel/">website maken in Beesel</a>, <a href="/website-maken-horst-aan-de-maas/">website maken in Horst aan de Maas</a>, <a href="/website-maken-peel-en-maas/">website maken in Peel en Maas</a> en <a href="/website-maken-bergen/">website maken in Bergen</a>. De prijzen staan op <a href="/prijzen/">de prijzen</a>. De werkwijze staat op <a href="/werkwijze/">de werkwijze</a>.</p>
        <h2>Contact vanuit Venlo</h2>
        <p>Stuur een WhatsApp met wat je doet, in welke kern je zit, en wat de site moet kunnen. Ik reageer zelf. Er is geen contactformulier. Mijn LinkedIn staat in de footer. Ik publiceer geen kantooradres op deze site.</p>
        <p>Na het eerste bericht bakenen we de eerste versie af. Daarna ontwerp en bouw ik de site, lopen we hem na op telefoon en desktop, en gaat hij live. Later kun je een tekst, een pagina of een functie laten aanpassen. Je blijft bij mij terecht, op hetzelfde nummer.</p>
        <p>Voorbeelden van websites die ik op deze site laat zien, staan op <a href="/werk/">de werkpagina</a>. Het zijn Janssen Voetbalschool en Aetherfield. Ze laten een ontwerp zien. Ze zijn geen Venlose klantcases, en ik presenteer ze ook niet zo.</p>

      </div>
      <section className="page-cta">
        <h2>App me over je project</h2>
        <p>Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf.</p>
        <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag een website laten maken. Ik zit in Venlo." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20laten%20maken.%20Ik%20zit%20in%20Venlo." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
      </section>
    </main>
    </>
  );
}
