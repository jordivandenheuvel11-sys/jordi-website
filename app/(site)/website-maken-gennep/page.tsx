import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Website maken in Gennep | Jordi" },
  description: "Website laten maken in Gennep, Heijen, Milsbeek en de andere kernen. Vanaf €500. Stuur een WhatsApp als je wilt beginnen.",
  alternates: { canonical: "https://jordivdheuvel.me/website-maken-gennep/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Website maken in Gennep | Jordi",
    description: "Website laten maken in Gennep, Heijen, Milsbeek en de andere kernen. Vanaf €500. Stuur een WhatsApp als je wilt beginnen.",
    url: "https://jordivdheuvel.me/website-maken-gennep/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website maken in Gennep | Jordi",
    description: "Website laten maken in Gennep, Heijen, Milsbeek en de andere kernen. Vanaf €500. Stuur een WhatsApp als je wilt beginnen.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/website-maken-gennep/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/website-maken-gennep/\",\n      \"name\": \"Website maken in Gennep\",\n      \"description\": \"Website laten maken in Gennep, Heijen, Milsbeek en de andere kernen. Vanaf €500. Stuur een WhatsApp als je wilt beginnen.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"Service\",\n      \"name\": \"Website laten maken\",\n      \"provider\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"areaServed\": {\n        \"@type\": \"AdministrativeArea\",\n        \"name\": \"Gennep\"\n      },\n      \"url\": \"https://jordivdheuvel.me/website-maken-gennep/\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"priceCurrency\": \"EUR\",\n        \"price\": \"500\",\n        \"priceSpecification\": {\n          \"@type\": \"PriceSpecification\",\n          \"minPrice\": \"500\",\n          \"priceCurrency\": \"EUR\"\n        }\n      }\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Noord-Limburg\",\n          \"item\": \"https://jordivdheuvel.me/noord-limburg/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 3,\n          \"name\": \"Gennep\",\n          \"item\": \"https://jordivdheuvel.me/website-maken-gennep/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/noord-limburg/">Noord-Limburg</a><span aria-hidden="true">/</span><span>Gennep</span></nav>
      <h1>Website maken in Gennep</h1>
      
      <p className="lead">Voor Gennep en de kernen van de gemeente.</p>
      <div className="prose">

        <p>Website laten maken in Gennep is bedoeld voor ondernemers in Gennep en de andere kernen van de gemeente. Gennep ligt in het noorden van Limburg, waar de Maas en de Niers samenkomen, tegen de grens met Gelderland. Een website begint bij €500. Software begint bij €750. WhatsApp: 06 12 42 53 90.</p>
        <h2>Kernen in de gemeente Gennep</h2>
        <ul>
          <li>Gennep</li>
          <li>Heijen</li>
          <li>Ottersum</li>
          <li>Milsbeek</li>
          <li>Ven-Zelderheide</li>
        </ul>
        <p>Gennep is de hoofdplaats. Heijen, Ottersum, Milsbeek en Ven-Zelderheide hebben een eigen naam. Een bedrijf in Milsbeek moet Milsbeek kunnen noemen. De gemeentenaam alleen is voor een lokale klant vaak te grof. Op jouw site zetten we de plaats waar je zit, en het werkgebied als klanten van buiten de kern komen.</p>
        <h2>Tussen Maas, Niers en de regio Nijmegen</h2>
        <p>Gennep ligt op een plek waar water en routes samenkomen. De Niers komt hier bij de Maas. In de omgeving liggen de Maasduinen en de Maasheggen. Bezoekers komen voor natuur, fietsen en het centrum. Ondernemers in Gennep hebben daardoor soms twee soorten publiek: inwoners, en mensen die de plaats bezoeken.</p>
        <p>Een deel van de klanten komt ook uit de richting van Nijmegen en Cuijk, aan de overkant van de provinciegrens. Als jouw bedrijf die klanten heeft, mag dat werkgebied op de site. Als je alleen voor Gennep werkt, blijft de tekst kleiner. De site volgt jouw klanten, niet een zo groot mogelijk gebied.</p>
        <h2>Website of software</h2>
        <p>Een winkel, een praktijk of een horecazaak in Gennep heeft meestal een website nodig. Een bedrijf dat reserveringen, leden of planning bijhoudt, kan daarnaast een tool nodig hebben. De uitleg staat op <a href="/website-laten-maken/">website laten maken</a> en <a href="/custom-software/">custom software</a>. Het verschil staat in <a href="/blog/website-of-custom-software/">website of custom software</a>.</p>
        <p>De prijzen staan op <a href="/prijzen/">de prijzen</a>. Ik noem geen andere vanafprijs voor Gennep dan voor Venlo. Het verschil in prijs komt door het werk, niet door de plaatsnaam.</p>
        <h2>Contact</h2>
        <p>App wat je doet, in welke kern je zit, en wat de site moet kunnen. Ik reageer zelf. De werkwijze staat op <a href="/werkwijze/">de werkwijze</a>. Ik zit in Venlo. Het eerste contact is een WhatsApp-bericht, ook als je in het noorden van de regio zit.</p>
        <p>Gennep grenst aan Bergen en aan Mook en Middelaar. Die pagina’s zijn <a href="/website-maken-bergen/">website maken in Bergen</a> en <a href="/website-maken-mook-en-middelaar/">website maken in Mook en Middelaar</a>. Het overzicht staat op <a href="/noord-limburg/">Noord-Limburg</a>. Voorbeelden staan op <a href="/werk/">de werkpagina</a>.</p>
        <h2>Zoeken op website maken Gennep</h2>
        <p>Deze pagina is bedoeld voor wie een website of software zoekt in de gemeente Gennep. De dorpsnamen staan erop, zodat de pagina over de echte plaatsen gaat. Ik maak geen dunne pagina per dorp met dezelfde zinnen.</p>
        <p>Na livegang kun je teksten laten aanpassen. Een gewijzigde openingstijd of een extra dienst begint weer met een bericht. We spreken af wat het werk is, en daarna pas ik het aan.</p>
        <p>Gennep is klein genoeg dat een site met verkeerde feiten snel opvalt. Daarom controleer ik plaatsnaam, contact en aanbod met jou voordat de site live gaat. Wat je niet bevestigt, komt er niet op. Dat geldt ook voor een werkgebied richting Gelderland: dat noemen we alleen als het klopt.</p>
        <p>Wil je eerst een voorbeeld zien van hoe een site is opgebouwd, kijk dan op de werkpagina. Die voorbeelden zijn geen Gennepse projecten. Ze laten alleen zien dat een site een eigen indeling krijgt, afgestemd op het onderwerp.</p>

      </div>
      <section className="page-cta">
        <h2>App me over je project</h2>
        <p>Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf.</p>
        <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag een website laten maken. Ik zit in Gennep." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20laten%20maken.%20Ik%20zit%20in%20Gennep." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
      </section>
    </main>
    </>
  );
}
