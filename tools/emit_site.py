#!/usr/bin/env python3
"""Generate the public SEO site."""

from __future__ import annotations

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import local_pages
import page_bodies
from build_seo_site import BASE, ROOT, TODAY, graph, href, inner, webpage
from generate_pages import homepage

LINKEDIN = "https://www.linkedin.com/in/jordi-van-den-heuvel-958680257"

EXTRA = {
    "WEBSITE": """
        <h2>Websites voor Noord-Limburg</h2>
        <p>De doelgroep is Noord-Limburg. Dat zijn de gemeenten Venlo, Peel en Maas, Venray, Horst aan de Maas, Gennep, Beesel, Bergen en Mook en Middelaar. Ik woon en werk vanuit Venlo. Op {regio} staan die gemeenten bij elkaar. Wie zoekt op website maken in Venlo, vindt de uitleg op {venlo}.</p>
        <p>Een site voor een bedrijf in deze regio moet de plaats noemen als klanten daarop zoeken. Een praktijk in Tegelen, een winkel in Panningen of een bedrijf in Molenhoek heeft een andere plaatsnaam nodig. Die naam komt op de site alleen als jij bevestigt dat het klopt. De vanafprijs verandert niet per gemeente.</p>
        <p>Je bereikt me via WhatsApp op 06 12 42 53 90. Rechtsonder op elke pagina staat dezelfde knop. LinkedIn staat in de footer.</p>
""",
    "SOFTWARE": """
        <h2>Software voor bedrijven in Noord-Limburg</h2>
        <p>Een tool op maat kan net zo goed voor een bedrijf in Venray of Horst zijn als voor een bedrijf in Venlo. Het contact blijft WhatsApp, op 06 12 42 53 90. De plaats doet ertoe als de tool moet laten zien waar het werk gebeurt, of als gebruikers uit een bepaalde kern komen. De vanafprijs van €750 verandert niet per gemeente.</p>
        <p>Het overzicht van de regio staat op {regio}. De pagina voor Venlo staat op {venlo}. Als je nog niet weet of je een tool of een website nodig hebt, beschrijf dan wat er nu misgaat. Dan zeg ik welke dienst past.</p>
""",
    "PRIJZEN": """
        <h2>Dezelfde vanafprijs in de hele regio</h2>
        <p>Of je nu in Venlo, Venray, Panningen of Gennep zit: een website begint bij €500 en custom software bij €750. Ik reken geen ander startbedrag per gemeente. Wat de prijs verandert, is de omvang van het werk. Het overzicht van de gemeenten staat op {regio}.</p>
        <p>Vragen over de prijs stel je via WhatsApp, op 06 12 42 53 90. Zet erbij wat je wilt laten maken en in welke plaats je zit. Dan kan ik zeggen of de vanafprijs past.</p>
""",
    "WERKWIJZE": """
        <h2>Contact vanuit Noord-Limburg</h2>
        <p>Of je nu in Venlo, Blerick, Venray of een kleinere kern zit, het traject begint met een WhatsApp naar 06 12 42 53 90. Ik reageer zelf. Een bezoekadres staat niet op de site. Als een project daarom vraagt, spreken we een moment af. De start blijft een bericht.</p>
        <p>Noem in dat bericht de plaats, als die op de site moet komen. Een verkeerde kern of een werkgebied dat te groot is, corrigeren we voordat de site live gaat. Het regio-overzicht staat op {regio}.</p>
        <p>Tijdens het maken kun je laten weten wat nog niet klopt. Na livegang blijft hetzelfde nummer bereikbaar voor een aanpassing. LinkedIn staat in de footer, voor wie het profiel wil bekijken. Voor het werk zelf is WhatsApp het kanaal.</p>
""",
    "OVER": """
        <h2>Venlo en Noord-Limburg</h2>
        <p>Ik woon en werk vanuit Venlo. De doelgroep van dit werk is Noord-Limburg: van Mook en Middelaar tot Beesel, en van Venray tot de Maasdorpen. De gemeenten staan op {regio}. Ik publiceer geen kantooradres. Contact gaat via WhatsApp op 06 12 42 53 90.</p>
        <p>Mijn LinkedIn is <a href="https://www.linkedin.com/in/jordi-van-den-heuvel-958680257" target="_blank" rel="noopener noreferrer">linkedin.com/in/jordi-van-den-heuvel-958680257</a>. Daar staat dat ik Entrepreneurship and Business Innovation studeer aan Tilburg University. Op deze site gaat het om het maken van websites en software, niet om andere banen.</p>
""",
    "CONTACT": """
        <h2>Nummer en LinkedIn</h2>
        <p>WhatsApp: <a data-whatsapp href="{contact_href}">06 12 42 53 90</a>. Je kunt ook de knop rechtsonder gebruiken. LinkedIn: <a href="https://www.linkedin.com/in/jordi-van-den-heuvel-958680257" target="_blank" rel="noopener noreferrer">Jordi van den Heuvel</a>.</p>
        <p>Ik werk vanuit Venlo, voor ondernemers in Noord-Limburg. Noem je plaats in het bericht als die op de site moet komen. Het overzicht staat op {regio}.</p>
""",
    "VRAGEN": """
        <h2>Werk je alleen in Venlo?</h2>
        <p>Nee. Ik zit in Venlo, en ik maak websites en software voor ondernemers in heel Noord-Limburg. De gemeenten staan op {regio}. De pagina voor Venlo staat op {venlo}.</p>
        <h2>Wat is je WhatsApp-nummer?</h2>
        <p>06 12 42 53 90. De knoppen op de site openen dat nummer. Rechtsonder staat een vaste WhatsApp-knop.</p>
        <h2>Waar staat je LinkedIn?</h2>
        <p>In de footer van elke pagina, en op {contact}. Het profiel is <a href="https://www.linkedin.com/in/jordi-van-den-heuvel-958680257" target="_blank" rel="noopener noreferrer">Jordi van den Heuvel op LinkedIn</a>.</p>
""",
    "WERK": """
        <h2>Voorbeelden, geen lokale klantcases</h2>
        <p>De twee ontwerpen op deze pagina zijn geen projecten die ik aan een gemeente in Noord-Limburg koppel. Ze laten zien hoe een website is opgebouwd. Wil je een site voor een bedrijf in Venlo of een andere gemeente, dan krijgt die site een eigen indeling. Het regio-overzicht staat op {regio}. De dienst staat op {website}.</p>
        <p>Vragen over een vergelijkbaar project stel je via WhatsApp op 06 12 42 53 90. Stuur gerust een link naar een site die je goed vindt, en zeg wat jouw site moet uitleggen.</p>
""",
    "JANSSEN": """
        <h2>Wat dit betekent voor een site in Noord-Limburg</h2>
        <p>Een club, een school of een vereniging in Venlo, Venray of een andere gemeente heeft vaak dezelfde vraag als dit voorbeeld: bezoekers moeten snel zien wat er gebeurt, waar het is, en hoe ze contact opnemen. De indeling volgt dat aanbod. Deze landingpagina is geen bewijs van een project in een bepaalde gemeente. Ze is een ontwerpvoorbeeld.</p>
        <p>Wil je zo’n opbouw voor je eigen organisatie, app dan 06 12 42 53 90 en zeg in welke plaats je zit. Het regio-overzicht staat op {regio}.</p>
""",
    "AETHER": """
        <h2>Wat dit betekent voor een site in Noord-Limburg</h2>
        <p>Een site met veel beeld vraagt om een vaste stijl, of het bedrijf nu in Venlo zit of in een kleinere kern. Deze landingpagina laat zo’n stijl zien. Ze is geen lokaal klantverhaal uit Noord-Limburg. Jouw site krijgt beeld en tekst die bij jouw aanbod horen.</p>
        <p>Wil je een site in deze orde van rust, app dan 06 12 42 53 90. Zeg wat je doet en in welke plaats je zit. De gemeenten staan op {regio}.</p>
""",
    "DIENSTEN": """
        <h2>Voor ondernemers in Noord-Limburg</h2>
        <p>Beide diensten zijn bedoeld voor ondernemers in Noord-Limburg. Ik zit in Venlo. Een website begint bij €500, custom software bij €750, in elke gemeente van de regio. Het overzicht staat op {regio}. De pagina voor wie zoekt op website maken in Venlo staat op {venlo}.</p>
        <p>Contact gaat via WhatsApp op 06 12 42 53 90. Rechtsonder op het scherm staat een vaste knop. LinkedIn staat in de footer. Kies {website} als mensen vooral moeten lezen wat je doet. Kies {software} als het werk een eigen tool nodig heeft.</p>
        <p>Twijfel je tussen de twee, beschrijf dan wat er nu misgaat. “Mensen vinden niet wat ik doe” wijst naar een website. “Ik raak mijn overzicht kwijt” wijst naar software. Je hoeft de juiste naam niet te kennen voordat je appt. De uitleg van het verschil staat in {verschil}.</p>
""",
    "BLOG": """
        <p>De artikelen zijn geschreven voor ondernemers die een website of software laten maken, ook als ze zoeken vanuit Venlo of een andere plaats in Noord-Limburg. De gemeenten staan op {regio}. Een vraag over jouw eigen situatie stel je via WhatsApp op 06 12 42 53 90.</p>
        <p>Lees {kosten} als je wilt weten wat de vanafprijs van een website betekent. Lees {verschil} als je twijfelt tussen een site en een tool. Lees {whatsapp} als je wilt weten wat je in het eerste bericht zet. De korte antwoorden staan bij de {vragen}.</p>
        <p>De artikelen zijn geen vervanging van een gesprek. Ze leggen uit hoe de vanafprijs werkt, hoe je kiest tussen een site en een tool, en hoe het eerste bericht eruit kan zien. Jouw project blijft een eigen afspraak. Als een artikel een vraag openlaat, app dan 06 12 42 53 90. Ik lees het bericht en reageer zelf.</p>
""",
}


def links(depth: int) -> dict[str, str]:
    def a(path: str, text: str) -> str:
        return f'<a href="{href(depth, path)}">{text}</a>'

    return {
        "website": a("website-laten-maken/", "website laten maken"),
        "software": a("custom-software/", "custom software"),
        "prijzen": a("prijzen/", "de prijzen"),
        "werkwijze": a("werkwijze/", "de werkwijze"),
        "over": a("over/", "de pagina over mij"),
        "contact": a("contact/", "de contactpagina"),
        "vragen": a("vragen/", "veelgestelde vragen"),
        "werk": a("werk/", "de werkpagina"),
        "blog": a("blog/", "de blog"),
        "privacy": a("privacy.html", "de privacypagina"),
        "kosten": a("blog/wat-kost-een-website/", "wat een website kost"),
        "verschil": a("blog/website-of-custom-software/", "website of custom software"),
        "whatsapp": a("blog/website-via-whatsapp/", "een website laten maken via WhatsApp"),
        "janssen": a("werk/janssen-voetbalschool/", "case Janssen Voetbalschool"),
        "aether": a("werk/aetherfield/", "case Aetherfield"),
        "regio": a("noord-limburg/", "Noord-Limburg"),
        "venlo": a("website-maken-venlo/", "website maken in Venlo"),
        "venray": a("website-maken-venray/", "website maken in Venray"),
        "horst": a("website-maken-horst-aan-de-maas/", "website maken in Horst aan de Maas"),
        "peel": a("website-maken-peel-en-maas/", "website maken in Peel en Maas"),
        "beesel": a("website-maken-beesel/", "website maken in Beesel"),
        "bergen": a("website-maken-bergen/", "website maken in Bergen"),
        "gennep": a("website-maken-gennep/", "website maken in Gennep"),
        "mook": a("website-maken-mook-en-middelaar/", "website maken in Mook en Middelaar"),
        "kosten_href": href(depth, "blog/wat-kost-een-website/"),
        "verschil_href": href(depth, "blog/website-of-custom-software/"),
        "whatsapp_href": href(depth, "blog/website-via-whatsapp/"),
        "contact_href": href(depth, "contact/"),
    }


def fill(template: str, depth: int) -> str:
    return template.format(**links(depth))


def service_schema(name: str, url: str, price: str, area: str) -> dict:
    return {
        "@type": "Service",
        "name": name,
        "provider": {"@id": BASE + "/#person"},
        "areaServed": {"@type": "AdministrativeArea", "name": area},
        "url": url,
        "offers": {
            "@type": "Offer",
            "priceCurrency": "EUR",
            "price": price,
            "priceSpecification": {
                "@type": "PriceSpecification",
                "minPrice": price,
                "priceCurrency": "EUR",
            },
        },
    }


PAGES = []


def add_page(**kwargs):
    PAGES.append(kwargs)


def emit_inner(spec: dict) -> None:
    depth = spec["depth"]
    body = fill(spec["body"], depth)
    inner(
        rel=spec["rel"],
        depth=depth,
        current=spec["current"],
        title=spec["title"],
        description=spec["description"],
        canonical=BASE + spec["path"],
        h1=spec["h1"],
        lead=spec["lead"],
        body=body,
        crumbs_items=spec["crumbs"],
        schema_nodes=spec["schema"],
        cta_title=spec.get("cta_title", "App me over je project"),
        cta_text=spec.get("cta_text", "Stuur een WhatsApp naar 06 12 42 53 90. Ik lees het zelf."),
        cta_message=spec.get("cta_message", "Hoi Jordi, ik wil graag een website of software laten maken."),
        og_type=spec.get("og_type", "website"),
        meta_line=spec.get("meta_line", ""),
        image=spec.get("image"),
        wide=spec.get("wide", False),
    )


def build_specs() -> list[dict]:
    specs = []

    def page(**kwargs):
        specs.append(kwargs)

    page(
        rel="website-laten-maken/index.html",
        path="/website-laten-maken/",
        depth=1,
        current="diensten/",
        title="Website laten maken vanaf €500 | Jordi",
        description="Laat een website maken met ontwerp op maat, voor telefoon en desktop. Vanaf €500, livegang inbegrepen. Lees wat erbij hoort en app als je wilt starten.",
        h1="Website laten maken",
        lead="Een complete site die uitlegt wat je doet. Ontwerp op maat, vanaf €500.",
        body=page_bodies.WEBSITE + EXTRA["WEBSITE"],
        crumbs=[("website-laten-maken/", "Website laten maken")],
        schema=[
            webpage(BASE + "/website-laten-maken/", "Website laten maken", "Website laten maken vanaf €500."),
            service_schema("Website laten maken", BASE + "/website-laten-maken/", "500", "Noord-Limburg"),
        ],
        cta_message="Hoi Jordi, ik wil graag een website laten maken.",
    )
    page(
        rel="custom-software/index.html",
        path="/custom-software/",
        depth=1,
        current="diensten/",
        title="Custom software laten maken | Jordi",
        description="Laat een programma op maat maken voor jouw werkwijze, vanaf €750. Grotere tools spreken we eerst af. Stuur een WhatsApp met wat er nu misgaat.",
        h1="Custom software laten maken",
        lead="Een programma op maat, als een gewone website niet genoeg is. Vanaf €750.",
        body=page_bodies.SOFTWARE + EXTRA["SOFTWARE"],
        crumbs=[("custom-software/", "Custom software")],
        schema=[
            webpage(BASE + "/custom-software/", "Custom software laten maken", "Custom software vanaf €750."),
            service_schema("Custom software", BASE + "/custom-software/", "750", "Noord-Limburg"),
        ],
        cta_message="Hoi Jordi, ik wil graag custom software laten maken.",
    )
    page(
        rel="diensten/index.html",
        path="/diensten/",
        depth=1,
        current="diensten/",
        title="Diensten: websites en software | Jordi",
        description="Twee diensten: websites vanaf €500 en custom software vanaf €750. Lees welke past bij jouw vraag en app Jordi als je wilt beginnen.",
        h1="Websites en software",
        lead="Twee diensten, allebei zelf gemaakt. Kies wat bij de vraag past.",
        body=page_bodies.DIENSTEN + EXTRA["DIENSTEN"],
        crumbs=[("diensten/", "Diensten")],
        schema=[webpage(BASE + "/diensten/", "Diensten", "Websites en custom software.")],
    )
    page(
        rel="prijzen/index.html",
        path="/prijzen/",
        depth=1,
        current="prijzen/",
        title="Prijzen voor websites en software | Jordi",
        description="Website vanaf €500, custom software vanaf €750. Lees wat de vanafprijs dekt en wat we eerst afspreken. Vraag daarna een prijs voor jouw project.",
        h1="Prijzen",
        lead="Vanafprijzen, geen vast pakket. Het bedrag volgt de omvang van het werk.",
        body=page_bodies.PRIJZEN + EXTRA["PRIJZEN"],
        crumbs=[("prijzen/", "Prijzen")],
        schema=[webpage(BASE + "/prijzen/", "Prijzen", "Vanafprijzen voor websites en software.")],
    )
    page(
        rel="werkwijze/index.html",
        path="/werkwijze/",
        depth=1,
        current="",
        title="Werkwijze van app tot livegang | Jordi",
        description="Van het eerste WhatsApp-bericht tot livegang: zo loopt een project. Lees de stappen en stuur een bericht als je wilt beginnen.",
        h1="Werkwijze",
        lead="Persoonlijk contact, van het eerste bericht tot de aanpassing na livegang.",
        body=page_bodies.WERKWIJZE + EXTRA["WERKWIJZE"],
        crumbs=[("werkwijze/", "Werkwijze")],
        schema=[webpage(BASE + "/werkwijze/", "Werkwijze", "Hoe een project loopt.")],
    )
    page(
        rel="over/index.html",
        path="/over/",
        depth=1,
        current="",
        title="Over mij: websites en software | Jordi",
        description="Jordi van den Heuvel uit Venlo maakt websites en software voor Noord-Limburg. Lees wie het werk doet en app als je een project wilt bespreken.",
        h1="Over Jordi van den Heuvel",
        lead="Ik ontwerp en bouw het zelf. Je praat met degene die het werk maakt.",
        body=page_bodies.OVER + EXTRA["OVER"],
        crumbs=[("over/", "Over")],
        schema=[
            {
                "@type": "ProfilePage",
                "@id": BASE + "/over/#profile",
                "url": BASE + "/over/",
                "name": "Over Jordi van den Heuvel",
                "mainEntity": {"@id": BASE + "/#person"},
            }
        ],
    )
    page(
        rel="contact/index.html",
        path="/contact/",
        depth=1,
        current="",
        title="Contact via WhatsApp voor een project | Jordi",
        description="App 06 12 42 53 90 voor een website of software. Lees wat je in het eerste bericht zet en stuur daarna je vraag via WhatsApp.",
        h1="Contact",
        lead="WhatsApp is het kanaal. Het nummer is 06 12 42 53 90.",
        body=page_bodies.CONTACT + EXTRA["CONTACT"],
        crumbs=[("contact/", "Contact")],
        schema=[
            {
                "@type": "ContactPage",
                "@id": BASE + "/contact/#contact",
                "url": BASE + "/contact/",
                "name": "Contact",
            }
        ],
        cta_title="Stuur het eerste bericht",
    )
    page(
        rel="vragen/index.html",
        path="/vragen/",
        depth=1,
        current="",
        title="Vragen over websites en software | Jordi",
        description="Antwoorden over prijzen, werkwijze, WhatsApp en Noord-Limburg. Lees de vragen en app 06 12 42 53 90 als jouw vraag er niet tussen staat.",
        h1="Veelgestelde vragen",
        lead="Prijzen, werkwijze, contact en het werkgebied.",
        body=page_bodies.VRAGEN + EXTRA["VRAGEN"],
        crumbs=[("vragen/", "Vragen")],
        schema=[webpage(BASE + "/vragen/", "Veelgestelde vragen", "Vragen over websites en software.")],
    )
    page(
        rel="werk/index.html",
        path="/werk/",
        depth=1,
        current="werk/",
        title="Werk en ontwerpen van websites | Jordi",
        description="Bekijk de landingpagina’s van Janssen Voetbalschool en Aetherfield. Lees wat erop staat en open daarna de live site of de case.",
        h1="Werk",
        lead="Twee sites, met de landingpagina en een link naar de live site.",
        body=page_bodies.WERK + EXTRA["WERK"],
        crumbs=[("werk/", "Werk")],
        wide=True,
        schema=[webpage(BASE + "/werk/", "Werk", "Landingpagina’s van websites.")],
    )
    page(
        rel="werk/janssen-voetbalschool/index.html",
        path="/werk/janssen-voetbalschool/",
        depth=2,
        current="werk/",
        title="Janssen Voetbalschool website | Jordi",
        description="Bekijk de landingpagina van Janssen Voetbalschool. Lees wat erop staat en open de live site of vraag een eigen ontwerp aan.",
        h1="Janssen Voetbalschool",
        lead="Een donkere landingpagina rond training, foto’s en de naam Janssen.",
        body=page_bodies.JANSSEN + EXTRA["JANSSEN"],
        crumbs=[("werk/", "Werk"), ("werk/janssen-voetbalschool/", "Janssen Voetbalschool")],
        schema=[webpage(BASE + "/werk/janssen-voetbalschool/", "Janssen Voetbalschool", "Landingpagina van de website Janssen Voetbalschool.")],
        image=BASE + "/assets/work/janssen-landing.jpg",
    )
    page(
        rel="werk/aetherfield/index.html",
        path="/werk/aetherfield/",
        depth=2,
        current="werk/",
        title="Aetherfield website ontwerp | Jordi",
        description="Bekijk de landingpagina van Aetherfield, met de kop en het dashboard. Lees wat er te zien is en open de live site of vraag een eigen ontwerp.",
        h1="Aetherfield",
        lead="Een lichte landingpagina met veel beeld en de naam Aetherfield.",
        body=page_bodies.AETHER + EXTRA["AETHER"],
        crumbs=[("werk/", "Werk"), ("werk/aetherfield/", "Aetherfield")],
        schema=[webpage(BASE + "/werk/aetherfield/", "Aetherfield", "Landingpagina van de website Aetherfield.")],
        image=BASE + "/assets/work/aether-landing.jpg",
    )
    page(
        rel="blog/index.html",
        path="/blog/",
        depth=1,
        current="blog/",
        title="Blog over websites en software | Jordi",
        description="Lees wat een website kost, wanneer software beter past, en wat je appt bij de start. Kies een artikel en stel daarna je eigen vraag.",
        h1="Blog",
        lead="Langere uitleg over prijs, keuze en het eerste bericht.",
        body=page_bodies.BLOG + EXTRA["BLOG"],
        crumbs=[("blog/", "Blog")],
        schema=[webpage(BASE + "/blog/", "Blog", "Artikelen over websites en software.")],
    )

    blogs = [
        (
            "wat-kost-een-website",
            "Wat kost een website laten maken | Jordi",
            "Een website begint bij €500. Lees wat die vanafprijs dekt, wat de prijs later verandert, en vraag daarna wat jouw site kost.",
            "Wat kost een website laten maken?",
            "De vanafprijs is €500. Het bedrag van jouw site volgt de omvang.",
            "blog_kosten.html",
        ),
        (
            "website-of-custom-software",
            "Website of custom software kiezen | Jordi",
            "Een website legt uit, software houdt werk bij. Lees wanneer welke dienst past en app als je nog twijfelt tussen de twee.",
            "Website of custom software?",
            "De keuze hangt af van wat iemand moet kunnen doen.",
            "blog_verschil.html",
        ),
        (
            "website-via-whatsapp",
            "Website laten maken via WhatsApp | Jordi",
            "App 06 12 42 53 90 en zet in het bericht wat je doet en wat de site moet kunnen. Lees wat je meestuurt en wat je nog niet hoeft te hebben.",
            "Een website laten maken via WhatsApp",
            "Het eerste bericht mag kort zijn. Een paar zinnen zijn genoeg om te beginnen.",
            "blog_whatsapp.html",
        ),
    ]
    for slug, title, description, h1, lead, filename in blogs:
        body = (Path(__file__).resolve().parent / filename).read_text(encoding="utf-8")
        url = BASE + f"/blog/{slug}/"
        page(
            rel=f"blog/{slug}/index.html",
            path=f"/blog/{slug}/",
            depth=2,
            current="blog/",
            title=title,
            description=description,
            h1=h1,
            lead=lead,
            body=body,
            crumbs=[("blog/", "Blog"), (f"blog/{slug}/", h1)],
            schema=[
                {
                    "@type": "BlogPosting",
                    "headline": h1,
                    "description": description,
                    "datePublished": TODAY,
                    "dateModified": TODAY,
                    "inLanguage": "nl-NL",
                    "author": {"@id": BASE + "/#person"},
                    "publisher": {"@id": BASE + "/#person"},
                    "mainEntityOfPage": url,
                    "image": BASE + "/assets/photos/hero.jpg",
                }
            ],
            og_type="article",
            meta_line=f'Door <a href="{href(2, "over/")}">Jordi van den Heuvel</a> · 28 december 2026',
        )

    local = [
        ("noord-limburg", "Websites maken in de regio | Jordi", "Websites en software voor ondernemers in de acht gemeenten van Noord-Limburg. Kies je plaats en app 06 12 42 53 90 als je wilt starten.", "Website maken in Noord-Limburg", "Acht gemeenten, één manier van werken. Venlo is de plek waar ik zit.", local_pages.HUB, "Noord-Limburg", True),
        ("website-maken-venlo", "Website maken in Venlo | Jordi", "Website laten maken in Venlo, Blerick, Tegelen en de andere kernen. Vanaf €500. App 06 12 42 53 90 en vertel wat de site moet doen.", "Website maken in Venlo", "Voor Venlo, Blerick, Tegelen en de andere kernen van de gemeente.", local_pages.VENLO, "Venlo", True),
        ("website-maken-venray", "Website maken in Venray | Jordi", "Website laten maken in Venray, Wanssum en de andere kernen. Vanaf €500. Lees wat de site moet doen en app als je wilt beginnen.", "Website maken in Venray", "Voor Venray en de dorpen die bij de gemeente horen.", local_pages.VENRAY, "Venray", False),
        ("website-maken-horst-aan-de-maas", "Website maken Horst aan de Maas | Jordi", "Website laten maken in Horst, Sevenum, Grubbenvorst en de andere kernen. Vanaf €500. App met je plaats en wat de site moet doen.", "Website maken in Horst aan de Maas", "Voor Horst en de andere kernen van de gemeente.", local_pages.HORST, "Horst aan de Maas", False),
        ("website-maken-peel-en-maas", "Website maken in Peel en Maas | Jordi", "Website laten maken in Panningen, Helden, Maasbree en de andere kernen. Vanaf €500. Stuur een WhatsApp met je plaats en je vraag.", "Website maken in Peel en Maas", "Voor Panningen en de andere kernen van Peel en Maas.", local_pages.PEEL, "Peel en Maas", False),
        ("website-maken-beesel", "Website maken in Beesel | Jordi", "Website laten maken in Reuver, Offenbeek en Beesel. Vanaf €500. Lees wat een lokale site moet uitleggen en app je vraag.", "Website maken in Beesel", "Voor Reuver, Offenbeek en Beesel.", local_pages.BEESEL, "Beesel", False),
        ("website-maken-bergen", "Website maken in Bergen, Limburg | Jordi", "Website laten maken in Bergen, Well, Afferden en de andere kernen. Vanaf €500. App met de plaats en wat de site moet doen.", "Website maken in Bergen, Limburg", "Voor Bergen en de andere kernen langs de Maasduinen.", local_pages.BERGEN, "Bergen", False),
        ("website-maken-gennep", "Website maken in Gennep | Jordi", "Website laten maken in Gennep, Heijen, Milsbeek en de andere kernen. Vanaf €500. Stuur een WhatsApp als je wilt beginnen.", "Website maken in Gennep", "Voor Gennep en de kernen van de gemeente.", local_pages.GENNEP, "Gennep", False),
        ("website-maken-mook-en-middelaar", "Website maken Mook en Middelaar | Jordi", "Website laten maken in Mook, Molenhoek, Middelaar en Plasmolen. Vanaf €500. App met je plaats en wat de site moet uitleggen.", "Website maken in Mook en Middelaar", "Voor Mook, Molenhoek, Middelaar en Plasmolen.", local_pages.MOOK, "Mook en Middelaar", False),
    ]
    for slug, title, description, h1, lead, body, area, primary in local:
        path = f"/{slug}/"
        page(
            rel=f"{slug}/index.html",
            path=path,
            depth=1,
            current="",
            title=title,
            description=description,
            h1=h1,
            lead=lead,
            body=body,
            crumbs=[("noord-limburg/", "Noord-Limburg")] if slug == "noord-limburg" else [("noord-limburg/", "Noord-Limburg"), (f"{slug}/", area)],
            schema=[
                webpage(BASE + path, h1, description),
                service_schema("Website laten maken", BASE + path, "500", area),
            ],
            cta_message=f"Hoi Jordi, ik wil graag een website laten maken. Ik zit in {area}.",
        )
        _ = primary
    return specs


def write_privacy() -> None:
    html = f"""<!DOCTYPE html>
<html lang="nl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Privacy van berichten en deze site | Jordi</title>
    <meta name="description" content="Lees hoe deze site omgaat met WhatsApp-berichten, Google Fonts, paginatellingen en je gegevens. Vragen via WhatsApp op 06 12 42 53 90." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="{BASE}/privacy.html" />
    <meta property="og:title" content="Privacy van berichten en deze site | Jordi" />
    <meta property="og:description" content="Lees hoe deze site omgaat met WhatsApp-berichten, Google Fonts, paginatellingen en je gegevens. Vragen via WhatsApp op 06 12 42 53 90." />
    <meta property="og:url" content="{BASE}/privacy.html" />
    <link rel="icon" href="assets/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="css/styles.css?v=12" />
  </head>
  <body class="legal-page">
    <header class="legal-header">
      <a class="brand" href="index.html">Jordi</a>
      <a class="btn btn-dark btn-sm" href="index.html">Terug naar home</a>
    </header>
    <main class="legal">
      <h1>Privacy</h1>
      <p>Deze website is bedoeld om contact op te nemen voor websites en software. Als je op WhatsApp klikt, ga je naar WhatsApp met het nummer 06 12 42 53 90. Daar gelden de voorwaarden van WhatsApp.</p>
      <p>Berichten gebruik ik alleen om je vraag of project te behandelen. Ik verkoop geen gegevens en gebruik deze site niet voor advertentieprofielen.</p>
      <p>Voor het lettertype laadt de site bestanden via Google Fonts. Daarbij kan Google technische gegevens zoals je IP-adres ontvangen.</p>
      <p>Vercel telt de paginaweergaven van deze site. Dat gebeurt zonder advertentieprofiel.</p>
      <p>LinkedIn staat als gewone link in de footer. Als je die link opent, gelden de voorwaarden van LinkedIn.</p>
      <p>Vragen over privacy? App 06 12 42 53 90 of ga naar de <a href="contact/">contactpagina</a>.</p>
      <p><a href="https://www.linkedin.com/in/jordi-van-den-heuvel-958680257" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
      <a class="btn btn-dark" href="index.html">Naar de homepage</a>
    </main>
    <a class="wa-float" data-whatsapp href="contact/" aria-label="App Jordi via WhatsApp op 06 12 42 53 90"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#128C3E" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.98c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.56-.35.75-.35h.54c.17 0 .4-.06.63.48.24.56.8 1.94.87 2.08.07.14.12.3.02.49-.1.19-.14.3-.28.47-.14.16-.3.36-.42.48-.14.14-.28.29-.12.56.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.28.36-.23.61-.14.24.1 1.55.73 1.82.86.27.14.45.2.51.31.07.12.07.66-.17 1.34z"/></svg><span aria-hidden="true">WhatsApp</span></a>
    <script src="js/config.js"></script>
    <script src="js/main.js"></script>
    <script>
      window.va = window.va || function () {{ (window.vaq = window.vaq || []).push(arguments); }};
    </script>
    <script defer src="/_vercel/insights/script.js"></script>
  </body>
</html>
"""
    (ROOT / "privacy.html").write_text(html, encoding="utf-8")


def write_404() -> None:
    html = f"""<!DOCTYPE html>
<html lang="nl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Pagina niet gevonden op deze site | Jordi</title>
    <meta name="description" content="Deze pagina bestaat niet. Ga naar de homepage, bekijk de diensten, of app 06 12 42 53 90 als je een website of software wilt laten maken." />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="{BASE}/404.html" />
    <link rel="icon" href="assets/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="css/styles.css?v=12" />
  </head>
  <body class="legal-page">
    <main class="legal">
      <h1>Deze pagina bestaat niet</h1>
      <p>De link is verouderd of het adres klopt niet. Ga terug naar de homepage, of kies een pagina hieronder.</p>
      <p><a href="/">Homepage</a> · <a href="/diensten/">Diensten</a> · <a href="/noord-limburg/">Noord-Limburg</a> · <a href="/contact/">Contact</a></p>
      <a class="btn btn-dark" data-whatsapp href="/contact/">App via WhatsApp</a>
    </main>
    <a class="wa-float" data-whatsapp href="/contact/" aria-label="App Jordi via WhatsApp op 06 12 42 53 90"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#128C3E" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.98c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.56-.35.75-.35h.54c.17 0 .4-.06.63.48.24.56.8 1.94.87 2.08.07.14.12.3.02.49-.1.19-.14.3-.28.47-.14.16-.3.36-.42.48-.14.14-.28.29-.12.56.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.28.36-.23.61-.14.24.1 1.55.73 1.82.86.27.14.45.2.51.31.07.12.07.66-.17 1.34z"/></svg><span aria-hidden="true">WhatsApp</span></a>
    <script src="/js/config.js"></script>
    <script src="/js/main.js"></script>
    <script>
      window.va = window.va || function () {{ (window.vaq = window.vaq || []).push(arguments); }};
    </script>
    <script defer src="/_vercel/insights/script.js"></script>
  </body>
</html>
"""
    (ROOT / "404.html").write_text(html, encoding="utf-8")


def write_discovery(paths: list[str]) -> None:
    (ROOT / "robots.txt").write_text(
        "User-agent: *\nAllow: /\n\nSitemap: https://jordivdheuvel.me/sitemap.xml\n",
        encoding="utf-8",
    )
    urls = ["/", *paths, "/privacy.html"]
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ]
    for path in urls:
        loc = BASE + path
        lines.append("  <url>")
        lines.append(f"    <loc>{loc}</loc>")
        lines.append(f"    <lastmod>{TODAY}</lastmod>")
        if path == "/":
            lines.append("    <image:image>")
            lines.append(f"      <image:loc>{BASE}/assets/work/janssen-landing.jpg</image:loc>")
            lines.append("    </image:image>")
            lines.append("    <image:image>")
            lines.append(f"      <image:loc>{BASE}/assets/work/aether-landing.jpg</image:loc>")
            lines.append("    </image:image>")
        lines.append("  </url>")
    lines.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8")
    (ROOT / "llms.txt").write_text(
        """# Jordi van den Heuvel

> Websites vanaf €500 en custom software vanaf €750, voor ondernemers in Noord-Limburg. Contact via WhatsApp op 06 12 42 53 90.

Jordi van den Heuvel werkt vanuit Venlo. Hij ontwerpt en bouwt zelf. LinkedIn: https://www.linkedin.com/in/jordi-van-den-heuvel-958680257

## Pagina's

- [Home](https://jordivdheuvel.me/): overzicht van het aanbod
- [Website laten maken](https://jordivdheuvel.me/website-laten-maken/): websites vanaf €500
- [Custom software](https://jordivdheuvel.me/custom-software/): software vanaf €750
- [Noord-Limburg](https://jordivdheuvel.me/noord-limburg/): gemeenten in het werkgebied
- [Website maken in Venlo](https://jordivdheuvel.me/website-maken-venlo/): Venlo en de kernen van de gemeente
- [Contact](https://jordivdheuvel.me/contact/): WhatsApp 06 12 42 53 90
""",
        encoding="utf-8",
    )


def words(html: str) -> int:
    text = re.sub(r"<script[\s\S]*?</script>", " ", html)
    text = re.sub(r"<style[\s\S]*?</style>", " ", text)
    text = re.sub(r"<[^>]+>", " ", text)
    return len(text.split())


def validate(specs: list[dict]) -> None:
    errors = []
    titles = []
    descriptions = []
    files = [ROOT / "index.html", ROOT / "privacy.html"]
    files += [ROOT / spec["rel"] for spec in specs]
    for path in files:
        html = path.read_text(encoding="utf-8")
        title = re.search(r"<title>(.*?)</title>", html).group(1)
        desc_match = re.search(r'<meta name="description" content="(.*?)"', html)
        desc = desc_match.group(1) if desc_match else ""
        titles.append(title)
        descriptions.append(desc)
        if not 30 <= len(title) <= 60:
            errors.append(f"title length {len(title)}: {title}")
        if path.name != "404.html" and not 120 <= len(desc) <= 160:
            errors.append(f"description length {len(desc)}: {path}")
        if "wa-float" not in html:
            errors.append(f"missing float button: {path}")
        if path.name != "404.html" and "linkedin.com/in/jordi-van-den-heuvel-958680257" not in html and path.name != "privacy.html":
            # privacy mentions LinkedIn in text; footer pages should link it
            if "site-footer" in html and LINKEDIN not in html:
                errors.append(f"missing LinkedIn: {path}")
    if len(titles) != len(set(titles)):
        errors.append("duplicate titles")
    if len(descriptions) != len(set(descriptions)):
        errors.append("duplicate descriptions")

    minimums = {
        "index.html": 500,
        "website-laten-maken/index.html": 800,
        "custom-software/index.html": 800,
        "diensten/index.html": 400,
        "prijzen/index.html": 600,
        "werkwijze/index.html": 600,
        "over/index.html": 400,
        "vragen/index.html": 800,
        "werk/index.html": 400,
        "blog/index.html": 400,
        "blog/wat-kost-een-website/index.html": 1500,
        "blog/website-of-custom-software/index.html": 1500,
        "blog/website-via-whatsapp/index.html": 1500,
        "noord-limburg/index.html": 600,
        "website-maken-venlo/index.html": 600,
        "website-maken-venray/index.html": 500,
        "website-maken-horst-aan-de-maas/index.html": 500,
        "website-maken-peel-en-maas/index.html": 500,
        "website-maken-beesel/index.html": 500,
        "website-maken-bergen/index.html": 500,
        "website-maken-gennep/index.html": 500,
        "website-maken-mook-en-middelaar/index.html": 500,
        "werk/janssen-voetbalschool/index.html": 400,
        "werk/aetherfield/index.html": 400,
        "contact/index.html": 400,
    }
    for rel, minimum in minimums.items():
        count = words((ROOT / rel).read_text(encoding="utf-8"))
        print(f"{count:5} {rel}")
        if count < minimum:
            errors.append(f"{rel} has {count} words, needs {minimum}")
    if errors:
        print("\n".join(errors))
        raise SystemExit(1)


def main() -> None:
    homepage()
    specs = build_specs()
    for spec in specs:
        emit_inner(spec)
    write_privacy()
    write_404()
    write_discovery([spec["path"] for spec in specs])
    validate(specs)
    print("ok", len(specs) + 2)


if __name__ == "__main__":
    main()
