#!/usr/bin/env python3
"""Write every public page, plus robots, sitemap and llms.txt."""

from __future__ import annotations

from build_seo_site import (
    BASE,
    ROOT,
    TODAY,
    graph,
    href,
    inner,
    webpage,
    write_page,
)

HOME_TITLE = "Website maken in Noord-Limburg | Jordi"
HOME_DESC = (
    "Website laten maken in Venlo en Noord-Limburg, vanaf €500. "
    "Custom software vanaf €750. Lees de aanpak en app Jordi als je wilt starten."
)


def homepage() -> None:
    canonical = BASE + "/"
    schema = graph(
        [
            webpage(canonical, HOME_TITLE, HOME_DESC, {"@type": "WebPage"}),
            {
                "@type": "Service",
                "@id": BASE + "/#website-service",
                "name": "Website laten maken",
                "serviceType": "Website",
                "provider": {"@id": BASE + "/#person"},
                "areaServed": [
                    {"@type": "AdministrativeArea", "name": "Noord-Limburg"},
                    {"@type": "City", "name": "Venlo"},
                ],
                "url": BASE + "/website-laten-maken/",
                "offers": {
                    "@type": "Offer",
                    "priceCurrency": "EUR",
                    "price": "500",
                    "priceSpecification": {
                        "@type": "PriceSpecification",
                        "minPrice": "500",
                        "priceCurrency": "EUR",
                    },
                },
            },
        ]
    )
    page = {
        "depth": 0,
        "current": "",
        "title": HOME_TITLE,
        "description": HOME_DESC,
        "canonical": canonical,
        "schema": schema,
    }
    body = f"""    <main id="inhoud">
      <section class="hero" id="top">
        <div class="hero-panel">
          <h1>Websites en software<br />voor groeiende ondernemers</h1>
          <p>
            Ik ontwerp en bouw het zelf. Website vanaf €500, custom software vanaf €750.
            Je appt mij, en we gaan live.
          </p>
          <div class="hero-actions">
            <a class="btn btn-dark" href="#aanpak">Bekijk de aanpak</a>
            <a class="btn btn-light" data-whatsapp href="contact/">App via WhatsApp</a>
          </div>
          <p class="hero-note">Persoonlijk contact, van het eerste bericht tot de livegang.</p>
        </div>
      </section>

      <section class="section" id="aanpak">
        <div class="section-head">
          <h2>Aanpak</h2>
          <a class="quiet-link" href="werk/">Bekijk het werk →</a>
        </div>
        <article class="split">
          <a href="werk/janssen-voetbalschool/">
            <img src="assets/work/janssen-board.png?v=5" alt="Ontwerpbord van de website Janssen Voetbalschool" width="642" height="564" />
          </a>
          <div class="split-copy">
            <h3>Eerst zien wat er komt</h3>
            <p>Je krijgt het ontwerp te zien voordat de site live gaat. Op dit bord van Janssen Voetbalschool staan de pagina’s naast elkaar, zodat de opbouw in één oogopslag duidelijk is.</p>
            <a class="quiet-link" href="werk/janssen-voetbalschool/">Case bekijken →</a>
          </div>
        </article>
        <article class="split split-flip">
          <div class="split-copy">
            <h3>Daarna bouwen en nalopen</h3>
            <p>Als de indeling klopt, bouw ik de site en lopen we hem na op telefoon en desktop. Het bord van Aetherfield laat de stijl en de pagina’s van dat ontwerp zien.</p>
            <a class="quiet-link" href="werk/aetherfield/">Case bekijken →</a>
          </div>
          <a href="werk/aetherfield/">
            <img src="assets/work/aetherfield-board.png?v=5" alt="Ontwerpbord van de website Aetherfield" width="1106" height="592" />
          </a>
        </article>
      </section>

      <section class="section change-section" id="wijzigingen">
        <div class="change-panel">
          <h2>Wijzigingen via WhatsApp</h2>
          <p>Een nieuwe tekst, een extra pagina of een aanpassing vraag je via WhatsApp. Geen mailcontact. Je stuurt een bericht, ik lees het zelf, en je hoeft niet dagen te wachten.</p>
          <a class="btn btn-dark" data-whatsapp data-message="Hoi Jordi, ik wil graag iets laten aanpassen." href="contact/">Vraag een wijziging aan</a>
        </div>
      </section>

      <section class="section" id="diensten">
        <div class="section-head">
          <h2>Van appje tot livegang</h2>
          <a class="quiet-link" href="diensten/">Alle diensten →</a>
        </div>

        <div class="feature-grid">
          <article class="feature-card">
            <div class="feature-visual feature-chat">
              <div class="chat-window">
                <p class="chat-kicker">WhatsApp</p>
                <p class="chat-bubble">Hoi Jordi, ik wil een website.</p>
                <p class="chat-reply">Ik lees het en reageer zelf.</p>
              </div>
            </div>
            <div class="feature-copy">
              <h3>Stuur een bericht</h3>
              <p>Vertel kort wat je zoekt. Ik denk mee over de volgende stap.</p>
            </div>
          </article>

          <article class="feature-card">
            <div class="feature-visual feature-browser">
              <img class="feature-board" src="assets/work/janssen-board.png?v=5" alt="Ontwerpbord van de website Janssen Voetbalschool" width="642" height="564" loading="lazy" />
            </div>
            <div class="feature-copy">
              <h3>Ik ontwerp en bouw</h3>
              <p>Je praat met degene die het werk maakt. Geen tussenpersoon.</p>
            </div>
          </article>

          <article class="feature-card">
            <div class="feature-visual feature-status">
              <div class="status-card">
                <p><span></span> Ontwerp klaar</p>
                <p><span></span> Gebouwd en nagelopen</p>
                <p><span></span> Live gezet</p>
                <p class="is-wait"><span></span> Bereikbaar voor aanpassingen</p>
              </div>
            </div>
            <div class="feature-copy">
              <h3>Livegang en nazorg</h3>
              <p>Ik zet het online en blijf bereikbaar voor aanpassingen.</p>
            </div>
          </article>

          <article class="feature-card">
            <div class="feature-visual feature-icons">
              <span>Website</span>
              <span>Software</span>
              <span>€500</span>
              <span>€750</span>
              <span>1:1</span>
              <span>WhatsApp</span>
            </div>
            <div class="feature-copy">
              <h3>Heldere prijzen</h3>
              <p>Website vanaf €500. Custom software vanaf €750.</p>
            </div>
          </article>
        </div>
      </section>

      <section class="pricing" id="prijzen">
        <div class="pricing-intro">
          <h2>Heldere prijzen</h2>
          <p>Een website vanaf €500. Custom software vanaf €750. Grotere wensen stemmen we eerst samen af.</p>
        </div>

        <div class="price-shell">
          <div class="price-grid">
            <article class="price-card">
              <div class="price-top">
                <h3>Website</h3>
                <p class="price-lead">Een complete site die uitlegt wat je doet.</p>
                <p class="price"><strong>€500</strong> <span>vanaf</span></p>
                <p class="price-note">Pagina’s, inhoud en wensen stemmen we samen af.</p>
              </div>
              <ul class="price-list">
                <li>Ontwerp op maat</li>
                <li>Werkt op telefoon en desktop</li>
                <li>Duidelijke teksten</li>
                <li>Livegang inbegrepen</li>
              </ul>
              <a class="btn btn-light btn-block" data-whatsapp data-message="Hoi Jordi, ik wil graag een website laten maken." href="contact/">Vraag een website aan</a>
            </article>

            <article class="price-card price-card-featured">
              <div class="price-top">
                <h3>Software</h3>
                <p class="price-lead">Een programma op maat voor jouw werkwijze.</p>
                <p class="price"><strong>€750</strong> <span>vanaf</span></p>
                <p class="price-note">Grotere tools stemmen we eerst samen af.</p>
              </div>
              <ul class="price-list">
                <li>Overzicht en tools op maat</li>
                <li>Persoonlijk contact</li>
                <li>Livegang inbegrepen</li>
                <li>Nazorg na oplevering</li>
              </ul>
              <a class="btn btn-blue btn-block" data-whatsapp data-message="Hoi Jordi, ik wil graag custom software laten maken." href="contact/">Vraag software aan · €750</a>
            </article>
          </div>
        </div>

        <div class="price-links">
          <a href="werk/"><span>Werk</span> Janssen en Aetherfield <span aria-hidden="true">→</span></a>
          <a href="contact/" data-whatsapp><span>Contact</span> via WhatsApp <span aria-hidden="true">→</span></a>
        </div>
        <p class="price-more"><a class="btn btn-light btn-sm" href="vragen/">Bekijk de vragen</a></p>
      </section>

      <section class="home-copy">
        <h2>Websites en software laten maken</h2>
          <p>
            Ik ben Jordi van den Heuvel. Ik maak websites en custom software voor ondernemers in Noord-Limburg, onder meer in Venlo, Venray, Horst en Peel en Maas.
            Een website begint bij €500. Een programma op maat begint bij €750. Het exacte bedrag hangt af van pagina’s, inhoud en wat de site of tool moet kunnen.
            Zoek je gericht op <a href="website-maken-venlo/">website maken in Venlo</a>, dan staat daar de pagina voor die stad. De andere gemeenten staan op <a href="noord-limburg/">Noord-Limburg</a>.
          </p>
        <p>
          Wil je vooral uitleggen wat je doet, wie je bent en hoe iemand contact opneemt, dan past een
          <a href="website-laten-maken/">website laten maken</a>.
          Moet het werk een overzicht, een invoer of een vaste werkwijze ondersteunen, dan past
          <a href="custom-software/">custom software</a>.
          Twijfel je, lees dan
          <a href="blog/website-of-custom-software/">website of custom software</a>.
        </p>
        <p>
          Het contact loopt via WhatsApp. Je stuurt een kort bericht, ik reageer zelf, en daarna stemmen we af wat er gebouwd wordt.
          Hoe dat gesprek loopt, staat op de pagina over de
          <a href="werkwijze/">werkwijze</a>.
          Wat een website kan kosten, staat in het artikel
          <a href="blog/wat-kost-een-website/">wat kost een website</a>.
        </p>
        <p>
          Op deze site staan twee ontwerpen: de
          <a href="werk/janssen-voetbalschool/">website van Janssen Voetbalschool</a>
          en de
          <a href="werk/aetherfield/">website van Aetherfield</a>.
          Ik studeer Entrepreneurship &amp; Business Innovation. Meer over wie het werk maakt, staat op
          <a href="over/">de pagina over mij</a>.
          Praktische antwoorden staan bij de
          <a href="vragen/">veelgestelde vragen</a>.
        </p>
      </section>

      <section class="faq" id="vragen">
        <div class="faq-intro">
          <h2>Goede vragen</h2>
          <p>Prijzen, werkwijze en contact</p>
          <a class="btn btn-light btn-sm" href="vragen/">Alle vragen</a>
        </div>
        <div class="faq-list">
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

      <section class="final" id="contact">
        <div class="final-panel">
          <h2>Klaar om te starten?</h2>
          <p>Een website, software, of allebei. App 06 12 42 53 90, dan denk ik mee.</p>
          <div class="hero-actions">
            <a class="btn btn-dark" data-whatsapp href="contact/">App via WhatsApp</a>
            <a class="btn btn-light" href="#aanpak">Bekijk de aanpak</a>
          </div>
        </div>
      </section>
    </main>
"""
    write_page("index.html", page, body)


def L(depth: int, path: str, text: str) -> str:
    return f'<a href="{href(depth, path)}">{text}</a>'
