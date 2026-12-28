import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Website maken in Noord-Limburg | Jordi" },
  description: "Website laten maken in Venlo en Noord-Limburg, vanaf €500. Custom software vanaf €750. Lees de aanpak en app Jordi als je wilt starten.",
  alternates: { canonical: "https://jordivdheuvel.me/" },
  robots: { index: true, follow: true },
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: "Jordi",
    title: "Website maken in Noord-Limburg | Jordi",
    description: "Website laten maken in Venlo en Noord-Limburg, vanaf €500. Custom software vanaf €750. Lees de aanpak en app Jordi als je wilt starten.",
    url: "https://jordivdheuvel.me/",
    images: [{ url: "https://jordivdheuvel.me/assets/photos/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website maken in Noord-Limburg | Jordi",
    description: "Website laten maken in Venlo en Noord-Limburg, vanaf €500. Custom software vanaf €750. Lees de aanpak en app Jordi als je wilt starten.",
    images: ["https://jordivdheuvel.me/assets/photos/hero.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"WebSite\",\n      \"@id\": \"https://jordivdheuvel.me/#website\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Jordi\",\n      \"inLanguage\": \"nl-NL\",\n      \"publisher\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      }\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://jordivdheuvel.me/#person\",\n      \"name\": \"Jordi van den Heuvel\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"jobTitle\": \"Freelance maker van websites en software\",\n      \"description\": \"Jordi van den Heuvel ontwerpt en bouwt websites en custom software. Hij studeert Entrepreneurship & Business Innovation.\",\n      \"telephone\": \"+31612425390\",\n      \"sameAs\": [\n        \"https://www.linkedin.com/in/jordi-van-den-heuvel-958680257\"\n      ],\n      \"address\": {\n        \"@type\": \"PostalAddress\",\n        \"addressLocality\": \"Venlo\",\n        \"addressRegion\": \"Limburg\",\n        \"addressCountry\": \"NL\"\n      }\n    },\n    {\n      \"@type\": \"WebPage\",\n      \"@id\": \"https://jordivdheuvel.me/#webpage\",\n      \"url\": \"https://jordivdheuvel.me/\",\n      \"name\": \"Website maken in Noord-Limburg | Jordi\",\n      \"description\": \"Website laten maken in Venlo en Noord-Limburg, vanaf €500. Custom software vanaf €750. Lees de aanpak en app Jordi als je wilt starten.\",\n      \"inLanguage\": \"nl-NL\",\n      \"isPartOf\": {\n        \"@id\": \"https://jordivdheuvel.me/#website\"\n      },\n      \"about\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"dateModified\": \"2026-12-28\"\n    },\n    {\n      \"@type\": \"Service\",\n      \"@id\": \"https://jordivdheuvel.me/#website-service\",\n      \"name\": \"Website laten maken\",\n      \"serviceType\": \"Website\",\n      \"provider\": {\n        \"@id\": \"https://jordivdheuvel.me/#person\"\n      },\n      \"areaServed\": [\n        {\n          \"@type\": \"AdministrativeArea\",\n          \"name\": \"Noord-Limburg\"\n        },\n        {\n          \"@type\": \"City\",\n          \"name\": \"Venlo\"\n        }\n      ],\n      \"url\": \"https://jordivdheuvel.me/website-laten-maken/\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"priceCurrency\": \"EUR\",\n        \"price\": \"500\",\n        \"priceSpecification\": {\n          \"@type\": \"PriceSpecification\",\n          \"minPrice\": \"500\",\n          \"priceCurrency\": \"EUR\"\n        }\n      }\n    }\n  ]\n}" }}
      />
      <main id="inhoud">
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="kicker">Studio uit Venlo</p>
          <h1>Websites en software<br />voor groeiende ondernemers</h1>
          <p>
            Ik ontwerp en bouw het zelf. Website vanaf €500, custom software vanaf €750.
            Je appt mij, en we gaan live.
          </p>
          <div className="hero-actions">
            <a className="btn btn-dark" href="#aanpak">Bekijk de aanpak</a>
            <a className="btn btn-light" data-whatsapp href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20of%20software%20laten%20maken." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
          </div>
          <p className="hero-note">Persoonlijk contact, van het eerste bericht tot de livegang.</p>
        </div>
        <a className="hero-visual" href="/werk/janssen-voetbalschool/">
          <img src="/assets/work/janssen-landing.jpg?v=1" alt="Landingpagina van Janssen Voetbalschool" width="1440" height="900" />
          <span>Janssen Voetbalschool <span aria-hidden="true">→</span></span>
        </a>
      </section>

      <section className="section" id="aanpak">
        <div className="section-head">
          <h2>Aanpak</h2>
          <a className="quiet-link" href="/werk/">Bekijk het werk →</a>
        </div>
        <div className="case-grid">
          <a className="case-card" href="/werk/janssen-voetbalschool/">
            <img src="/assets/work/janssen-landing.jpg?v=1" alt="Landingpagina van Janssen Voetbalschool" width="1440" height="900" />
            <div>
              <h3>Eerst zien wat er komt</h3>
              <p>Je krijgt het ontwerp te zien voordat de site live gaat. De landingpagina van Janssen Voetbalschool laat het eerste scherm zien.</p>
              <span>Case →</span>
            </div>
          </a>
          <a className="case-card" href="/werk/aetherfield/">
            <img src="/assets/work/aether-landing.jpg?v=1" alt="Landingpagina van Aetherfield" width="1440" height="900" />
            <div>
              <h3>Daarna bouwen</h3>
              <p>Als de indeling klopt, bouw ik de site en lopen we hem na op telefoon en desktop. De landingpagina van Aetherfield laat de stijl zien.</p>
              <span>Case →</span>
            </div>
          </a>
        </div>
      </section>

      <section className="statement">
        <div>
          <p className="kicker">Wie het maakt</p>
          <h2>Eén maker. Van app tot live.</h2>
          <p>Ik ben Jordi van den Heuvel. Je praat met degene die ontwerpt en bouwt. Geen tussenlaag, wel een heldere afspraak over wat er komt.</p>
          <div className="hero-actions">
            <a className="btn btn-light" href="/over/">Over mij</a>
            <a className="btn btn-dark" href="/werkwijze/">Werkwijze</a>
          </div>
        </div>
        <img src="/assets/photos/maker.jpg" alt="Werkplek met laptop waarop code openstaat" width="1200" height="800" />
      </section>

      <section className="section change-section" id="wijzigingen">
        <div className="change-panel">
          <h2>Wijzigingen via WhatsApp</h2>
          <p>Een nieuwe tekst, een extra pagina of een aanpassing vraag je via WhatsApp. Geen mailcontact. Je stuurt een bericht, ik lees het zelf, en je hoeft niet dagen te wachten.</p>
          <a className="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag iets laten aanpassen." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20iets%20laten%20aanpassen." target="_blank" rel="noopener noreferrer">Vraag een wijziging aan</a>
        </div>
      </section>

      <section className="section" id="diensten">
        <div className="section-head">
          <h2>Van appje tot livegang</h2>
          <a className="quiet-link" href="/diensten/">Alle diensten →</a>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-copy">
              <h3>Stuur een bericht</h3>
              <p>Vertel kort wat je zoekt. Ik denk mee over de volgende stap.</p>
            </div>
          </article>
          <article className="feature-card">
            <div className="feature-copy">
              <h3>Ik ontwerp en bouw</h3>
              <p>Je praat met degene die het werk maakt. Geen tussenpersoon.</p>
            </div>
          </article>
          <article className="feature-card">
            <div className="feature-copy">
              <h3>Livegang en nazorg</h3>
              <p>Ik zet het online en blijf bereikbaar voor aanpassingen.</p>
            </div>
          </article>
          <article className="feature-card">
            <div className="feature-copy">
              <h3>Heldere prijzen</h3>
              <p>Website vanaf €500. Custom software vanaf €750.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="pricing" id="prijzen">
        <div className="pricing-intro">
          <h2>Heldere prijzen</h2>
          <p>Een website vanaf €500. Custom software vanaf €750. Grotere wensen stemmen we eerst samen af.</p>
        </div>
        <div className="price-shell">
          <div className="price-grid">
            <article className="price-card">
              <div className="price-top">
                <h3>Website</h3>
                <p className="price-lead">Een complete site die uitlegt wat je doet.</p>
                <p className="price"><strong>€500</strong> <span>vanaf</span></p>
                <p className="price-note">Pagina’s, inhoud en wensen stemmen we samen af.</p>
              </div>
              <ul className="price-list">
                <li>Ontwerp op maat</li>
                <li>Werkt op telefoon en desktop</li>
                <li>Duidelijke teksten</li>
                <li>Livegang inbegrepen</li>
              </ul>
              <a className="btn btn-light btn-block" data-whatsapp data-message="Hoi Jordi, ik wil graag een website laten maken." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20laten%20maken." target="_blank" rel="noopener noreferrer">Vraag een website aan</a>
            </article>
            <article className="price-card price-card-featured">
              <div className="price-top">
                <h3>Software</h3>
                <p className="price-lead">Een programma op maat voor jouw werkwijze.</p>
                <p className="price"><strong>€750</strong> <span>vanaf</span></p>
                <p className="price-note">Grotere tools stemmen we eerst samen af.</p>
              </div>
              <ul className="price-list">
                <li>Overzicht en tools op maat</li>
                <li>Persoonlijk contact</li>
                <li>Livegang inbegrepen</li>
                <li>Nazorg na oplevering</li>
              </ul>
              <a className="btn btn-blue btn-block" data-whatsapp data-message="Hoi Jordi, ik wil graag custom software laten maken." href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20custom%20software%20laten%20maken." target="_blank" rel="noopener noreferrer">Vraag software aan</a>
            </article>
          </div>
        </div>
        <div className="price-links">
          <a href="/werk/"><span>Werk</span> Janssen en Aetherfield <span aria-hidden="true">→</span></a>
          <a href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20of%20software%20laten%20maken." data-whatsapp target="_blank" rel="noopener noreferrer"><span>Contact</span> via WhatsApp <span aria-hidden="true">→</span></a>
        </div>
        <p className="price-more"><a className="btn btn-light btn-sm" href="/vragen/">Bekijk de vragen</a></p>
      </section>

      <section className="home-copy">
        <h2>Websites en software laten maken</h2>
        <p>
          Ik ben Jordi van den Heuvel. Ik maak websites en custom software voor ondernemers in Noord-Limburg, onder meer in Venlo, Venray, Horst en Peel en Maas.
          Een website begint bij €500. Een programma op maat begint bij €750. Het exacte bedrag hangt af van pagina’s, inhoud en wat de site of tool moet kunnen.
          Zoek je gericht op <a href="/website-maken-venlo/">website maken in Venlo</a>, dan staat daar de pagina voor die stad. De andere gemeenten staan op <a href="/noord-limburg/">Noord-Limburg</a>.
        </p>
        <p>
          Wil je vooral uitleggen wat je doet, wie je bent en hoe iemand contact opneemt, dan past een
          <a href="/website-laten-maken/">website laten maken</a>.
          Moet het werk een overzicht, een invoer of een vaste werkwijze ondersteunen, dan past
          <a href="/custom-software/">custom software</a>.
          Twijfel je, lees dan
          <a href="/blog/website-of-custom-software/">website of custom software</a>.
        </p>
        <p>
          Het contact loopt via WhatsApp. Je stuurt een kort bericht, ik reageer zelf, en daarna stemmen we af wat er gebouwd wordt.
          Hoe dat gesprek loopt, staat op de pagina over de
          <a href="/werkwijze/">werkwijze</a>.
          Wat een website kan kosten, staat in het artikel
          <a href="/blog/wat-kost-een-website/">wat kost een website</a>.
        </p>
        <p>
          Op deze site staan twee ontwerpen: de
          <a href="/werk/janssen-voetbalschool/">website van Janssen Voetbalschool</a>
          en de
          <a href="/werk/aetherfield/">website van Aetherfield</a>.
          Ik studeer Entrepreneurship &amp; Business Innovation. Meer over wie het werk maakt, staat op
          <a href="/over/">de pagina over mij</a>.
          Praktische antwoorden staan bij de
          <a href="/vragen/">veelgestelde vragen</a>.
        </p>
      </section>

      <section className="faq" id="vragen">
        <div className="faq-intro">
          <h2>Goede vragen</h2>
          <p>Prijzen, werkwijze en contact</p>
          <a className="btn btn-light btn-sm" href="/vragen/">Alle vragen</a>
        </div>
        <div className="faq-list">
          <details open>
            <summary>Hoe neem ik contact op?</summary>
            <p>Via WhatsApp. Voor een nieuw project, een vraag of een aanpassing stuur je me een bericht. Ik reageer persoonlijk.</p>
          </details>
          <details>
            <summary>Wat heb je van mij nodig om te starten?</summary>
            <p>Een korte uitleg van wat je doet, voor wie het is, en wat de site of tool moet kunnen. Beeld en teksten kunnen we daarna samen aanvullen.</p>
          </details>
          <details>
            <summary>Wat kost een website?</summary>
            <p>Een website begint bij €500. Wat het precies wordt, hangt af van de pagina’s, inhoud en wensen. Dat stemmen we samen af.</p>
          </details>
          <details>
            <summary>Wat kost custom software?</summary>
            <p>Een custom softwareprogramma begint bij €750. Grotere of complexere tools bespreken we eerst, daarna krijg je een heldere prijs.</p>
          </details>
          <details>
            <summary>Kan ik later nog dingen laten aanpassen?</summary>
            <p>Ja. Nieuwe tekst, een extra pagina of een functie erbij. Dat vraag je via WhatsApp, niet via mail. Je hoeft niet dagen te wachten.</p>
          </details>
          <details>
            <summary>Wie maakt het werk?</summary>
            <p>Ik. Je praat met degene die ontwerpt en bouwt. Ik studeer Entrepreneurship &amp; Business Innovation.</p>
          </details>
        </div>
      </section>

      <section className="final" id="contact">
        <div className="final-panel">
          <h2>Klaar om te starten?</h2>
          <p>Een website, software, of allebei. App 06 12 42 53 90, dan denk ik mee.</p>
          <div className="hero-actions">
            <a className="btn btn-dark" data-whatsapp href="https://wa.me/31612425390?text=Hoi%20Jordi%2C%20ik%20wil%20graag%20een%20website%20of%20software%20laten%20maken." target="_blank" rel="noopener noreferrer">App via WhatsApp</a>
            <a className="btn btn-light" href="#aanpak">Bekijk de aanpak</a>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
