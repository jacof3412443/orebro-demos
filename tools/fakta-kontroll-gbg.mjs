// Fakta- och innehållskontroll för de fyrtio Göteborgs-sidorna (site/dist/v4/<slug>/).
// Kör: node tools/fakta-kontroll-v4-nya2.mjs  (från orebro-demos/, efter npm run build)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const DIST = path.resolve('site/dist');
const BASE_URL = 'https://jacof3412443.github.io/orebro-demos';
const BASE_PATH = '/orebro-demos';
const FOOTER_LINE = 'Demoversion. Uppgifterna är hämtade från publika källor, december 2026.';

const read = (rel) => fs.readFileSync(path.join(DIST, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(DIST, rel));
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const forbiddenPatterns = [
  [/\boas\b/i, 'oas'],
  [/\bpassion\b/i, 'passion'],
  [/\bupplevelse\b/i, 'upplevelse'],
  [/\bminnesvärd\b/i, 'minnesvärd'],
  [/\bholistisk\b/i, 'holistisk'],
  [/\bskräddarsydd\b/i, 'skräddarsydd'],
  [/\balvin\b/i, 'Alvin'],
  [/\bchalet\b/i, 'Chalet'],
  [/\bdemosida\b/i, 'Demosida'],
  [/\bordbild\b/i, 'ordbild']
];
const forbiddenPhrases = ['brinner för', 'där kvalitet möter', 'nästa nivå', 'välkommen till upplevelsen', 'fyll i'];
const forbiddenChars = ['—', '!', '[', ']'];

const checks = {
  "cafe-rosa-mi": {
    "name": "Café Rosa Mi",
    "type": "CafeOrCoffeeShop",
    "phone": "+4631223040",
    "street": "Nansensgatan 2",
    "postal": "417 41",
    "locality": "Göteborg",
    "must": [
      "Café Rosa Mi",
      "Nansensgatan 2",
      "417 41 Göteborg",
      "031-22 30 40"
    ],
    "links": [
      "https://www.instagram.com/cafe.rosami/",
      "https://www.caferosami.se/"
    ],
    "logo": "logos/cafe-rosa-mi.png"
  },
  "brogyllen": {
    "name": "Brogyllen",
    "type": "Bakery",
    "phone": null,
    "street": "Västra Hamngatan 2",
    "postal": "411 17",
    "locality": "Göteborg",
    "must": [
      "Brogyllen",
      "Västra Hamngatan 2",
      "411 17 Göteborg"
    ],
    "links": [
      "https://www.instagram.com/brogyllen/",
      "https://brogyllen.se/"
    ],
    "logo": "logos/brogyllen.png",
    "noPhone": true
  },
  "bhoga": {
    "name": "Bhoga",
    "type": "Restaurant",
    "phone": "+4631138018",
    "street": "Norra Hamngatan 10",
    "postal": "411 14",
    "locality": "Göteborg",
    "must": [
      "Bhoga",
      "Norra Hamngatan 10",
      "411 14 Göteborg",
      "031-13 80 18"
    ],
    "links": [
      "https://www.instagram.com/restaurang_bhoga/",
      "https://bhoga.se/"
    ],
    "logo": "logos/bhoga.png"
  },
  "berzelius-bar-matsal": {
    "name": "Berzelius Bar & Matsal",
    "type": "Restaurant",
    "phone": "+4631160030",
    "street": "Södra Vägen 20",
    "postal": "412 54",
    "locality": "Göteborg",
    "must": [
      "Berzelius Bar & Matsal",
      "Södra Vägen 20",
      "412 54 Göteborg",
      "031-16 00 30"
    ],
    "links": [
      "https://www.instagram.com/berzeliusbar/",
      "https://www.berzeliusbar.se/"
    ],
    "logo": "logos/berzelius-bar-matsal.png"
  },
  "buenos-aires-steakhouse": {
    "name": "Buenos Aires Argentine Steakhouse",
    "type": "Restaurant",
    "phone": "+46313810920",
    "street": "Berzeliigatan 19",
    "postal": "412 53",
    "locality": "Göteborg",
    "must": [
      "Buenos Aires Argentine Steakhouse",
      "Berzeliigatan 19",
      "412 53 Göteborg",
      "031-381 09 20"
    ],
    "links": [
      "https://www.instagram.com/buenosairesgoteborg/",
      "https://buenosairesgbg.se/"
    ],
    "logo": "logos/buenos-aires-steakhouse.png"
  },
  "cong-tai": {
    "name": "Cong Tai",
    "type": "Restaurant",
    "phone": "+4631168802",
    "street": "Vasagatan 11",
    "postal": "411 24",
    "locality": "Göteborg",
    "must": [
      "Cong Tai",
      "Vasagatan 11",
      "411 24 Göteborg",
      "031-16 88 02"
    ],
    "links": [
      "https://www.instagram.com/congtai.se/",
      "https://www.congtai.se/"
    ],
    "logo": "logos/cong-tai.png"
  },
  "contrast-public-house": {
    "name": "Contrast Public House",
    "type": "Restaurant",
    "phone": "+46734431571",
    "street": "Tredje Långgatan 16",
    "postal": "413 03",
    "locality": "Göteborg",
    "must": [
      "Contrast Public House",
      "Tredje Långgatan 16",
      "413 03 Göteborg",
      "073-443 15 71"
    ],
    "links": [
      "https://www.instagram.com/contrastgbg/",
      "https://www.contrastgbg.se/"
    ],
    "logo": "logos/contrast-public-house.png"
  },
  "danilo-restaurang": {
    "name": "Danilo Restaurang",
    "type": "Restaurant",
    "phone": "+4631201622",
    "street": "Skånegatan 16B",
    "postal": "411 40",
    "locality": "Göteborg",
    "must": [
      "Danilo Restaurang",
      "Skånegatan 16B",
      "411 40 Göteborg",
      "031-20 16 22"
    ],
    "links": [
      "https://www.instagram.com/danilorestaurang/",
      "https://danilorestaurang.se/"
    ],
    "logo": "logos/danilo-restaurang.png"
  },
  "epoque": {
    "name": "Epoque",
    "type": "Restaurant",
    "phone": "+46313186600",
    "street": "Södra Vägen 8",
    "postal": "412 54",
    "locality": "Göteborg",
    "must": [
      "Epoque",
      "Södra Vägen 8",
      "412 54 Göteborg",
      "031-318 66 00"
    ],
    "links": [
      "https://www.instagram.com/epoquegbg/",
      "https://epoquegbg.se/"
    ],
    "logo": "logos/epoque.png"
  },
  "fiskekrogen": {
    "name": "Fiskekrogen",
    "type": "Restaurant",
    "phone": "+4631101005",
    "street": "Lilla torget 1",
    "postal": "411 18",
    "locality": "Göteborg",
    "must": [
      "Fiskekrogen",
      "Lilla torget 1",
      "411 18 Göteborg",
      "031-10 10 05"
    ],
    "links": [
      "https://www.instagram.com/fiskekrogengbg/",
      "https://fiskekrogen.se/"
    ],
    "logo": "logos/fiskekrogen.png"
  },
  "fontana-di-trevi": {
    "name": "Fontana Di Trevi",
    "type": "Restaurant",
    "phone": "+4631137372",
    "street": "Kungsgatan 6B",
    "postal": "411 19",
    "locality": "Göteborg",
    "must": [
      "Fontana Di Trevi",
      "Kungsgatan 6B",
      "411 19 Göteborg",
      "031-13 73 72"
    ],
    "links": [
      "https://www.instagram.com/fontanaditrevi.se/",
      "https://fontanaditrevi.se/"
    ],
    "logo": "logos/fontana-di-trevi.png"
  },
  "la-terrazza": {
    "name": "La Terrazza",
    "type": "Restaurant",
    "phone": "+4631188288",
    "street": "Sten Sturegatan 19",
    "postal": "412 52",
    "locality": "Göteborg",
    "must": [
      "La Terrazza",
      "Sten Sturegatan 19",
      "412 52 Göteborg",
      "031-18 82 88"
    ],
    "links": [
      "https://www.instagram.com/laterrazza_gbg/",
      "https://www.laterrazza.se/"
    ],
    "logo": "logos/la-terrazza.png"
  },
  "piazzarella": {
    "name": "Piazzarella",
    "type": "Restaurant",
    "phone": "+46317888801",
    "street": "Lindholmshamnen 30",
    "postal": "417 56",
    "locality": "Göteborg",
    "must": [
      "Piazzarella",
      "Lindholmshamnen 30",
      "417 56 Göteborg",
      "031-788 88 01"
    ],
    "links": [
      "https://www.instagram.com/piazzarellalindholmen/",
      "https://piazzarella.se/"
    ],
    "logo": "logos/piazzarella.png"
  },
  "sjomagasinet": {
    "name": "Sjömagasinet",
    "type": "Restaurant",
    "phone": "+46317755920",
    "street": "Adolf Edelsvärds gata 5",
    "postal": "414 51",
    "locality": "Göteborg",
    "must": [
      "Sjömagasinet",
      "Adolf Edelsvärds gata 5",
      "414 51 Göteborg",
      "031-775 59 20"
    ],
    "links": [
      "https://www.instagram.com/sjomagasinet/",
      "https://sjomagasinet.se/"
    ],
    "logo": "logos/sjomagasinet.png"
  },
  "smultron-tang": {
    "name": "Smultron & Tång",
    "type": "Restaurant",
    "phone": "+4652321720",
    "street": "Västra Kajen 11",
    "postal": "451 79",
    "locality": "Grundsund",
    "must": [
      "Smultron & Tång",
      "Västra Kajen 11",
      "451 79 Grundsund",
      "0523-21720"
    ],
    "links": [
      "https://www.instagram.com/smultron_och_tang/",
      "https://www.smultrontang.se/"
    ],
    "logo": "logos/smultron-tang.png"
  },
  "vra": {
    "name": "VRÅ",
    "type": "Restaurant",
    "phone": "+4631619000",
    "street": "Drottningtorget 10",
    "postal": "411 03",
    "locality": "Göteborg",
    "must": [
      "VRÅ",
      "Drottningtorget 10",
      "411 03 Göteborg",
      "031-61 90 00"
    ],
    "links": [
      "https://www.instagram.com/restaurangvra/",
      "https://restaurangvra.se/"
    ],
    "logo": "logos/vra.png"
  },
  "push": {
    "name": "PUSH",
    "type": "Restaurant",
    "phone": null,
    "street": "Kungsportsavenyen 11",
    "postal": "411 36",
    "locality": "Göteborg",
    "must": [
      "PUSH",
      "Kungsportsavenyen 11",
      "411 36 Göteborg"
    ],
    "links": [
      "https://www.instagram.com/pushgbg/",
      "https://www.push.se/"
    ],
    "logo": "logos/push.png",
    "noPhone": true
  },
  "blondify": {
    "name": "Blondify",
    "type": "HairSalon",
    "phone": "+46700698800",
    "street": "Götabergsgatan 20A",
    "postal": "411 34",
    "locality": "Göteborg",
    "must": [
      "Blondify",
      "Götabergsgatan 20A",
      "411 34 Göteborg",
      "070-069 88 00"
    ],
    "links": [
      "https://www.instagram.com/blondifysalong/",
      "https://blondify.se/"
    ],
    "logo": "logos/blondify.png"
  },
  "frisormastarn": {
    "name": "Frisörmästar'n",
    "type": "HairSalon",
    "phone": "+4631240010",
    "street": "Karl Johansgatan 15",
    "postal": "414 59",
    "locality": "Göteborg",
    "must": [
      "Frisörmästar'n",
      "Karl Johansgatan 15",
      "414 59 Göteborg",
      "031-24 00 10"
    ],
    "links": [
      "https://www.instagram.com/frisormastarn/",
      "https://www.frisormastarn.se/"
    ],
    "logo": "logos/frisormastarn.png"
  },
  "hos-tina": {
    "name": "Hos Tina",
    "type": "HairSalon",
    "phone": "+4631554230",
    "street": "Arvesgärde 7-8",
    "postal": "417 44",
    "locality": "Göteborg",
    "must": [
      "Hos Tina",
      "Arvesgärde 7-8",
      "417 44 Göteborg",
      "031-55 42 30"
    ],
    "links": [
      "https://www.instagram.com/hos_tina/",
      "https://hostina.se/"
    ],
    "logo": "logos/hos-tina.png"
  },
  "joci-hairstudio": {
    "name": "JoCi HairStudio",
    "type": "HairSalon",
    "phone": "+4631221310",
    "street": "Monsungatan 52",
    "postal": "417 66",
    "locality": "Göteborg",
    "must": [
      "JoCi HairStudio",
      "Monsungatan 52",
      "417 66 Göteborg",
      "031-221 310"
    ],
    "links": [
      "https://www.instagram.com/jocihairstudio/",
      "https://jocihairstudio.se/"
    ],
    "logo": "logos/joci-hairstudio.png"
  },
  "klipphuset": {
    "name": "Klipphuset",
    "type": "HairSalon",
    "phone": "+4631511130",
    "street": "Hallegatan 13",
    "postal": "417 02",
    "locality": "Göteborg",
    "must": [
      "Klipphuset",
      "Hallegatan 13",
      "417 02 Göteborg",
      "031-51 11 30"
    ],
    "links": [
      "https://www.instagram.com/klipphuset.se/",
      "https://www.klipphuset.se/"
    ],
    "logo": "logos/klipphuset.png"
  },
  "lycka": {
    "name": "Lycka",
    "type": "HairSalon",
    "phone": "+4631158448",
    "street": "Odinsgatan 28",
    "postal": "411 03",
    "locality": "Göteborg",
    "must": [
      "Lycka",
      "Odinsgatan 28",
      "411 03 Göteborg",
      "031-158 448"
    ],
    "links": [
      "https://www.instagram.com/lyckafrisor/",
      "https://lyckafrisor.se/"
    ],
    "logo": "logos/lycka.png"
  },
  "made-by-individ": {
    "name": "Made by Individ",
    "type": "HairSalon",
    "phone": "+4631140551",
    "street": "Linnégatan 31",
    "postal": "413 04",
    "locality": "Göteborg",
    "must": [
      "Made by Individ",
      "Linnégatan 31",
      "413 04 Göteborg",
      "031-14 05 51"
    ],
    "links": [
      "https://www.instagram.com/made.by.individ/",
      "https://madebyindivid.se/"
    ],
    "logo": "logos/made-by-individ.png"
  },
  "studio-bonbon": {
    "name": "Studio Bonbon",
    "type": "HairSalon",
    "phone": "+4631123132",
    "street": "Linnégatan 5",
    "postal": "413 04",
    "locality": "Göteborg",
    "must": [
      "Studio Bonbon",
      "Linnégatan 5",
      "413 04 Göteborg",
      "031-12 31 32"
    ],
    "links": [
      "https://www.instagram.com/bonbongbg/",
      "https://studiobonbon.se/"
    ],
    "logo": "logos/studio-bonbon.png"
  },
  "sultan-barbershop": {
    "name": "Sultan Barbershop",
    "type": "HairSalon",
    "phone": "+46762498362",
    "street": "Drottninggatan 71",
    "postal": "411 07",
    "locality": "Göteborg",
    "must": [
      "Sultan Barbershop",
      "Drottninggatan 71",
      "411 07 Göteborg",
      "076-249 83 62"
    ],
    "links": [
      "https://www.instagram.com/sultanbarbershopgbg/",
      "https://www.sultanbarbershop.se/"
    ],
    "logo": "logos/sultan-barbershop.png"
  },
  "studio-kruna": {
    "name": "Studio Kruna",
    "type": "HairSalon",
    "phone": "+46760864962",
    "street": "Vasaplatsen 8",
    "postal": "411 34",
    "locality": "Göteborg",
    "must": [
      "Studio Kruna",
      "Vasaplatsen 8",
      "411 34 Göteborg",
      "076-086 49 62"
    ],
    "links": [
      "https://www.instagram.com/studio_kruna_/",
      "https://studiokruna.se/"
    ],
    "logo": "logos/studio-kruna.png"
  },
  "albrekts-guld": {
    "name": "Albrekts Guld",
    "type": "Store",
    "phone": "+46317124426",
    "street": "Kungsgatan 44",
    "postal": "411 15",
    "locality": "Göteborg",
    "must": [
      "Albrekts Guld",
      "Kungsgatan 44",
      "411 15 Göteborg",
      "031-712 44 26"
    ],
    "links": [
      "https://www.instagram.com/albrekts_guld/",
      "https://www.albrektsguld.se/"
    ],
    "logo": "logos/albrekts-guld.png"
  },
  "claessons-tratjara": {
    "name": "Claessons Trätjära",
    "type": "Store",
    "phone": "+46317114287",
    "street": "Stenkolsgatan 5",
    "postal": "417 07",
    "locality": "Göteborg",
    "must": [
      "Claessons Trätjära",
      "Stenkolsgatan 5",
      "417 07 Göteborg",
      "031-711 42 87"
    ],
    "links": [
      "https://www.instagram.com/claessonstratjara/",
      "https://claessons.com/"
    ],
    "logo": "logos/claessons-tratjara.png"
  },
  "floras": {
    "name": "Flora's i Göteborg",
    "type": "Store",
    "phone": "+46725474221",
    "street": "Guldmyntsgatan 42",
    "postal": "414 81",
    "locality": "Göteborg",
    "must": [
      "Flora's i Göteborg",
      "Guldmyntsgatan 42",
      "414 81 Göteborg",
      "072-547 42 21"
    ],
    "links": [
      "https://www.instagram.com/florasigoteborg/",
      "https://www.florasigoteborg.com/"
    ],
    "logo": "logos/floras.png"
  },
  "farg-tapetspecialisten": {
    "name": "Färg & Tapetspecialisten",
    "type": "Store",
    "phone": "+4631223343",
    "street": "Backavägen 1",
    "postal": "417 30",
    "locality": "Göteborg",
    "must": [
      "Färg & Tapetspecialisten",
      "Backavägen 1",
      "417 30 Göteborg",
      "031-22 33 43",
      "Sedan 2004",
      "Jonas Adolfsson",
      "Backaplan",
      "07–18",
      "10–16",
      "11–15"
    ],
    "links": [
      "https://www.instagram.com/fargotapetspecialisten/",
      "https://www.fargotapetspecialisten.se/"
    ],
    "logo": "logos/farg-tapetspecialisten.png"
  },
  "goteborgs-zoologiska": {
    "name": "Göteborgs Zoologiska",
    "type": "Store",
    "phone": "+4631258848",
    "street": "Kaggeledstorget 2",
    "postal": "416 74",
    "locality": "Göteborg",
    "must": [
      "Göteborgs Zoologiska",
      "Kaggeledstorget 2",
      "416 74 Göteborg",
      "031-25 88 48",
      "Mathias Larsson",
      "ZOORF",
      "Störst i Göteborg på reptiler",
      "11–18",
      "11–15",
      "reptilrum"
    ],
    "links": [
      "https://www.instagram.com/goteborgszoologiska/",
      "https://www.gbgzoo.se/"
    ],
    "logo": "logos/goteborgs-zoologiska.png"
  },
  "holmens-marknad": {
    "name": "Holmens Marknad",
    "type": "Store",
    "phone": "+4631154880",
    "street": "Ryttmästaregatan 3",
    "postal": "415 05",
    "locality": "Göteborg",
    "must": [
      "Holmens Marknad",
      "Ryttmästaregatan 3",
      "415 05 Göteborg",
      "031-15 48 80",
      "Sedan 1997",
      "29 år",
      "SKF",
      "Bellevue",
      "Spårvagn",
      "Gratis parkering",
      "11–18",
      "11–16"
    ],
    "links": [
      "https://www.instagram.com/holmensmarknad_butik/",
      "https://www.holmensmarknad.se/"
    ],
    "logo": "logos/holmens-marknad.png"
  },
  "joakims-mynt-guld": {
    "name": "Joakims Mynt & Guld",
    "type": "Store",
    "phone": "+4631121258",
    "street": "Linnégatan 52",
    "postal": "413 08",
    "locality": "Göteborg",
    "must": [
      "Joakims Mynt & Guld",
      "Linnégatan 52",
      "413 08 Göteborg",
      "031-12 12 58",
      "Sedan 1984",
      "1984",
      "Sveriges Mynthandlares Förening",
      "Antikhallarna",
      "Västra Hamngatan 6",
      "11–17",
      "11–15",
      "070-336 12 20"
    ],
    "links": [
      "https://www.instagram.com/joakimsmyntochguld/",
      "https://joakimsmyntochguld.se/"
    ],
    "logo": "logos/joakims-mynt-guld.png"
  },
  "la-fleuriste": {
    "name": "La Fleuriste",
    "type": "Store",
    "phone": "+46317112082",
    "street": "Aschebergsgatan 17",
    "postal": "411 27",
    "locality": "Göteborg",
    "must": [
      "La Fleuriste",
      "Aschebergsgatan 17",
      "411 27 Göteborg",
      "031-711 20 82",
      "sedan 1912",
      "Aschebergsgatan 17",
      "Vasastan",
      "Blommogram",
      "10–18",
      "10–17",
      "12–16"
    ],
    "links": [
      "https://www.instagram.com/lafleuriste/",
      "https://www.lafleuriste.se/"
    ],
    "logo": "logos/la-fleuriste.png"
  },
  "runerstrand": {
    "name": "Runerstrand",
    "type": "Store",
    "phone": "+46704471298",
    "street": "Vestagatan 9",
    "postal": "416 48",
    "locality": "Göteborg",
    "must": [
      "Runerstrand",
      "Vestagatan 9",
      "416 48 Göteborg",
      "070-447 12 98",
      "nätbutik",
      "MP Tech AB",
      "Vestagatan 9",
      "09–21",
      "Klarna",
      "ingen fysisk butik"
    ],
    "links": [
      "https://www.instagram.com/runerstrand/",
      "https://runerstrand.se/"
    ],
    "logo": "logos/runerstrand.png"
  },
  "solglantan": {
    "name": "Solgläntan",
    "type": "Store",
    "phone": "+4631129092",
    "street": "Skårsgatan 48",
    "postal": "412 69",
    "locality": "Göteborg",
    "must": [
      "Solgläntan",
      "Skårsgatan 48",
      "412 69 Göteborg",
      "031-12 90 92",
      "sedan 1989",
      "Haga",
      "handmålade matgrupper",
      "Skårsgatan 48",
      "11–18",
      "11–17",
      "11–14"
    ],
    "links": [
      "https://www.instagram.com/solglantaninredning/",
      "https://solglantan.se/"
    ],
    "logo": "logos/solglantan.png"
  },
  "thorensinterior": {
    "name": "Thorensinterior",
    "type": "Store",
    "phone": "+46317020973",
    "street": "Södra Långvägen 23",
    "postal": "443 38",
    "locality": "Lerum",
    "must": [
      "Thorensinterior",
      "Södra Långvägen 23",
      "443 38 Lerum",
      "031-702 09 73",
      "Södra Långvägen 23",
      "443 38 Lerum",
      "tio års erfarenhet",
      "Konsultation",
      "Solskydd",
      "Montering"
    ],
    "links": [
      "https://www.instagram.com/thorensinterior/",
      "https://www.thorensinterior.se/"
    ],
    "logo": "logos/thorensinterior.png"
  },
  "remanns": {
    "name": "Remanns Högtidkläder",
    "type": "Store",
    "phone": "+4631145852",
    "street": "Linnégatan 2–4",
    "postal": "413 04",
    "locality": "Göteborg",
    "must": [
      "Remanns Högtidkläder",
      "Linnégatan 2–4",
      "413 04 Göteborg",
      "031-14 58 52",
      "sedan 1948",
      "Linnégatan 2–4",
      "dambutik",
      "herrbutik",
      "10–18",
      "11–15",
      "Skrädderi"
    ],
    "links": [
      "https://www.instagram.com/remanns/",
      "https://www.remanns.se/"
    ],
    "logo": "logos/remanns.png"
  },
  "tinna": {
    "name": "Tinna",
    "type": "Store",
    "phone": "+46317113516",
    "street": "Kungsgatan 56",
    "postal": "411 08",
    "locality": "Göteborg",
    "must": [
      "Tinna",
      "Kungsgatan 56",
      "411 08 Göteborg",
      "031-711 35 16",
      "Svenskt Tenn",
      "Josef Frank",
      "Estrid Ericson",
      "Kungsgatan 56",
      "10–18",
      "10–17",
      "11–16"
    ],
    "links": [
      "https://www.instagram.com/tinnainredning/",
      "https://tinna.se/"
    ],
    "logo": "logos/tinna.png"
  }
};

const earlier = ["tt-nails","gh-nails","mia-vu-beauty","skonhetsstuga","sadaf-brows-beauty","amazing-orebro","klippstugan-zina","tarees-barbershop","diyar-barbershop","piercing-orebro","terazza","wasa-kallarn","mona-pizzeria","cafe-mitt-i-smeten","fm-bistro","restaurang-erbil","levelup","stallbacken-design","aterbruket-lindbacka","continyou-design-vintage","kafe-karsbjer","bai-cha","hairbykiiba","rs-barber","salong-drottninggatan","lalisa-salong","almstedts-beauty","erikas-skonhet","gull-salong","the-beauty-shop","cosmos-ink-studio","kabuls-horn","jennys-bageri","kavalkad","nya-bananamoon","bara-vara-coffeeshop","pizzeria-galejan","spicy-kitchen","wadkopings-handelsbod","frokens","hans-hakanskor","rocking-retro","milia-jewellery","stellarum","gerdas-blomster","blommeriet","gladje-design","showcase-nails-orebro","mymy-nails","studion","kenzai-beauty-clinic","beauty-by-s","setara-beauty-bar","fix-m-beauty-station","evinsbeauty","goldfinger-barber","ab-barbershop-vaster","studio-svahn","southcut-barbershop","essenza-clinic-head-spa"];
const allowedHosts = ["www.instagram.com","instagram.com","www.facebook.com","www.google.com","maps.google.com","www.caferosami.se","brogyllen.se","bhoga.se","www.berzeliusbar.se","buenosairesgbg.se","www.congtai.se","www.contrastgbg.se","danilorestaurang.se","epoquegbg.se","fiskekrogen.se","fontanaditrevi.se","www.laterrazza.se","piazzarella.se","sjomagasinet.se","www.smultrontang.se","restaurangvra.se","www.push.se","blondify.se","www.frisormastarn.se","hostina.se","jocihairstudio.se","www.klipphuset.se","lyckafrisor.se","madebyindivid.se","studiobonbon.se","www.sultanbarbershop.se","studiokruna.se","www.albrektsguld.se","claessons.com","www.florasigoteborg.com","www.fargotapetspecialisten.se","www.gbgzoo.se","www.holmensmarknad.se","joakimsmyntochguld.se","www.lafleuriste.se","runerstrand.se","solglantan.se","www.thorensinterior.se","www.remanns.se","tinna.se"];
const EXTRA_ALLOWED_HOSTS = ['jacof3412443.github.io'];

let fails = 0;
const fail = (msg) => {
  fails++;
  console.log('  FEL: ' + msg);
};

const meta = (html, property) => {
  const re = new RegExp(`<meta\\s+(?:property|name)="${property}"\\s+content="([^"]*)"`, 'i');
  return ((html.match(re) || [])[1] || '').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'");
};

const require = createRequire(path.resolve('site/package.json'));
let sharp = null;
try {
  sharp = require('sharp');
} catch {
  sharp = null;
}

const seen = { title: new Map(), description: new Map(), 'og:image': new Map() };

function checkText(html, label) {
  const visible = text(html);
  for (const [re, word] of forbiddenPatterns) if (re.test(visible)) fail(`${label}: förbjudet ord "${word}" i texten`);
  for (const phrase of forbiddenPhrases) if (visible.toLowerCase().includes(phrase)) fail(`${label}: förbjuden fras "${phrase}"`);
  for (const ch of forbiddenChars) if (visible.includes(ch)) fail(`${label}: förbjudet tecken "${ch}" i texten`);

  const attrs = [
    (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '',
    meta(html, 'description'),
    ...Array.from(html.matchAll(/\balt="([^"]*)"/g)).map((m) => m[1]),
    ...Array.from(html.matchAll(/\baria-label="([^"]*)"/g)).map((m) => m[1])
  ].map((s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'"));

  for (const value of attrs) {
    for (const [re, word] of forbiddenPatterns) if (re.test(value)) fail(`${label}: förbjudet ord "${word}" i titel, meta eller alt`);
    for (const phrase of forbiddenPhrases) if (value.toLowerCase().includes(phrase)) fail(`${label}: förbjuden fras "${phrase}" i titel, meta eller alt`);
    for (const ch of forbiddenChars) if (value.includes(ch)) fail(`${label}: förbjudet tecken "${ch}" i titel, meta eller alt`);
  }
}

for (const [slug, c] of Object.entries(checks)) {
  console.log(`v4/${slug}`);
  const rel = `v4/${slug}/index.html`;
  if (!exists(rel)) {
    fail(`v4/${slug}: sidan saknas i dist (${rel})`);
    continue;
  }
  const html = read(rel);
  const visible = text(html);
  const canonical = `${BASE_URL}/v4/${slug}/`;

  for (const m of c.must) if (!visible.includes(m)) fail(`v4/${slug}: saknar "${m}"`);
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${`${c.street}, ${c.postal} ${c.locality}`}`;
  const hrefs = Array.from(html.matchAll(/href="([^"]+)"/g)).map((m) => m[1].replace(/&amp;/g, '&'));
  const norm = (s) => {
    try {
      return decodeURIComponent(s.replace(/\+/g, ' '));
    } catch {
      return s;
    }
  };
  const normalizedHrefs = hrefs.map(norm);
  for (const l of [...c.links, mapLink]) {
    if (!normalizedHrefs.includes(norm(l))) fail(`v4/${slug}: länken saknas: ${l}`);
  }
  if (c.logo && !html.includes(c.logo)) fail(`v4/${slug}: logotypen saknas i sidan: ${c.logo}`);
  if (c.logo && !exists(c.logo)) fail(`v4/${slug}: logotypen saknas i dist: ${c.logo}`);

  // Grundmetadata
  if (!/<html lang="sv"/.test(html)) fail(`v4/${slug}: lang="sv" saknas`);
  if (!/<meta name="robots" content="noindex, nofollow"/.test(html)) fail(`v4/${slug}: noindex, nofollow saknas`);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`v4/${slug}: title saknas`);
  if (!meta(html, 'description')) fail(`v4/${slug}: meta description saknas`);
  if (!/<link rel="canonical" href="([^"]+)"/.test(html) || !html.includes(`<link rel="canonical" href="${canonical}">`)) {
    fail(`v4/${slug}: canonical är fel, ska vara ${canonical}`);
  }
  if (!html.includes(`<meta property="og:url" content="${canonical}">`)) fail(`v4/${slug}: og:url är fel`);
  if (!meta(html, 'og:title') || !meta(html, 'og:description') || !meta(html, 'og:image')) fail(`v4/${slug}: og-taggar saknas`);
  if (meta(html, 'og:locale') !== 'sv_SE') fail(`v4/${slug}: og:locale är inte sv_SE`);
  if (meta(html, 'og:site_name') !== c.name) fail(`v4/${slug}: og:site_name är inte "${c.name}"`);
  if (meta(html, 'twitter:card') !== 'summary_large_image') fail(`v4/${slug}: twitter:card är fel`);
  if (meta(html, 'twitter:image') !== meta(html, 'og:image')) fail(`v4/${slug}: twitter:image skiljer sig från og:image`);

  // Unika titlar, beskrivningar och og-bilder
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
  for (const [key, value] of [
    ['title', title],
    ['description', meta(html, 'description')],
    ['og:image', meta(html, 'og:image')]
  ]) {
    if (seen[key].has(value)) fail(`v4/${slug}: ${key} är inte unik (samma som ${seen[key].get(value)})`);
    else seen[key].set(value, slug);
  }

  // OG-bild, favicon och apple-touch
  const ogUrl = meta(html, 'og:image');
  const ogRel = ogUrl.replace(`${BASE_URL}/`, '');
  if (!ogUrl.startsWith(`${BASE_URL}/og/`) || !exists(ogRel)) {
    fail(`v4/${slug}: og-bilden saknas i dist eller ligger fel: ${ogUrl}`);
  } else if (sharp) {
    const m = await sharp(path.join(DIST, ogRel)).metadata();
    if (m.width !== 1200 || m.height !== 630) fail(`v4/${slug}: og-bilden är ${m.width}x${m.height}, ska vara 1200x630`);
  }
  const icon = (html.match(/<link rel="icon"[^>]*href="([^"]+)"/) || [])[1] || '';
  const apple = (html.match(/<link rel="apple-touch-icon"[^>]*href="([^"]+)"/) || [])[1] || '';
  for (const [kind, value] of [['favicon', icon], ['apple-touch', apple]]) {
    if (!value.startsWith(`${BASE_PATH}/logos/`)) fail(`v4/${slug}: ${kind} ligger utanför /logos/`);
    else if (!exists(value.replace(`${BASE_PATH}/`, ''))) fail(`v4/${slug}: ${kind} saknas i dist: ${value}`);
  }

  // En h1
  const h1s = (html.match(/<h1\b/g) || []).length;
  if (h1s !== 1) fail(`v4/${slug}: ska ha exakt en h1, har ${h1s}`);

  // Förbjudna ord och tecken
  checkText(html, `v4/${slug}`);

  // Sidfotens demorad
  const footer = (html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/i) || [])[1] || '';
  if (!footer) fail(`v4/${slug}: sidfot saknas`);
  if (!visible.includes(FOOTER_LINE)) fail(`v4/${slug}: demoraden saknas`);
  if (!text(footer).includes(FOOTER_LINE)) fail(`v4/${slug}: demoraden står inte i sidfoten`);
  if ((visible.match(/Demoversion\./g) || []).length !== 1) fail(`v4/${slug}: demoraden förekommer flera gånger eller utanför sidfoten`);

  // Inga länkar till översikten eller andra demos på bolagets sida
  if (/href="[^"]*\/orebro-demos\/(?:v[1-4]\/)?(?:"|#)/.test(html)) fail(`v4/${slug}: länkar till översikt eller annan demo`);
  if (/href="\/orebro-demos\/v[1-4]\//.test(html)) fail(`v4/${slug}: länkar till en versionsöversikt`);
  for (const other of [...Object.keys(checks), ...earlier]) {
    if (other === slug) continue;
    const re = new RegExp(`(?:href|src|srcset)="[^"]*/orebro-demos/(?:v[1-4]/)?${other}/`);
    if (re.test(html)) fail(`v4/${slug}: länkar eller refererar till annan demo: ${other}`);
  }
  if (/<a\b[^>]*href="\/orebro-demos\//.test(html)) fail(`v4/${slug}: har intern länk till annan sida än ankare`);

  // Alla länkar: externa ska öppnas i ny flik, interna ankare ska finnas
  const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g)).map((m) => m[1]));
  const allowedHostsAll = [...allowedHosts, ...EXTRA_ALLOWED_HOSTS];
  for (const tag of Array.from(html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g))) {
    const href = tag[1];
    if (href.startsWith('#')) {
      if (!ids.has(href.slice(1))) fail(`v4/${slug}: ankaret ${href} saknar mål`);
    } else if (href.startsWith('tel:') || href.startsWith('mailto:')) {
      // ok
    } else if (/^https?:\/\//.test(href)) {
      if (!allowedHostsAll.includes(new URL(href).host)) fail(`v4/${slug}: extern värd tillåts inte: ${href}`);
      if (!/target="_blank"/.test(tag[0]) || !/rel="noopener noreferrer"/.test(tag[0])) {
        fail(`v4/${slug}: extern länk saknar target/rel: ${href}`);
      }
    } else {
      fail(`v4/${slug}: oväntad länk: ${href}`);
    }
  }
  if (/http:\/\//.test(html)) fail(`v4/${slug}: okrypterad http-länk finns`);
  for (const m of Array.from(html.matchAll(/(?:href|src|srcset)="(\/[^"]*)"/g))) {
    if (!m[1].startsWith('/orebro-demos/')) fail(`v4/${slug}: rotrelativ adress utan bas: ${m[1].slice(0, 80)}`);
  }

  // Telefon: Jennys ska inte ha något telefonnummer eller ringknapp
  if (c.noPhone) {
    if (/href="tel:/.test(html)) fail(`v4/${slug}: har tel-länk trots att telefonnummer saknas`);
    if (visible.includes('Ring ')) fail(`v4/${slug}: nämner "Ring " trots att telefonnummer saknas`);
    if (!/<div class="v4-bar v4-bar--single"/.test(html)) fail(`v4/${slug}: Mobilraden saknar enkolumnsläge utan telefon`);
  }

  // Bilder: alt, width/height, filer och srcset-bredder
  const images = Array.from(html.matchAll(/<img\b[^>]*>/g)).map((m) => m[0]);
  let heroImgCount = 0;
  for (const im of images) {
    if (!/\balt="[^"]+"/.test(im)) fail(`v4/${slug}: img saknar alt: ${im.slice(0, 90)}`);
    if (!/\bwidth="\d+"/.test(im) || !/\bheight="\d+"/.test(im)) fail(`v4/${slug}: img saknar width/height: ${im.slice(0, 90)}`);
    if (/fetchpriority="high"/.test(im)) heroImgCount++;
    const src = (im.match(/\bsrc="([^"]+)"/) || [])[1] || '';
    if (src.startsWith(`${BASE_PATH}/logos/`)) {
      if (!exists(src.replace(`${BASE_PATH}/`, ''))) fail(`v4/${slug}: logotypfil saknas i dist: ${src}`);
      continue;
    }
    if (!src.startsWith(`${BASE_PATH}/images/${slug}/`)) fail(`v4/${slug}: bild utanför bolagets bildmapp: ${src}`);
    if (!exists(src.replace(`${BASE_PATH}/`, ''))) fail(`v4/${slug}: bildfil saknas i dist: ${src}`);
    const srcset = (im.match(/\bsrcset="([^"]+)"/) || [])[1] || '';
    const sizes = (im.match(/\bsizes="([^"]+)"/) || [])[1] || '';
    if (srcset) {
      if (!sizes) fail(`v4/${slug}: img med srcset saknar sizes: ${src}`);
      const parts = srcset.split(',').map((s) => s.trim()).filter(Boolean);
      if (parts.length < 2) fail(`v4/${slug}: srcset har för få kandidater: ${src}`);
      let maxWidth = 0;
      for (const part of parts) {
        const [u, w] = part.split(/\s+/);
        if (!u.startsWith(`${BASE_PATH}/images/${slug}/`)) fail(`v4/${slug}: srcset-bild utanför bolagets bildmapp: ${u}`);
        const file = u.replace(`${BASE_PATH}/`, '');
        if (!exists(file)) {
          fail(`v4/${slug}: srcset-fil saknas: ${file}`);
          continue;
        }
        const declared = parseInt(w, 10);
        maxWidth = Math.max(maxWidth, declared);
        if (sharp) {
          const m = await sharp(path.join(DIST, file)).metadata();
          if (m.width !== declared) fail(`v4/${slug}: srcset-bredd stämmer inte för ${file} (${m.width}px, står ${declared}w)`);
        }
      }
      const wAttr = Number((im.match(/\bwidth="(\d+)"/) || [])[1] || 0);
      if (wAttr && maxWidth !== wAttr) fail(`v4/${slug}: width="${wAttr}" matchar inte största srcset-bredden ${maxWidth}w`);
    }
    // Alla bilder ska vara lazy utom hero
    if (!/fetchpriority="high"/.test(im) && !/loading="lazy"/.test(im)) fail(`v4/${slug}: bild utanför hero saknar loading="lazy": ${src}`);
  }
  if (images.length < 3) fail(`v4/${slug}: har för få bilder (${images.length})`);
  if (heroImgCount !== 1) fail(`v4/${slug}: ska ha exakt en hero-bild med fetchpriority high, har ${heroImgCount}`);

  // Typsnitt och hero-preload
  const preloadFonts = Array.from(html.matchAll(/<link rel="preload"[^>]*as="font"[^>]*>/g));
  if (preloadFonts.length !== 1) fail(`v4/${slug}: ska preloada exakt en typsnittsfil, har ${preloadFonts.length}`);
  for (const tag of preloadFonts) {
    const href = (tag[0].match(/href="([^"]+)"/) || [])[1] || '';
    if (!href.startsWith(`${BASE_PATH}/fonts/`)) fail(`v4/${slug}: typsnittspreload ligger utanför /fonts/: ${href}`);
    else if (!exists(href.replace(`${BASE_PATH}/`, ''))) fail(`v4/${slug}: typsnittsfil saknas: ${href}`);
  }
  const preloadImages = Array.from(html.matchAll(/<link rel="preload"[^>]*as="image"[^>]*>/g));
  if (preloadImages.length !== 1) fail(`v4/${slug}: ska preloada exakt en hero-bild, har ${preloadImages.length}`);
  else {
    const tag = preloadImages[0][0];
    if (!/imagesrcset="/.test(tag) || !/imagesizes="/.test(tag)) fail(`v4/${slug}: hero-preload saknar imagesrcset eller imagesizes`);
    if (!/fetchpriority="high"/.test(tag)) fail(`v4/${slug}: hero-preload saknar fetchpriority high`);
  }
  for (const m of Array.from(html.matchAll(/\/orebro-demos\/fonts\/([^"')]+)/g))) {
    if (!exists(`fonts/${m[1]}`)) fail(`v4/${slug}: typsnittsfil saknas: ${m[1]}`);
  }

  // Skript: bara det egna inline-skriptet och JSON-LD
  const scripts = Array.from(html.matchAll(/<script\b[^>]*>/g)).map((m) => m[0]);
  for (const s of scripts) {
    if (/\bsrc=/.test(s)) fail(`v4/${slug}: externt skript: ${s}`);
    if (!/type="application\/ld\+json"/.test(s) && !/^<script(?: is:inline)?>$/.test(s) && s !== '<script>') {
      fail(`v4/${slug}: oväntat skript: ${s}`);
    }
  }

  // JSON-LD
  const blocks = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g));
  if (blocks.length !== 1) {
    fail(`v4/${slug}: ska ha exakt ett JSON-LD-block, har ${blocks.length}`);
  } else {
    let data = null;
    try {
      data = JSON.parse(blocks[0][1]);
    } catch {
      fail(`v4/${slug}: JSON-LD går inte att tolka`);
    }
    if (data) {
      if (Array.isArray(data)) fail(`v4/${slug}: JSON-LD ska vara ett objekt`);
      else {
        if (data['@context'] !== 'https://schema.org') fail(`v4/${slug}: JSON-LD @context är fel`);
        if (data['@type'] !== c.type) fail(`v4/${slug}: JSON-LD @type är "${data['@type']}", ska vara "${c.type}"`);
        if (data['@id'] !== `${canonical}#business`) fail(`v4/${slug}: JSON-LD @id är fel`);
        if (data.name !== c.name) fail(`v4/${slug}: JSON-LD name är "${data.name}", ska vara "${c.name}"`);
        if (data.url !== canonical) fail(`v4/${slug}: JSON-LD url är fel`);
        if (data.image !== `${BASE_URL}/images/${slug}/hero.webp` && data.image !== `${BASE_URL}/images/${slug}/detail-crop.webp`) {
          fail(`v4/${slug}: JSON-LD image är oväntad: ${data.image}`);
        } else if (!exists(data.image.replace(`${BASE_URL}/`, ''))) fail(`v4/${slug}: JSON-LD image saknas i dist`);
        const addr = data.address || {};
        if (addr['@type'] !== 'PostalAddress') fail(`v4/${slug}: JSON-LD address saknar @type PostalAddress`);
        if (addr.streetAddress !== c.street) fail(`v4/${slug}: JSON-LD streetAddress är "${addr.streetAddress}", ska vara "${c.street}"`);
        if (addr.postalCode !== c.postal) fail(`v4/${slug}: JSON-LD postalCode är fel`);
        if (addr.addressLocality !== c.locality) fail(`v4/${slug}: JSON-LD addressLocality är fel`);
        if (addr.addressCountry !== 'SE') fail(`v4/${slug}: JSON-LD addressCountry är inte SE`);
        if (c.phone) {
          if (data.telephone !== c.phone) fail(`v4/${slug}: JSON-LD telephone är "${data.telephone}", ska vara "${c.phone}"`);
        } else if (data.telephone) {
          fail(`v4/${slug}: JSON-LD har telefon trots att nummer saknas`);
        }
        if (!/^https:\/\/www\.google\.com\/maps\//.test(data.hasMap || '')) fail(`v4/${slug}: JSON-LD hasMap saknas eller är fel`);
        if (!Array.isArray(data.sameAs) || data.sameAs.length === 0) fail(`v4/${slug}: JSON-LD sameAs saknas`);
        for (const u of Array.isArray(data.sameAs) ? data.sameAs : []) {
          try {
            const parsed = new URL(u);
            if (parsed.protocol !== 'https:' || !allowedHostsAll.includes(parsed.host)) fail(`v4/${slug}: JSON-LD sameAs har otillåten adress: ${u}`);
            if (!html.includes(`href="${u}"`)) fail(`v4/${slug}: JSON-LD sameAs-adress saknas som länk på sidan: ${u}`);
          } catch {
            fail(`v4/${slug}: JSON-LD sameAs har ogiltig adress: ${u}`);
          }
        }
      }
    }
  }

  console.log(`  ok: ${c.must.length} faktatexter, ${images.length} bilder, ${c.links.length + 1} kontrollerade länkar`);
}

// Översikten /v4/ ska nå de tjugo nya sidorna och behålla de tidigare.
console.log('v4/index');
if (!exists('v4/index.html')) {
  fail('v4/index: översikten saknas');
} else {
  const idx = read('v4/index.html');
  checkText(idx, 'v4/index');
  if (!/<meta name="robots" content="noindex, nofollow"/.test(idx)) fail('v4/index: noindex, nofollow saknas');
  for (const slug of [...Object.keys(checks), ...earlier]) {
    if (!idx.includes(`/orebro-demos/v4/${slug}/`)) fail(`v4/index: listan länkar inte till ${slug}`);
  }
  if (!idx.includes('Fyrtio nya sidor i Göteborg')) fail('v4/index: Göteborgs-sektionen saknas');
  if (!idx.includes('100 bolag. 100')) fail('v4/index: hero säger inte 100 bolag');
  if (!idx.includes('Demoversion. Uppgifterna är hämtade från publika källor, december 2026.')) fail('v4/index: demoraden saknas');
  console.log('  ok: länkar till alla 100 sidor');
  for (const slug of Object.keys(checks)) {
    if (!idx.includes(`/images/${slug}/`)) fail(`v4/index: kortet för ${slug} saknar bild från sin mapp`);
    if (!idx.includes(`Öppna ${checks[slug].name.replace(/&/g, '&amp;')}`)) fail(`v4/index: kortet för ${slug} saknar aria-label`);
  }
}

// V4-layoutens delade CSS och nya bilder ska finnas i dist.
for (const rel of ['images/jennys-bageri/detail-crop-800.webp', 'og/oversikt.jpg']) {
  if (!exists(rel)) fail(`saknar fil i dist: ${rel}`);
}

console.log(fails === 0 ? '\nFAKTAKONTROLL V4 GBG: OK (0 fel)' : `\nFAKTAKONTROLL V4 GBG: ${fails} fel`);
process.exit(fails === 0 ? 0 : 1);
