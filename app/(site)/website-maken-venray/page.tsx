import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Website maken in Venray | Jordi" },
  description: "Website laten maken in Venray, Wanssum en de andere kernen. Vanaf €500. Lees wat de site moet doen en app als je wilt beginnen.",
  alternates: { canonical: "https://jordivdheuvel.me/website-maken-venray/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Website maken in Venray | Jordi",
    description: "Website laten maken in Venray, Wanssum en de andere kernen. Vanaf €500. Lees wat de site moet doen en app als je wilt beginnen.",
    url: "https://jordivdheuvel.me/website-maken-venray/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website maken in Venray | Jordi",
    description: "Website laten maken in Venray, Wanssum en de andere kernen. Vanaf €500. Lees wat de site moet doen en app als je wilt beginnen.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/website-maken-venray/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/website-maken-venray/\",\n      \"name\": \"Website maken in Venray\",\n      \"description\": \"Website laten maken in Venray, Wanssum en de andere kernen. Vanaf €500. Lees wat de site moet doen en app als je wilt beginnen.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"Service\",\n      \"name\": \"Website laten maken\",\n      \"provider\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"areaServed\": {\n        \"@type\": \"AdministrativeArea\",\n        \"name\": \"Venray\"\n      },\n      \"url\": \"https://jordivdheuvel.me/website-maken-venray/\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"priceCurrency\": \"EUR\",\n        \"price\": \"500\",\n        \"priceSpecification\": {\n          \"@type\": \"PriceSpecification\",\n          \"minPrice\": \"500\",\n          \"priceCurrency\": \"EUR\"\n        }\n      }\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Noord-Limburg\",\n          \"item\": \"https://jordivdheuvel.me/noord-limburg/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 3,\n          \"name\": \"Venray\",\n          \"item\": \"https://jordivdheuvel.me/website-maken-venray/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/noord-limburg/">Noord-Limburg</a><span aria-hidden="true">/</span><span>Venray</span></nav>
      <h1>Website maken in Venray</h1>
      
      <p className="lead">Voor Venray en de dorpen die bij de gemeente horen.</p>
      <div className="prose">

        <p>Een website laten maken in Venray begint met dezelfde afspraak als in de rest van Noord-Limburg: een site vanaf €500, software vanaf €750, contact via WhatsApp op 06 12 42 53 90. Venray is na Venlo een van de grotere gemeenten van de regio, met een eigen centrum en een reeks dorpen eromheen.</p>
        <h2>Kernen in de gemeente Venray</h2>
        <p>De gemeente Venray bestaat uit meer dan de plaats Venray. Deze kernen horen erbij:</p>
        <ul>
          <li>Venray, Oostrum, Leunen, Oirlo, Merselo en Castenray</li>
          <li>Ysselsteyn, Veulen, Heide, Vredepeel en Smakt</li>
          <li>Wanssum, Blitterswijck en Geijsteren</li>
        </ul>
        <p>Wanssum, Blitterswijck en Geijsteren hoorden eerder bij Meerlo-Wanssum. Voor een lokale site maakt die geschiedenis vooral uit als klanten de oude gemeentenaam nog gebruiken. Op de site van een bedrijf zetten we de plaatsnaam die klanten nu gebruiken, niet een naam die alleen op een oude kaart staat.</p>
        <h2>Wat een site in Venray moet doen</h2>
        <p>Venray heeft een centrum met winkels, horeca en voorzieningen, en een buitengebied met dorpen. In het centrum ligt onder meer het Odapark, een park met beelden. Zo’n naam is nuttig als herkenningspunt, niet als vulling voor een bedrijfssite. Een praktijk in Oostrum of een bedrijf in Wanssum moet vooral duidelijk maken waar klanten terechtkunnen en hoe ze contact opnemen.</p>
        <p>Veel ondernemers in Venray werken voor klanten uit de eigen gemeente en uit omliggende plaatsen zoals Horst of Venlo. De site moet dat werkgebied noemen als het voor de klant uitmaakt. Een kapper in Venray heeft een ander werkgebied dan een installateur die de hele regio aandoet. Dat verschil hoort in de tekst, niet in een algemene zin die overal hetzelfde is.</p>
        <h2>Website of software in Venray</h2>
        <p>Kies een website als mensen moeten lezen wat je aanbiedt. Kies software als je bijvoorbeeld leden, aanmeldingen of planning bijhoudt. De uitleg staat op <a href="/website-laten-maken/">website laten maken</a> en <a href="/custom-software/">custom software</a>. Twijfel je, lees <a href="/blog/website-of-custom-software/">website of custom software</a> of app de situatie in een paar zinnen.</p>
        <p>Ik bouw de site zelf. Je praat niet met een tussenpersoon. Teksten over jouw bedrijf schrijven we met feiten die jij geeft. Ik verzin geen reviews van klanten uit Venray.</p>
        <h2>Bereik en contact</h2>
        <p>Venray ligt ten westen van de Maas, tussen de Peel en de regio Venlo. Voor het maken van een website maakt de afstand tot Venlo niet uit: het contact start op WhatsApp. Als we moeten afspreken om iets te bekijken, doen we dat als het project daarom vraagt. De start is een bericht.</p>
        <p>Noem in je bericht de kern, bijvoorbeeld Venray, Ysselsteyn of Wanssum, en wat bezoekers op de site moeten vinden. Dan kan ik zeggen of een website vanaf €500 past. De prijzen staan op <a href="/prijzen/">de prijzen</a>. De stappen staan op <a href="/werkwijze/">de werkwijze</a>.</p>
        <p>De andere gemeenten staan op <a href="/noord-limburg/">Noord-Limburg</a>. Buren van Venray in dit overzicht zijn <a href="/website-maken-horst-aan-de-maas/">website maken in Horst aan de Maas</a> en, verderop, <a href="/website-maken-venlo/">website maken in Venlo</a>. Voorbeelden staan op <a href="/werk/">de werkpagina</a>.</p>
        <h2>Na de livegang</h2>
        <p>Een site voor een bedrijf in Venray is niet klaar in de zin dat er nooit meer iets verandert. Openingstijden, een nieuw aanbod of een extra pagina kunnen later. Je appt hetzelfde nummer. We spreken af wat de aanpassing inhoudt, en daarna pas ik het aan.</p>
        <p>Zoek je specifiek op website maken Venray, dan is dit de pagina voor die gemeente. De homepage van deze site richt zich op heel Noord-Limburg. Deze pagina gaat over Venray en de kernen die erbij horen.</p>

      </div>
      <section className="page-cta">
        <h2>App me over je project</h2>
        <p>Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf.</p>
        <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag een website laten maken. Ik zit in Venray." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20laten%20maken.%20Ik%20zit%20in%20Venray." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
      </section>
    </main>
    </>
  );
}
