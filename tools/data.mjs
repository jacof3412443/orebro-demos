// Innehåll och varumärkesteman för de fem demosidorna.
// Ändra här och kör `node tools/build.mjs` för att bygga om dist/.

export const overview = {
  title: "Fem demosidor för lokala bolag i Örebro",
  lead:
    "Säljunderlag till Alvin: en färdig sida per bolag, byggd på samma grundmall men med eget innehåll, egna färger och bilder från bolagets Instagram. Inget är skickat till bolagen.",
  meta: [
    "5 bolag · 2 kaféer · 3 salonger",
    "Byggda 15 december 2026",
    "Endast Instagram – ingen egen hemsida hittad"
  ]
};

export const sites = [
  {
    slug: "kafe-karsbjer",
    name: "Kafé Karsbjer",
    brandSub: "Wadköping · Örebro",
    mark: { kind: "text", text: "KK", cls: "mark-round" },
    category: "Kafé & hantverksbageri",
    theme: {
      cls: "theme-karsbjer",
      css: `--bg:#0b0907;--surface:#14100c;--ink:#f6efe4;--muted:#a89a8b;--line:#2a221a;--line-strong:#40342a;--accent:#dd8f4d;--on-accent:#150d07;--accent-soft:#2a1d12;--font-display:'Fraunces',Georgia,'Times New Roman',serif;--font-body:'Inter',system-ui,sans-serif;--shadow:0 40px 90px rgba(0,0,0,.6);`,
      extra: `.theme-karsbjer .hero-title em{font-style:italic}`
    },
    seoDescription:
      "Kafé Karsbjer – hantverksbageri och café i Wadköping, Örebro. Nybakat bröd, fika och kaffe från Pennybridge Roasters. Demosida.",
    eyebrow: "Kafé & bageri · Wadköping",
    hero: {
      title: "Fika & nybakat i <em>Wadköping</em>",
      lead:
        "Hantverksbageri i en liten bagarstuga mitt i historiska Wadköping. Här finns nygräddat bröd, söta bakverk och kaffe från lokala Pennybridge Roasters.",
      primary: { label: "Se dagens bakverk", href: "https://www.instagram.com/kafe_karsbjer/", icon: "instagram" },
      secondary: { label: "Hitta till bagarstugan", href: "#hitta-hit", icon: "pin" },
      image: "/assets/img/karsbjer/karsbjer-2.jpg",
      alt: "Nybakad pain au chocolat och bulle från Kafé Karsbjer",
      cardSmall: "I bagarstugan",
      cardStrong: "Hantverksbageri i Wadköping"
    },
    instagram: { handle: "@kafe_karsbjer", url: "https://www.instagram.com/kafe_karsbjer/" },
    rating: { score: 4.7, count: 18, source: "Google" },
    words: ["Nybakat", "Hantverk", "Wadköping"],
    seq: [
      { t: "Fikat i bagarstugan", d: "Kanelbullar, croissanter och annat sött bakverk – ofta med säsongens smaker." },
      { t: "Bakat för dagen", d: "Hantverksbakat bröd och matiga alternativ, som pretzlar, bagels och frallor." },
      { t: "Något till kaffet", d: "Kaffe från lokala Pennybridge Roasters, att njuta på plats eller ta med hem." }
    ],
    marquee: [
      "Nybakat varje dag",
      "Kanelbullar & croissanter",
      "Kaffe från Pennybridge Roasters",
      "Bagarstugan i Wadköping",
      "Fika på plats eller med hem"
    ],
    trust: [
      { strong: "4,7 / 5", span: "18 omdömen på Google" },
      { strong: "Tis–sön 10–16", span: "Öppettider enligt Instagram" },
      { strong: "Bertil Waldéns gata 1A", span: "Wadköping, Örebro" }
    ],
    about: {
      kicker: "Om stället",
      title: "Ett litet bageri i historiska Wadköping",
      paragraphs: [
        "Kafé Karsbjer håller till i en pittoresk bagarstuga i Wadköping. Här kan du slå dig ner för en fika eller köpa med dig nybakat bröd hem.",
        "I disken finns bland annat kanelbullar, pain au chocolat och annat säsongsbetonat fika. Kaffet kommer från lokala Pennybridge Roasters."
      ],
      facts: [
        { label: "Adress", value: "Wadköping, Örebro" },
        { label: "Öppet", value: "Tis–sön 10–16" },
        { label: "Instagram", value: "@kafe_karsbjer" },
        { label: "Webbplats", value: "Endast Instagram" }
      ]
    },
    offer: {
      id: "utbud",
      kicker: "Det här finns",
      title: "Bakat för fika – och för att ta med hem",
      intro:
        "Ett urval av det som syns i flödet och i disken. Sortimentet följer säsongen och kan variera från dag till dag.",
      items: [
        { name: "Kanelbullar & bakverk", desc: "Klassiska bullar, croissanter och söta bakverk – ofta med säsongens smaker." },
        { name: "Färskt bröd", desc: "Hantverksbakat bröd och matiga alternativ, som pretzlar, bagels och frallor." },
        { name: "Kaffe & fika", desc: "Kaffe från lokala Pennybridge Roasters, att njuta på plats eller ta med." }
      ],
      note:
        'Aktuell meny och priser är inte publicerade: <span class="placeholder">[fyll i meny och priser tillsammans med ägaren]</span>.'
    },
    gallery: {
      kicker: "Från Instagram",
      title: "Dagens bakverk i flödet",
      intro: "Bilderna är hämtade från kontots egna inlägg.",
      items: [
        { src: "/assets/img/karsbjer/karsbjer-3.jpg", alt: "Kanelbulle med pärlsocker och kaffe", caption: "Kanelbulle & kaffe" },
        { src: "/assets/img/karsbjer/karsbjer-1.jpg", alt: "Bakelser och bullar i disken", caption: "Från disken" },
        { src: "/assets/img/karsbjer/karsbjer-4.jpg", alt: "Tårtbitar med choklad", caption: "Tårtbitar" },
        { src: "/assets/img/karsbjer/karsbjer-5.jpg", alt: "Kanelbulle och bakelse på brickor", caption: "Dagens bakverk" },
        { src: "/assets/img/karsbjer/karsbjer-6.jpg", alt: "Nygräddade bullar med texten inför helgen", caption: "Till helgen" }
      ]
    },
    visit: {
      id: "hitta-hit",
      kicker: "Hitta hit",
      title: "Öppettider & kontakt",
      hours: [
        { day: "Måndag", time: "Stängt", closed: true, days: [1] },
        { day: "Tisdag", time: "10–16", days: [2] },
        { day: "Onsdag", time: "10–16", days: [3] },
        { day: "Torsdag", time: "10–16", days: [4] },
        { day: "Fredag", time: "10–16", days: [5] },
        { day: "Lördag", time: "10–16", days: [6] },
        { day: "Söndag", time: "10–16", days: [0] }
      ],
      hoursNote:
        "Tiderna är hämtade från kontots Instagram-bio (tis–sön 10–16) och Google Maps. Kontrollera avvikelser kring helger och högtider.",
      addressLine1: "Bertil Waldéns gata 1A",
      addressLine2: "702 15 Örebro",
      phone: "072-157 48 73",
      phoneLabel: "Telefon (Google Maps)",
      contactNote:
        "Bekräfta telefonnummer och eventuell e-post med ägaren före publicering.",
      actions: [
        { label: "Följ på Instagram", href: "https://www.instagram.com/kafe_karsbjer/", style: "primary", icon: "instagram" },
        { label: "Vägbeskrivning", href: "https://www.google.com/maps/search/?api=1&query=Bertil+Wald%C3%A9ns+gata+1A%2C+702+15+%C3%96rebro", style: "ghost", icon: "pin" }
      ]
    },
    cta: {
      title: "Sugen på en fika?",
      text: "Följ flödet för dagens bakverk – eller kom förbi bagarstugan i Wadköping tis–sön."
    },
    demoNote:
      "Demosida framtagen till Alvin. Bilderna kommer från @kafe_karsbjer på Instagram. Öppettider och telefonnummer är hämtade från Instagram och Google Maps i december 2026 och behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild.",
    overviewSummary:
      "Hantverksbageri i Wadköping med nybakat bröd, fika och lokalrostat kaffe. Aktivt Instagram med senaste inlägg 13 december 2026.",
    overviewProof: "Bio utan hemsidelänk · kafekarsbjer.se ej registrerad"
  },

  {
    slug: "bai-cha",
    name: "Bai Cha",
    brandSub: "Bubble tea · Örebro",
    mark: { kind: "text", text: "BC", cls: "" },
    category: "Bubble tea & café",
    theme: {
      cls: "theme-baicha",
      css: `--bg:#060d09;--surface:#0b1710;--ink:#eef5ea;--muted:#94a697;--line:#19291f;--line-strong:#274030;--accent:#6fc48f;--on-accent:#051309;--accent-soft:#11251a;--font-display:'Fraunces',Georgia,'Times New Roman',serif;--font-body:'Inter',system-ui,sans-serif;--shadow:0 40px 90px rgba(0,0,0,.6);`,
      extra: `.theme-baicha .mark{border-radius:14px 14px 14px 4px;font-family:'Inter',sans-serif;font-weight:700;letter-spacing:.04em}.theme-baicha .hero-title em{font-style:italic}`
    },
    seoDescription:
      "Bai Cha – Örebros första bubble tea-café på Drottninggatan 27. Bubble tea, milkshakes och desserter. Demosida.",
    eyebrow: "Bubble tea · Drottninggatan 27",
    hero: {
      title: "Örebros första <em>bubble tea</em>-café",
      lead:
        "Bubble tea, milkshakes och desserter sedan 2020. Hos Bai Cha på Drottninggatan hittar du söta drycker och smaker som tiramisu, crème brûlée och mango.",
      primary: { label: "Se veckans smaker", href: "https://www.instagram.com/baicha.orebro/", icon: "instagram" },
      secondary: { label: "Hitta till Drottninggatan", href: "#hitta-hit", icon: "pin" },
      image: "/assets/img/baicha/baicha-6.jpg",
      alt: "Dulce de Leche Milkshake från Bai Cha",
      cardSmall: "I glaset",
      cardStrong: "Bubble tea, milkshake & dessert"
    },
    instagram: { handle: "@baicha.orebro", url: "https://www.instagram.com/baicha.orebro/" },
    rating: { score: 4.2, count: 169, source: "Google" },
    words: ["Bubble tea", "Milkshake", "Dessert"],
    seq: [
      { t: "Bubble tea", d: "Söta drycker med tapiokapärlor och smaker som tiramisu och crème brûlée." },
      { t: "Milkshake & dessert", d: "Dulce de Leche Milkshake, Mango Sticky Rice och andra söta glas." },
      { t: "Säsongens smaker", d: "Nya smaker dyker upp i flödet under året – bland annat grönt te med vattenmelon." }
    ],
    marquee: [
      "Bubble tea sedan 2020",
      "Tapiokapärlor",
      "Milkshakes & desserter",
      "Mango Sticky Rice",
      "Nya smaker varje säsong"
    ],
    trust: [
      { strong: "Sedan 2020", span: "Örebros första bubble tea-café" },
      { strong: "4,2 / 5", span: "169 omdömen på Google" },
      { strong: "Drottninggatan 27", span: "Mitt i city" }
    ],
    about: {
      kicker: "Om stället",
      title: "Färgstarkt, sött och mitt i city",
      paragraphs: [
        "Bai Cha öppnade 2020 och var först i Örebro med bubble tea. Här serveras söta drycker med tapiokapärlor och desserter i en lokal inspirerad av Taiwan.",
        "Utbudet varierar över säsong – från crème brûlée och mango till sommarens gröna te med vattenmelon. Nya smaker dyker upp i Instagramflödet."
      ],
      facts: [
        { label: "Adress", value: "Drottninggatan 27, Örebro" },
        { label: "Öppet", value: "Mån–fre 10–19" },
        { label: "Instagram", value: "@baicha.orebro" },
        { label: "Webbplats", value: "Endast Instagram" }
      ]
    },
    offer: {
      id: "utbud",
      kicker: "Det här finns",
      title: "Bubbel, milkshake och något sött",
      intro:
        "Ett urval av drycker och desserter som syns i flödet. Den fulla menyn kan variera under året.",
      items: [
        { name: "Bubble tea", desc: "Söta drycker med tapiokapärlor och smaker som tiramisu och crème brûlée." },
        { name: "Milkshakes & desserter", desc: "Till exempel Dulce de Leche Milkshake och Mango Sticky Rice." },
        { name: "Säsongsdrycker", desc: "Nya smaker dyker upp i flödet – bland annat grönt te med vattenmelon." }
      ],
      note:
        'Aktuell meny och priser är inte publicerade: <span class="placeholder">[fyll i meny och priser tillsammans med ägaren]</span>. Se Instagram för nyheter.'
    },
    gallery: {
      kicker: "Från Instagram",
      title: "Sött i flödet",
      intro: "Bilderna är hämtade från kontots egna inlägg.",
      items: [
        { src: "/assets/img/baicha/baicha-2.jpg", alt: "Crème Brûlée från Bai Cha", caption: "Crème Brûlée" },
        { src: "/assets/img/baicha/baicha-4.jpg", alt: "Mango Sticky Rice från Bai Cha", caption: "Mango Sticky Rice" },
        { src: "/assets/img/baicha/baicha-3.jpg", alt: "Mango Sticky Rice med mango", caption: "Mango Sticky Rice" },
        { src: "/assets/img/baicha/baicha-5.jpg", alt: "Grönt te med vattenmelon", caption: "Grönt te & vattenmelon" },
        { src: "/assets/img/baicha/baicha-6.jpg", alt: "Dulce de Leche Milkshake Deluxe", caption: "Dulce de Leche Milkshake" }
      ]
    },
    visit: {
      id: "hitta-hit",
      kicker: "Hitta hit",
      title: "Öppettider & kontakt",
      hours: [
        { day: "Måndag–fredag", time: "10–19", days: [1, 2, 3, 4, 5] },
        { day: "Lördag", time: "10–17", days: [6] },
        { day: "Söndag", time: "11–17", days: [0] }
      ],
      hoursNote:
        "Tiderna är hämtade från Google Maps och galleriets sida (Vågen & Krämaren). Foodora visar andra tider – kontrollera med stället.",
      addressLine1: "Drottninggatan 27",
      addressLine2: "702 23 Örebro",
      phone: "073-646 25 38",
      phoneLabel: "Telefon (Foodora, Bubble Bee AB)",
      contactNote:
        "Telefonnumret står i Foodoras företagsinfo och behöver bekräftas av ägaren. E-post: [att komplettera].",
      actions: [
        { label: "Följ på Instagram", href: "https://www.instagram.com/baicha.orebro/", style: "primary", icon: "instagram" },
        { label: "Vägbeskrivning", href: "https://www.google.com/maps/search/?api=1&query=Drottninggatan+27%2C+702+23+%C3%96rebro", style: "ghost", icon: "pin" }
      ]
    },
    cta: {
      title: "Sugen på något sött?",
      text: "Följ flödet för nya smaker och säsongsdrycker. Vi finns på Drottninggatan 27 mitt i city."
    },
    demoNote:
      "Demosida framtagen till Alvin. Bilderna kommer från @baicha.orebro på Instagram. Öppettider är hämtade från Google Maps och Vågen & Krämaren i december 2026; telefonnummer från Foodora. Allt behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild.",
    overviewSummary:
      "Örebros första bubble tea-café med drycker och desserter. Aktivt Instagram med senaste inlägg 29 oktober 2026.",
    overviewProof: "Bio utan hemsidelänk · baicha.se ej registrerad"
  },

  {
    slug: "hairbykiiba",
    name: "HairbyKiiba",
    brandSub: "Frisör · Örebro",
    mark: { kind: "text", text: "K", cls: "mark-outline" },
    category: "Frisör & hårfärg",
    theme: {
      cls: "theme-hairbykiiba",
      css: `--bg:#0b0807;--surface:#161110;--ink:#f7efe9;--muted:#aa9b93;--line:#2b2220;--line-strong:#41322e;--accent:#e2a284;--on-accent:#1a0e09;--accent-soft:#291b16;--font-display:'Fraunces',Georgia,'Times New Roman',serif;--font-body:'Inter',system-ui,sans-serif;--shadow:0 40px 90px rgba(0,0,0,.6);`,
      extra: `.theme-hairbykiiba .stat-num{font-weight:500}`
    },
    seoDescription:
      "HairbyKiiba – frisör på Trädgårdsgatan 22B i Örebro. Klippning, färg, balayage, styling och extensions. Demosida.",
    eyebrow: "Frisör · Trädgårdsgatan 22B",
    hero: {
      title: "Färg, balayage och <em>frisyrer</em> i Örebro",
      lead:
        "Hos HairbyKiiba möts du av en erfaren frisör som brinner för färg. Salongen ligger på Trädgårdsgatan 22B inne hos FRISÖR&CO – mitt i Örebro.",
      primary: { label: "Se färgjobben", href: "https://www.instagram.com/Hairbykiiba/", icon: "instagram" },
      secondary: { label: "Boka din färg", href: "https://www.bokadirekt.se/places/hairbykiiba-132437", icon: "calendar" },
      image: "/assets/img/hairbykiiba/hairbykiiba-1.jpg",
      alt: "Långt blont hår med mjuka nyanser hos HairbyKiiba",
      cardSmall: "Specialitet",
      cardStrong: "Färg & balayage efter dina önskemål"
    },
    instagram: { handle: "@hairbykiiba", url: "https://www.instagram.com/Hairbykiiba/" },
    rating: { score: 4.9, count: 114, source: "Bokadirekt" },
    words: ["Balayage", "Färg", "Styling"],
    seq: [
      { t: "Balayage", d: "Mjuka övergångar och ansiktsramande slingor – Kiibas specialitet." },
      { t: "Färg & slingor", d: "Bottenfärg och slingor efter dina önskemål och hårets förutsättningar." },
      { t: "Klippning & form", d: "Dam-, herr- och barnklippning, styling och extensions." }
    ],
    marquee: [
      "Balayage",
      "Färg & slingor",
      "Klippning",
      "Styling & fön",
      "Extensions",
      "11+ års erfarenhet"
    ],
    trust: [
      { strong: "4,9 / 5", span: "114 betyg på Bokadirekt" },
      { strong: "11+ år", span: "Erfarenhet som frisör" },
      { strong: "Balayage", span: "Specialområde" }
    ],
    about: {
      kicker: "Om salongen",
      title: "Färg och form med elva års erfarenhet",
      paragraphs: [
        "Kiiba har över elva års erfarenhet som frisör och beskriver färgbehandlingar – särskilt balayage – som sitt specialområde. Arbetet utgår alltid från dina önskemål och hårets förutsättningar.",
        "Salongen ligger inne hos FRISÖR&CO på Trädgårdsgatan 22B. Boka tid via Bokadirekt eller skicka ett meddelande på Instagram."
      ],
      facts: [
        { label: "Adress", value: "Trädgårdsgatan 22B" },
        { label: "Betyg", value: "4,9 av 5 (114)" },
        { label: "Öppet", value: "Mån–tors 10–17" },
        { label: "Instagram", value: "@hairbykiiba" }
      ]
    },
    offer: {
      id: "tjanster",
      kicker: "Tjänster",
      title: "Från klippning till färg och styling",
      intro:
        "Ett urval av tjänsterna som går att boka. Hela utbudet med tider och priser finns på bokningssidan.",
      items: [
        { name: "Klippning", desc: "Dam-, herr- och barnklippning samt luggklippning." },
        { name: "Färg & balayage", desc: "Bottenfärg, slingor och balayage – Kiibas specialitet." },
        { name: "Styling", desc: "Fön, festfrisyrer och bruduppsättning." },
        { name: "Extensions", desc: "Keratinextensions i olika längder och volymer." },
        { name: "Fransar & bryn", desc: "Brynplock samt färgning av bryn och fransar." },
        { name: "Skäggtrim", desc: "Skäggtrimning som tillägg till klippning." }
      ],
      note:
        'Priser, kampanjer och lediga tider finns på <a href="https://www.bokadirekt.se/places/hairbykiiba-132437" target="_blank" rel="noopener">Bokadirekt</a>. E-post: <span class="placeholder">[att komplettera]</span>.'
    },
    gallery: {
      kicker: "Från Instagram",
      title: "Hår från salongsstolen",
      intro: "Bilderna är hämtade från kontots egna inlägg.",
      items: [
        { src: "/assets/img/hairbykiiba/hairbykiiba-1.jpg", alt: "Långt blont hår med mjuka nyanser", caption: "Mjuk blond" },
        { src: "/assets/img/hairbykiiba/hairbykiiba-7.jpg", alt: "Ansiktsramande slingor i blont hår", caption: "Ansiktsramande slingor" },
        { src: "/assets/img/hairbykiiba/hairbykiiba-2.jpg", alt: "Ljust, rakt hår färgat hos HairbyKiiba", caption: "Ljust & rakt" },
        { src: "/assets/img/hairbykiiba/hairbykiiba-3.jpg", alt: "Långt ljust hår bakifrån", caption: "Långt & ljust" },
        { src: "/assets/img/hairbykiiba/hairbykiiba-6.jpg", alt: "Kort blont bobfrisyr", caption: "Kort bob" }
      ]
    },
    visit: {
      id: "hitta-hit",
      kicker: "Hitta hit",
      title: "Öppettider & bokning",
      hours: [
        { day: "Måndag–torsdag", time: "10–17", days: [1, 2, 3, 4] },
        { day: "Fredag", time: "10–18", days: [5] },
        { day: "Lördag", time: "12–18 *", days: [6] },
        { day: "Söndag", time: "Stängt", closed: true, days: [0] }
      ],
      hoursNote:
        "Enligt Bokadirekt. * Helger gäller endast efter överenskommelse. Kontrollera aktuella tider vid bokning.",
      addressLine1: "Trädgårdsgatan 22B",
      addressLine2: "702 12 Örebro",
      phone: "073-643 11 90",
      phoneLabel: "Bokning & frågor (SMS)",
      contactNote:
        "Numret står i kontots Instagram-bio. E-post: [att komplettera].",
      actions: [
        { label: "Boka på Bokadirekt", href: "https://www.bokadirekt.se/places/hairbykiiba-132437", style: "primary", icon: "calendar" },
        { label: "Följ på Instagram", href: "https://www.instagram.com/Hairbykiiba/", style: "ghost", icon: "instagram" },
        { label: "Vägbeskrivning", href: "https://www.google.com/maps/search/?api=1&query=Tr%C3%A4dg%C3%A5rdsgatan+22B%2C+702+12+%C3%96rebro", style: "ghost", icon: "pin" }
      ]
    },
    cta: {
      title: "Redo för ny färg?",
      text: "Boka tid via Bokadirekt eller skicka ett meddelande på Instagram. Vi utgår alltid från dina önskemål."
    },
    demoNote:
      "Demosida framtagen till Alvin. Bilderna kommer från @hairbykiiba på Instagram. Öppettider, tjänster och betyg är hämtade från Bokadirekt i december 2026; telefonnummer från Instagram-bion. Uppgifterna behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild.",
    overviewSummary:
      "Frisör med fokus på färg och balayage, verksam hos FRISÖR&CO. Aktivt Instagram med inlägg 15 december 2026.",
    overviewProof: "Bio länkar endast till Bokadirekt · hairbykiiba.se ej registrerad"
  },

  {
    slug: "rs-barber",
    name: "RS Barber",
    brandSub: "Barbershop · Örebro",
    mark: { kind: "img", src: "/assets/img/rsbarber/rs-logo.jpg", alt: "RS Barber logotyp" },
    category: "Barbershop",
    theme: {
      cls: "theme-rs theme-rsbarber",
      css: `--bg:#090909;--surface:#121214;--ink:#f4f1ea;--muted:#a6a096;--line:#25272a;--line-strong:#3a3d41;--accent:#d6b27b;--on-accent:#131313;--accent-soft:#1f1b15;--font-display:'Archivo','Inter',sans-serif;--font-body:'Inter',system-ui,sans-serif;--h1-tracking:-0.02em;--h2-tracking:-0.025em;--shadow:0 40px 90px rgba(0,0,0,.7);`,
      extra: `.theme-rs .brand-name{text-transform:uppercase;letter-spacing:.09em;font-weight:700}.theme-rsbarber .hero-title{text-transform:uppercase;font-weight:800;letter-spacing:-.03em}.theme-rsbarber .btn{border-radius:8px}.theme-rsbarber .hero-title em{font-style:normal;color:var(--accent)}`
    },
    seoDescription:
      "RS Barber – barbershop på Jakobsgatan 23B i Örebro. Klippning, skäggtrim och rakning. Demosida.",
    eyebrow: "Barbershop · Jakobsgatan 23B",
    hero: {
      title: "Klippning & skägg i <em>Örebro</em>",
      lead:
        "Barbershop på Jakobsgatan 23B med fokus på klippning, skäggtrim och rakning. Klassisk stil möter nya trender – med över sex års erfarenhet i branschen.",
      primary: { label: "Ta en tid i stolen", href: "https://www.bokadirekt.se/places/rs-barber-134476", icon: "calendar" },
      secondary: { label: "Se jobben", href: "https://www.instagram.com/rsbarber.1/", icon: "instagram" },
      image: "/assets/img/rsbarber/rs-hero-a.jpg",
      alt: "Barberare som trimmar en skinfade med maskin hos RS Barber",
      cardSmall: "I stolen",
      cardStrong: "Klippning & skägg med känsla för detaljer"
    },
    instagram: { handle: "@rsbarber.1", url: "https://www.instagram.com/rsbarber.1/" },
    rating: { score: 5.0, count: 226, source: "Bokadirekt" },
    words: ["Klippning", "Skägg", "Rakning"],
    seq: [
      { t: "Klippning", d: "Klippning efter din stil, med fokus på form och detaljer." },
      { t: "Skägg", d: "Skäggtrim och skäggformning – eller tillsammans med klippning." },
      { t: "Rakning", d: "Klassisk stil möter nya trender, med över sex års erfarenhet i branschen." }
    ],
    marquee: [
      "Klippning",
      "Skäggtrim",
      "Rakning",
      "Skinfade",
      "Alla dagar 10–20",
      "Jakobsgatan 23B"
    ],
    trust: [
      { strong: "5,0 / 5", span: "226 betyg på Bokadirekt" },
      { strong: "6+ år", span: "I branschen" },
      { strong: "Alla dagar 10–20", span: "Enligt Bokadirekt" }
    ],
    about: {
      kicker: "Om salongen",
      title: "Personlig barberarupplevelse på Jakobsgatan",
      paragraphs: [
        "RS Barber erbjuder klippning, skäggtrim och rakning med känsla för stil och detaljer. Med över sex års erfarenhet i branschen blir varje besök en personlig upplevelse i en avslappnad miljö.",
        "Klassisk stil kombineras med de senaste trenderna. Boka tid via Bokadirekt eller hör av dig på Instagram."
      ],
      facts: [
        { label: "Adress", value: "Jakobsgatan 23B" },
        { label: "Betyg", value: "5,0 av 5 (226)" },
        { label: "Öppet", value: "Alla dagar 10–20" },
        { label: "Instagram", value: "@rsbarber.1" }
      ]
    },
    offer: {
      id: "tjanster",
      kicker: "Tjänster",
      title: "Rent, skarpt och genomtänkt",
      intro:
        "Två tjänster går att boka online. Skäggtrim och rakning erbjuds också – fråga vid bokning.",
      items: [
        { name: "Klippning", desc: "Klippning efter din stil, med fokus på form och detaljer.", price: "250 kr · 30 min" },
        { name: "Klippning + skägg", desc: "Klippning och skäggformning i samma besök.", price: "300 kr · 30 min" },
        { name: "Skägg & rakning", desc: "Skäggtrim och rakning med känsla för detaljer. Kontakta salongen för pris." }
      ],
      note:
        'Priser och tider enligt <a href="https://www.bokadirekt.se/places/rs-barber-134476" target="_blank" rel="noopener">Bokadirekt</a> (december 2026). E-post: <span class="placeholder">[att komplettera]</span>.'
    },
    gallery: {
      kicker: "Från Instagram",
      title: "Friskt från stolen",
      intro: "Bilderna är hämtade från kontots egna inlägg och reels.",
      items: [
        { src: "/assets/img/rsbarber/rs-hero-b.jpg", alt: "Barberare som klipper en kund, svartvitt", caption: "I stolen" },
        { src: "/assets/img/rsbarber/rsbarber-5.jpg", alt: "Kund i RS Barber-kappa", caption: "RS Barber" },
        { src: "/assets/img/rsbarber/rsbarber-4.jpg", alt: "Klippning med maskin i salongen", caption: "Klippning" },
        { src: "/assets/img/rsbarber/rsbarber-7.jpg", alt: "Fade och styling framifrån", caption: "Fade" },
        { src: "/assets/img/rsbarber/rsbarber-1.jpg", alt: "Barberare och kund i salongen", caption: "Från salongen" }
      ]
    },
    visit: {
      id: "hitta-hit",
      kicker: "Hitta hit",
      title: "Öppettider & bokning",
      hours: [
        { day: "Måndag–fredag", time: "10–20", days: [1, 2, 3, 4, 5] },
        { day: "Lördag", time: "10–20", days: [6] },
        { day: "Söndag", time: "10–20", days: [0] }
      ],
      hoursNote:
        "Enligt Bokadirekt och Google Maps (november–december 2026). Kontrollera aktuella tider vid bokning.",
      addressLine1: "Jakobsgatan 23B",
      addressLine2: "703 54 Örebro",
      phone: "070-047 62 36",
      phoneLabel: "Telefon (Google Maps)",
      contactNote:
        "Bokadirekt maskerar numret; numret ovan är hämtat från Google Maps och behöver bekräftas. E-post: [att komplettera].",
      actions: [
        { label: "Boka på Bokadirekt", href: "https://www.bokadirekt.se/places/rs-barber-134476", style: "primary", icon: "calendar" },
        { label: "Följ på Instagram", href: "https://www.instagram.com/rsbarber.1/", style: "ghost", icon: "instagram" },
        { label: "Vägbeskrivning", href: "https://www.google.com/maps/search/?api=1&query=Jakobsgatan+23B%2C+703+54+%C3%96rebro", style: "ghost", icon: "pin" }
      ]
    },
    cta: {
      title: "Dags för en klippning?",
      text: "Boka tid online – eller hör av dig på Instagram om du vill fråga något först."
    },
    demoNote:
      "Demosida framtagen till Alvin. Bilderna kommer från @rsbarber.1 på Instagram. Logotypen är hämtad från en av kontots egna bilder. Öppettider, tjänster och priser är hämtade från Bokadirekt i december 2026; telefonnummer från Google Maps. Uppgifterna behöver bekräftas av ägaren.",
    overviewSummary:
      "Barbershop på Jakobsgatan med klippning, skägg och rakning. Aktivt Instagram med inlägg 14 november 2026.",
    overviewProof: "Bio länkar endast till Bokadirekt · rsbarber.se ej registrerad"
  },

  {
    slug: "salong-drottninggatan",
    name: "Salong Drottninggatan",
    brandSub: "Barbershop · Örebro",
    mark: { kind: "text", text: "SD", cls: "mark-ink mark-square" },
    category: "Barbershop & frisör",
    theme: {
      cls: "theme-salong theme-salongdrottninggatan",
      css: `--bg:#0a0908;--surface:#14110d;--ink:#f3eee5;--muted:#a59c8f;--line:#28221a;--line-strong:#3d3327;--accent:#c99a5f;--on-accent:#160f07;--accent-soft:#221b12;--font-display:'Archivo','Inter',sans-serif;--font-body:'Inter',system-ui,sans-serif;--h1-tracking:-0.03em;--h2-tracking:-0.03em;--shadow:0 40px 90px rgba(0,0,0,.7);`,
      extra: `.theme-salong .hero-title{font-weight:700}.theme-salongdrottninggatan .hero-title em{font-style:normal;color:var(--accent)}.theme-salong .mark-square{background:var(--ink);color:var(--bg);font-family:var(--font-display);font-weight:700;letter-spacing:0;border-radius:5px}`
    },
    seoDescription:
      "Salong Drottninggatan Barbershop – herrklippning, skinfade och skäggtrim på Drottninggatan 21 i Örebro. Demosida.",
    eyebrow: "Barbershop · Drottninggatan 21",
    hero: {
      title: "Barbershop mitt på <em>Drottninggatan</em>",
      lead:
        "Herrklippning, skinfade och skäggtrim i en lugn salong mitt i centrala Örebro. Salong Drottninggatan har 4,8 av 5 i betyg från 391 omdömen på Bokadirekt.",
      primary: { label: "Boka stolen", href: "https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295", icon: "calendar" },
      secondary: { label: "Se klippningarna", href: "https://www.instagram.com/salong_drottninggatan/", icon: "instagram" },
      image: "/assets/img/salongdrottninggatan/salong-3.jpg",
      alt: "Herrklippning med ljust hår stylat uppåt hos Salong Drottninggatan",
      cardSmall: "Populärt",
      cardStrong: "Skinfade & herrklippning med styling"
    },
    instagram: { handle: "@salong_drottninggatan", url: "https://www.instagram.com/salong_drottninggatan/" },
    rating: { score: 4.8, count: 391, source: "Bokadirekt" },
    words: ["Herrklippning", "Skinfade", "Skäggtrimning"],
    seq: [
      { t: "Herrklippning & styling", d: "Klippning med styling i en lugn salong mitt i centrala Örebro." },
      { t: "Skinfade", d: "Fade med maskin och kniv – enkel, noggrann och utan krångel." },
      { t: "Skäggtrimning", d: "Formning och trimning av skägg, eller tillsammans med klippning." }
    ],
    marquee: [
      "Herrklippning",
      "Skinfade",
      "Skäggtrimning",
      "Maskinklippning",
      "Drottninggatan 21"
    ],
    trust: [
      { strong: "4,8 / 5", span: "391 betyg på Bokadirekt" },
      { strong: "Centralt", span: "Drottninggatan 21" },
      { strong: "Rawa", span: "Frisör" }
    ],
    about: {
      kicker: "Om salongen",
      title: "Enkel, noggrann och mitt i city",
      paragraphs: [
        "Salong Drottninggatan Barbershop ligger på Drottninggatan 21 i centrala Örebro. Här görs herrklippning, skinfade, skäggtrimning och maskinklippning – enkelt, noggrant och utan krångel.",
        "Frisören Rawa står bakom stolen. Boka tid via Bokadirekt eller hör av dig på Instagram."
      ],
      facts: [
        { label: "Adress", value: "Drottninggatan 21" },
        { label: "Betyg", value: "4,8 av 5 (391)" },
        { label: "Öppet", value: "Mån–fre 10–18" },
        { label: "Instagram", value: "@salong_drottninggatan" }
      ]
    },
    offer: {
      id: "tjanster",
      kicker: "Tjänster & priser",
      title: "Klippning för vardag och fest",
      intro:
        "Ett urval av tjänsterna. Fler alternativ, som maskinklippning och extra långt hår, finns på bokningssidan.",
      items: [
        { name: "Herrklippning & styling", desc: "Klippning med styling, 30 minuter.", price: "360 kr" },
        { name: "Skinfade", desc: "Fade med maskin och kniv, från 30 minuter.", price: "Från 360 kr" },
        { name: "Skäggtrimning", desc: "Formning och trimning av skägg, 30 minuter.", price: "290 kr" },
        { name: "Hårklippning med skägg", desc: "Klippning och skägg i samma besök, 60 minuter.", price: "590 kr" },
        { name: "Pensionärer", desc: "Klippning för pensionärer, 30 minuter.", price: "300 kr" },
        { name: "Studenter & ungdomar", desc: "Klippning för studenter och ungdomar, 30 minuter.", price: "340 kr" }
      ],
      note:
        'Priser och tider enligt <a href="https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295" target="_blank" rel="noopener">Bokadirekt</a> (december 2026). E-post: <span class="placeholder">[att komplettera]</span>.'
    },
    gallery: {
      kicker: "Från Instagram",
      title: "Klippningar & produkter",
      intro: "Bilderna är hämtade från kontots egna inlägg.",
      items: [
        { src: "/assets/img/salongdrottninggatan/salong-4.jpg", alt: "Svartvit bild av herrklippning med volym", caption: "Klassisk herrklippning" },
        { src: "/assets/img/salongdrottninggatan/salong-1.jpg", alt: "Hårvårdsprodukter i hyllan på salongen", caption: "Produkter" },
        { src: "/assets/img/salongdrottninggatan/salong-2.jpg", alt: "Produkthylla på salongen", caption: "I salongen" },
        { src: "/assets/img/salongdrottninggatan/salong-5.jpg", alt: "Klippning med maskin bakifrån", caption: "Maskinklippning" },
        { src: "/assets/img/salongdrottninggatan/salong-6.jpg", alt: "Fade och skäggstyling", caption: "Fade" }
      ]
    },
    visit: {
      id: "hitta-hit",
      kicker: "Hitta hit",
      title: "Öppettider & bokning",
      hours: [
        { day: "Måndag–fredag", time: "10–18", days: [1, 2, 3, 4, 5] },
        { day: "Lördag", time: "10–16", days: [6] },
        { day: "Söndag", time: "Stängt", closed: true, days: [0] }
      ],
      hoursNote:
        "Enligt Bokadirekt (november 2026). Kontrollera aktuella tider vid bokning.",
      addressLine1: "Drottninggatan 21",
      addressLine2: "702 10 Örebro",
      phone: "019-611 00 66",
      phoneLabel: "Telefon (Bolagsfakta)",
      contactNote:
        "Bokadirekt visar maskerat nummer; numret ovan är hämtat från Bolagsfakta och behöver bekräftas. E-post: [att komplettera].",
      actions: [
        { label: "Boka på Bokadirekt", href: "https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295", style: "primary", icon: "calendar" },
        { label: "Följ på Instagram", href: "https://www.instagram.com/salong_drottninggatan/", style: "ghost", icon: "instagram" },
        { label: "Vägbeskrivning", href: "https://www.google.com/maps/search/?api=1&query=Drottninggatan+21%2C+702+10+%C3%96rebro", style: "ghost", icon: "pin" }
      ]
    },
    cta: {
      title: "Boka din tid i city",
      text: "Herrklippning, skinfade och skägg på Drottninggatan 21. Boka direkt via Bokadirekt."
    },
    demoNote:
      "Demosida framtagen till Alvin. Bilderna kommer från @salong_drottninggatan på Instagram. Öppettider, tjänster och priser är hämtade från Bokadirekt i december 2026; telefonnummer från Bolagsfakta. Uppgifterna behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild.",
    overviewSummary:
      "Barbershop och frisör på Drottninggatan med herrklippning, skinfade och skägg. Aktivt Instagram med inlägg 27 november 2026.",
    overviewProof: "Bio länkar endast till Bokadirekt · salongdrottninggatan.se ej registrerad"
  }
];
