import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Websites maken in de regio | Jordi" },
  description: "Websites en software voor ondernemers in de acht gemeenten van Noord-Limburg. Kies je plaats en app 06 12 42 53 90 als je wilt starten.",
  alternates: { canonical: "https://jordivdheuvel.me/noord-limburg/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Websites maken in de regio | Jordi",
    description: "Websites en software voor ondernemers in de acht gemeenten van Noord-Limburg. Kies je plaats en app 06 12 42 53 90 als je wilt starten.",
    url: "https://jordivdheuvel.me/noord-limburg/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Websites maken in de regio | Jordi",
    description: "Websites en software voor ondernemers in de acht gemeenten van Noord-Limburg. Kies je plaats en app 06 12 42 53 90 als je wilt starten.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/noord-limburg/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/noord-limburg/\",\n      \"name\": \"Website maken in Noord-Limburg\",\n      \"description\": \"Websites en software voor ondernemers in de acht gemeenten van Noord-Limburg. Kies je plaats en app 06 12 42 53 90 als je wilt starten.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"Service\",\n      \"name\": \"Website laten maken\",\n      \"provider\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"areaServed\": {\n        \"@type\": \"AdministrativeArea\",\n        \"name\": \"Noord-Limburg\"\n      },\n      \"url\": \"https://jordivdheuvel.me/noord-limburg/\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"priceCurrency\": \"EUR\",\n        \"price\": \"500\",\n        \"priceSpecification\": {\n          \"@type\": \"PriceSpecification\",\n          \"minPrice\": \"500\",\n          \"priceCurrency\": \"EUR\"\n        }\n      }\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Noord-Limburg\",\n          \"item\": \"https://jordivdheuvel.me/noord-limburg/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Noord-Limburg</span></nav>
      <h1>Website maken in Noord-Limburg</h1>
      
      <p className="lead">Acht gemeenten, één manier van werken. Venlo is de plek waar ik zit.</p>
      <div className="prose">

        <p>Ik maak websites en custom software voor ondernemers in Noord-Limburg. De regio bestaat uit acht gemeenten: Venlo, Peel en Maas, Venray, Horst aan de Maas, Gennep, Beesel, Bergen en Mook en Middelaar. Ik woon en werk vanuit Venlo. Het contact loopt via WhatsApp op 06 12 42 53 90.</p>
        <p>Een website begint bij €500. Custom software begint bij €750. De prijs hangt niet af van de gemeente. Wat wel per plaats verschilt, is wat een site moet uitleggen: een winkel in Venlo heeft een ander verhaal dan een tuinder bij Horst of een praktijk in Reuver.</p>
        <h2>Pagina’s per gemeente</h2>
        <p>Wie zoekt op website maken in een bepaalde plaats, vindt hieronder de pagina van die gemeente. Op elke pagina staan de kernen die bij de gemeente horen, zodat een zoektocht op een dorpsnaam bij de juiste gemeente uitkomt.</p>
        <ul>
          <li><a href="/website-maken-venlo/">website maken in Venlo</a>: Venlo, Blerick, Tegelen, Belfeld, Steyl, Velden, Arcen en Lomm</li>
          <li><a href="/website-maken-venray/">website maken in Venray</a>: Venray, Wanssum, Ysselsteyn, Oostrum en de andere kernen van Venray</li>
          <li><a href="/website-maken-horst-aan-de-maas/">website maken in Horst aan de Maas</a>: Horst, Sevenum, Grubbenvorst, America, Lottum en de andere kernen</li>
          <li><a href="/website-maken-peel-en-maas/">website maken in Peel en Maas</a>: Panningen, Helden, Maasbree, Baarlo, Kessel en Meijel</li>
          <li><a href="/website-maken-beesel/">website maken in Beesel</a>: Reuver, Offenbeek en Beesel</li>
          <li><a href="/website-maken-bergen/">website maken in Bergen</a>: Bergen, Well, Afferden, Siebengewald en Wellerlooi</li>
          <li><a href="/website-maken-gennep/">website maken in Gennep</a>: Gennep, Milsbeek, Heijen, Ottersum en Ven-Zelderheide</li>
          <li><a href="/website-maken-mook-en-middelaar/">website maken in Mook en Middelaar</a>: Mook, Molenhoek, Middelaar en Plasmolen</li>
        </ul>
        <h2>Waarom een regionale site, en geen pagina per dorp</h2>
        <p>Noord-Limburg heeft veel kernen. Een aparte pagina voor elk dorp, met alleen de naam verwisseld, zou dezelfde tekst herhalen. Daarom heeft elke gemeente één pagina, met de eigen kernen en de eigen ligging. Venlo is de grootste gemeente en de plek waar ik zelf zit. De andere gemeenten horen bij hetzelfde werkgebied.</p>
        <p>Het contact blijft hetzelfde, of je nu in Blerick, Panningen of Mook zit. Je appt, ik reageer zelf, en we spreken af wat de site of de tool moet doen. Een bezoekadres staat niet op de site. Afspreken kan als een project daarom vraagt, maar de start is een bericht.</p>
        <h2>Wat ondernemers in deze regio vaak nodig hebben</h2>
        <p>In Noord-Limburg zitten veel bedrijven in tuinbouw, logistiek, handel, zorg, horeca en lokale dienstverlening. Een deel van de klanten komt uit de eigen kern. In Venlo komt daar de grens bij: Duitse bezoekers kennen de stad als koop- en bezoekstad. Als jouw site ook voor die bezoekers bedoeld is, bespreken we of er een Duitse tekst bij moet. Dat is geen standaardonderdeel van de vanafprijs.</p>
        <p>Een website is genoeg als mensen moeten begrijpen wat je doet en hoe ze je bereiken. Software is nodig als je aanmeldingen, planning of een overzicht bijhoudt dat nu in losse lijsten staat. Het verschil staat in <a href="/blog/website-of-custom-software/">website of custom software</a>. De diensten staan op <a href="/website-laten-maken/">website laten maken</a> en <a href="/custom-software/">custom software</a>.</p>
        <h2>Hoe je begint</h2>
        <p>Stuur een WhatsApp met wat je doet, in welke plaats je zit, en wat de site of tool moet kunnen. Ik zeg of de vanafprijs past. De stappen staan op <a href="/werkwijze/">de werkwijze</a>. De prijzen staan op <a href="/prijzen/">de prijzen</a>. Voorbeelden van websites staan op <a href="/werk/">de werkpagina</a>.</p>
        <p>Ik zet geen verzonnen reviews uit deze gemeenten op de site, en geen adres dat ik niet heb. Wat je hier leest, is het werkgebied en de manier van contact. Jouw eigen site krijgt alleen feiten die jij bevestigt.</p>
        <h2>Wat je in het eerste bericht zet</h2>
        <p>Noem de plaats, wat je doet, en of het om een website of om software gaat. Zeg ook of klanten je vooral in de eigen kern zoeken, of in de hele regio. Een bedrijf in Blerick dat alleen klanten uit Blerick heeft, krijgt een andere tekst dan een installateur die van Venray tot Beesel werkt. Die keuze hoort bij jouw site, niet bij een standaardzin die ik overal herhaal.</p>
        <p>Heb je al een oude site, een domeinnaam of teksten, zeg dat erbij. Heb je die nog niet, dan is dat geen probleem. We vullen het aan nadat duidelijk is wat de eerste versie moet doen. De vanafprijs blijft het startpunt. Een grotere vraag krijgt eerst een afspraak over de omvang, en daarna een prijs.</p>
        <p>LinkedIn staat in de footer, voor wie het profiel wil zien. Voor een project is WhatsApp het kanaal. Ik lees het bericht zelf, ook als het uit een kleinere kern komt zoals Plasmolen, Kessel of Ysselsteyn.</p>

      </div>
      <section className="page-cta">
        <h2>App me over je project</h2>
        <p>Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf.</p>
        <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag een website laten maken. Ik zit in Noord-Limburg." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20laten%20maken.%20Ik%20zit%20in%20Noord-Limburg." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
      </section>
    </main>
    </>
  );
}
