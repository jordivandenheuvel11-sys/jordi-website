import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Website laten maken vanaf €500 | Jordi" },
  description: "Laat een website maken met ontwerp op maat, voor telefoon en desktop. Vanaf €500, livegang inbegrepen. Lees wat erbij hoort en app als je wilt starten.",
  alternates: { canonical: "https://jordivdheuvel.me/website-laten-maken/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Website laten maken vanaf €500 | Jordi",
    description: "Laat een website maken met ontwerp op maat, voor telefoon en desktop. Vanaf €500, livegang inbegrepen. Lees wat erbij hoort en app als je wilt starten.",
    url: "https://jordivdheuvel.me/website-laten-maken/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website laten maken vanaf €500 | Jordi",
    description: "Laat een website maken met ontwerp op maat, voor telefoon en desktop. Vanaf €500, livegang inbegrepen. Lees wat erbij hoort en app als je wilt starten.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/website-laten-maken/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/website-laten-maken/\",\n      \"name\": \"Website laten maken\",\n      \"description\": \"Website laten maken vanaf €500.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"Service\",\n      \"name\": \"Website laten maken\",\n      \"provider\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"areaServed\": {\n        \"@type\": \"AdministrativeArea\",\n        \"name\": \"Noord-Limburg\"\n      },\n      \"url\": \"https://jordivdheuvel.me/website-laten-maken/\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"priceCurrency\": \"EUR\",\n        \"price\": \"500\",\n        \"priceSpecification\": {\n          \"@type\": \"PriceSpecification\",\n          \"minPrice\": \"500\",\n          \"priceCurrency\": \"EUR\"\n        }\n      }\n    },\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 1,\n          \"name\": \"Home\",\n          \"item\": \"https://jordivdheuvel.me/\"\n        },\n        {\n          \"@type\": \"ListItem\",\n          \"position\": 2,\n          \"name\": \"Website laten maken\",\n          \"item\": \"https://jordivdheuvel.me/website-laten-maken/\"\n        }\n      ]\n    }\n  ]\n}" }}
      />
      <main id="inhoud" className="page">
      <nav className="crumbs" aria-label="Broodkruimel"><a href="/">Home</a><span aria-hidden="true">/</span><span>Website laten maken</span></nav>
      <h1>Website laten maken</h1>
      
      <p className="lead">Een complete site die uitlegt wat je doet. Ontwerp op maat, vanaf €500.</p>
      <div className="prose">

        <p>Een website laten maken is zinvol als mensen moeten begrijpen wat je doet, voor wie het is, en hoe ze je bereiken. De site is het visitekaartje dat blijft staan als jij niet zelf aan het woord bent. Ik ontwerp en bouw die site zelf. Je praat met degene die het werk maakt.</p>
        <p>De vanafprijs is €500. Dat is geen vast pakket met een vast aantal pagina’s. Pagina’s, inhoud en wensen stemmen we samen af. Wat de prijs verder beïnvloedt, staat in <a href="/prijzen/">de prijzen</a> en in het artikel <a href="/blog/wat-kost-een-website/">wat een website kost</a>.</p>
        <h2>Wat een website hier inhoudt</h2>
        <p>Een website op deze site is een complete uitleg van wat je doet. Het ontwerp is op maat, niet een willekeurig sjabloon met alleen een andere naam. De site werkt op telefoon en desktop. De teksten moeten duidelijk zijn, zodat een bezoeker zonder extra uitleg snapt waar de pagina over gaat. Livegang hoort erbij: de site wordt online gezet.</p>
        <ul>
          <li>Ontwerp dat past bij wat je aanbiedt</li>
          <li>Pagina’s die op een telefoon en op een computer leesbaar blijven</li>
          <li>Teksten die zeggen wat je doet, in gewone taal</li>
          <li>Livegang, zodat de site bereikbaar is</li>
        </ul>
        <p>Beeld en teksten kunnen we na het eerste bericht aanvullen. Je hoeft niet alles klaar te hebben voordat je appt. Wel helpt een korte uitleg: wat je doet, voor wie het is, en wat iemand op de site moet kunnen vinden of doen.</p>
        <h2>Voor wie dit bedoeld is</h2>
        <p>Dit past bij een zelfstandige, een klein bedrijf, een school, een praktijk of een project dat een eigen plek op internet nodig heeft. Het past ook als je nu alleen via berichten of een socialmediapagina werkt en een vaste plek wilt waar mensen je aanbod kunnen nalezen.</p>
        <p>Een website is minder geschikt als het echte probleem een intern overzicht is, bijvoorbeeld klanten, planning of invoer die nu in losse lijsten staat. Dan is <a href="/custom-software/">custom software</a> vaak de betere start. Het verschil staat uitgelegd in <a href="/blog/website-of-custom-software/">website of custom software</a>.</p>
        <h2>Hoe een websiteproject loopt</h2>
        <p>Je stuurt een bericht via WhatsApp. Ik lees het en reageer zelf. Daarna vragen we na wat de site moet doen en welke pagina’s nodig zijn. Vervolgens ontwerp en bouw ik de site. Je kunt meekijken en zeggen wat nog niet klopt. Als de site klaar is, zet ik hem live. Daarna blijf ik bereikbaar voor aanpassingen, zoals een nieuwe tekst, een extra pagina of een onderdeel erbij.</p>
        <p>De stappen staan uitgebreider op <a href="/werkwijze/">de werkwijze</a>. Wat je in het eerste bericht kunt zetten, staat in <a href="/blog/website-via-whatsapp/">een website laten maken via WhatsApp</a>.</p>
        <h2>Wat je op de site terugziet</h2>
        <p>Twee ontwerpen staan op de werkpagina. De <a href="/werk/janssen-voetbalschool/">case Janssen Voetbalschool</a> laat een site zien met een donkere kop, foto’s van trainingen en blokken met uitleg. De <a href="/werk/aetherfield/">case Aetherfield</a> laat een lichtere site zien, met veel beeld en een duidelijke indeling per onderwerp. Beide pagina’s linken ook naar de live site.</p>
        <p>Die voorbeelden zijn geen belofte dat jouw site er hetzelfde uitziet. Ze laten wel zien dat het ontwerp bij het onderwerp hoort, en dat een site meer is dan een logo en een contactknop.</p>
        <h2>Wat ik vooraf niet invul</h2>
        <p>Ik zet geen verzonnen reviews, geen verzonnen adres en geen levertijd die nergens is afgesproken. Of je al een domeinnaam en hosting hebt, bespreken we bij de start. De prijs op de site is een vanafprijs. Een hoger bedrag volgt pas als de wensen groter zijn dan wat bij de startprijs past, en dat spreken we eerst af.</p>
        <h2>Na de livegang</h2>
        <p>Een site is zelden in één keer helemaal af voor altijd. Je kunt later een tekst laten wijzigen, een pagina laten toevoegen of een onderdeel laten aanpassen. Je blijft bij mij terecht. Dat is hetzelfde contact als bij de start: een bericht, en ik reageer zelf.</p>
        <p>Als je wilt beginnen, stuur dan een kort bericht. Schrijf wat de site moet uitleggen en voor wie die is. Dan zeg ik of een website de juiste stap is, of dat we eerst moeten kijken of software beter past.</p>
        <p>Meer achtergrond staat op <a href="/over/">de pagina over mij</a>. Antwoorden op veelgestelde vragen staan op <a href="/vragen/">veelgestelde vragen</a>. Andere artikelen staan op <a href="/blog/">de blog</a>.</p>

        <h2>Websites voor Noord-Limburg</h2>
        <p>De doelgroep is Noord-Limburg. Dat zijn de gemeenten Venlo, Peel en Maas, Venray, Horst aan de Maas, Gennep, Beesel, Bergen en Mook en Middelaar. Ik woon en werk vanuit Venlo. Op <a href="/noord-limburg/">Noord-Limburg</a> staan die gemeenten bij elkaar. Wie zoekt op website maken in Venlo, vindt de uitleg op <a href="/website-maken-venlo/">website maken in Venlo</a>.</p>
        <p>Een site voor een bedrijf in deze regio moet de plaats noemen als klanten daarop zoeken. Een praktijk in Tegelen, een winkel in Panningen of een bedrijf in Molenhoek heeft een andere plaatsnaam nodig. Die naam komt op de site alleen als jij bevestigt dat het klopt. De vanafprijs verandert niet per gemeente.</p>
        <p>Je bereikt me via WhatsApp op 06 12 42 53 90. Rechtsonder op elke pagina staat dezelfde knop. LinkedIn staat in de footer.</p>

      </div>
      <section className="page-cta">
        <h2>App me over je project</h2>
        <p>Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf.</p>
        <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag een website laten maken." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20laten%20maken." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
      </section>
    </main>
    </>
  );
}
