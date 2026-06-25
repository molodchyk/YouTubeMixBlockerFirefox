// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const listingRoot = path.join(root, "store-listing/firefox-add-ons/amo-listing");
const sourceLocale = "en-US";
const githubUrl = "https://github.com/molodchyk/YouTubeMixBlockerFirefox";
const appToken = "{{0}}";
const gplToken = "{{1}}";
const linkToken = "{{2}}";
const args = process.argv.slice(2);

const localeMap = [
  ["ar", "ar"], ["bg", "bg"], ["bn", "bn"], ["ca", "ca"], ["cs", "cs"], ["da", "da"], ["de", "de"], ["el", "el"],
  ["dsb", null], ["en-CA", null], ["en-GB", null], ["en-US", "en"], ["es-AR", null], ["es-CL", null],
  ["es-ES", "es"], ["es-419", "es"], ["es-MX", null], ["et", "et"], ["fi", "fi"], ["fil", "fil"], ["fr", "fr"],
  ["gu", "gu"], ["he", "he"], ["hi", "hi"], ["hr", "hr"], ["hu", "hu"], ["id", "id"], ["it", "it"], ["ja", "ja"],
  ["kn", "kn"], ["ko", "ko"], ["lt", "lt"], ["lv", "lv"], ["ml", "ml"], ["mr", "mr"], ["ms", "ms"], ["nb-NO", "no"],
  ["nl", "nl"], ["pl", "pl"], ["pt-BR", "pt"], ["pt-PT", "pt-PT"], ["ro", "ro"], ["ru", "ru"], ["sk", "sk"],
  ["sl", "sl"], ["sr", "sr"], ["sv-SE", "sv"], ["sw", "sw"], ["ta", "ta"], ["te", "te"], ["th", "th"], ["tr", "tr"],
  ["uk", "uk"], ["vi", "vi"], ["zh-CN", "zh-CN"], ["zh-TW", "zh-TW"], ["fur", null], ["fy-NL", null],
  ["hsb", null], ["ia", null], ["ka", null], ["kab", null], ["nn-NO", null], ["sq", null]
];

const manualLocaleData = {
  "dsb": {
    summary: "Blokěrujo YouTube Mixes a wurěźujo Mix-woglědowańske URL.",
    intro: "YouTube Mix Blocker wótwónoźujo pśipórucenja YouTube Mix ze bokow YouTube a wurěźujo Mix-woglědowańske URL, aby se wideo ako zwětšne wideolinki wócynili.",
    quiet: "Jo tak natwarjony, až wóstawa śichy a minimalny: žedno wuměnjenje feeda, žedne swójske pśipórucenja a žedna napadna wužywarska pówjerchnja, jolic njewócynijośo popup.",
    features: "Funkcije",
    bullets: [
      "Blokěrujo kórty YouTube Mix w pśipórucenjach.",
      "Blokěrujo kórty YouTube Mix w pytańskich wuslědkach.",
      "Blokěrujo kórty YouTube Mix w pśipórucenjach bocnice woglědowańskego boka.",
      "Wurěźujo Mix-woglědowańske URL pśez wótwónoźenje parametrow Mix-gronidłoweje lisćiny.",
      "Zamkujo opcionalne licaki za blokěrowane Mixes a wurěźone URL.",
      "Wóstaja licak na emblemje pó standarźe znjemóžnjony."
    ],
    privacy: "Priwatnosć",
    privacyBody: "Toś to rozšyrjenje běžy jano na bokach YouTube. Njezběra, njepśedawa ani njepśenosujo waše pśeglědowańske daty. Nastajenja a licaki wóstawaju lokalnje we wobglědowaku.",
    openSource: "Wótwórjony žrědłowy kod",
    source: "Žrědłowy kod licencěrowany pód GPL-3.0 jo k dispoziciji na [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "en-CA": {
    summary: "Blocks YouTube Mixes and cleans Mix watch URLs.",
    intro: "YouTube Mix Blocker removes YouTube Mix recommendations from YouTube pages and cleans Mix watch URLs so videos open as regular video links.",
    quiet: "It is designed to stay quiet and minimal: no feed replacement, no recommendations of its own, and no attention-grabbing UI unless you choose to open the popup.",
    features: "Features",
    bullets: [
      "Blocks YouTube Mix cards in recommendations.",
      "Blocks YouTube Mix cards in search results.",
      "Blocks YouTube Mix cards in watch-page sidebar recommendations.",
      "Cleans Mix watch URLs by removing Mix playlist parameters.",
      "Includes optional counters for blocked Mixes and cleaned URLs.",
      "Keeps the badge counter disabled by default."
    ],
    privacy: "Privacy",
    privacyBody: "This extension only runs on YouTube pages. It does not collect, sell, or transmit your browsing data. Settings and counters stay locally in the browser.",
    openSource: "Open source",
    source: "GPL-3.0 licensed source code is available on [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "en-GB": {
    summary: "Blocks YouTube Mixes and cleans Mix watch URLs.",
    intro: "YouTube Mix Blocker removes YouTube Mix recommendations from YouTube pages and cleans Mix watch URLs so videos open as regular video links.",
    quiet: "It is designed to stay quiet and minimal: no feed replacement, no recommendations of its own, and no attention-grabbing UI unless you choose to open the popup.",
    features: "Features",
    bullets: [
      "Blocks YouTube Mix cards in recommendations.",
      "Blocks YouTube Mix cards in search results.",
      "Blocks YouTube Mix cards in watch-page sidebar recommendations.",
      "Cleans Mix watch URLs by removing Mix playlist parameters.",
      "Includes optional counters for blocked Mixes and cleaned URLs.",
      "Keeps the badge counter disabled by default."
    ],
    privacy: "Privacy",
    privacyBody: "This extension only runs on YouTube pages. It does not collect, sell, or transmit your browsing data. Settings and counters stay locally in the browser.",
    openSource: "Open source",
    source: "GPL-3.0 licensed source code is available on [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "es-AR": {
    summary: "Bloquea YouTube Mixes y limpia las URL de reproducción de Mix.",
    intro: "YouTube Mix Blocker elimina las recomendaciones de YouTube Mix de las páginas de YouTube y limpia las URL de reproducción de Mix para que los videos se abran como enlaces de video normales.",
    quiet: "Está diseñado para ser discreto y minimalista: no reemplaza el feed, no agrega recomendaciones propias y no muestra una interfaz llamativa a menos que decidas abrir la ventana emergente.",
    features: "Funciones",
    bullets: [
      "Bloquea las tarjetas de YouTube Mix en las recomendaciones.",
      "Bloquea las tarjetas de YouTube Mix en los resultados de búsqueda.",
      "Bloquea las tarjetas de YouTube Mix en las recomendaciones de la barra lateral de la página de reproducción.",
      "Limpia las URL de reproducción de Mix eliminando los parámetros de lista de reproducción de Mix.",
      "Incluye contadores opcionales para Mixes bloqueados y URL limpiadas.",
      "Mantiene desactivado de forma predeterminada el contador de la insignia."
    ],
    privacy: "Privacidad",
    privacyBody: "Esta extensión solo se ejecuta en páginas de YouTube. No recopila, vende ni transmite tus datos de navegación. La configuración y los contadores permanecen localmente en el navegador.",
    openSource: "Código abierto",
    source: "El código fuente con licencia GPL-3.0 está disponible en [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "es-CL": {
    summary: "Bloquea YouTube Mixes y limpia las URL de reproducción de Mix.",
    intro: "YouTube Mix Blocker elimina las recomendaciones de YouTube Mix de las páginas de YouTube y limpia las URL de reproducción de Mix para que los videos se abran como enlaces de video normales.",
    quiet: "Está diseñado para ser discreto y minimalista: no reemplaza el feed, no agrega recomendaciones propias y no muestra una interfaz llamativa a menos que decidas abrir la ventana emergente.",
    features: "Funciones",
    bullets: [
      "Bloquea las tarjetas de YouTube Mix en las recomendaciones.",
      "Bloquea las tarjetas de YouTube Mix en los resultados de búsqueda.",
      "Bloquea las tarjetas de YouTube Mix en las recomendaciones de la barra lateral de la página de reproducción.",
      "Limpia las URL de reproducción de Mix eliminando los parámetros de lista de reproducción de Mix.",
      "Incluye contadores opcionales para Mixes bloqueados y URL limpiadas.",
      "Mantiene desactivado de forma predeterminada el contador de la insignia."
    ],
    privacy: "Privacidad",
    privacyBody: "Esta extensión solo se ejecuta en páginas de YouTube. No recopila, vende ni transmite tus datos de navegación. La configuración y los contadores permanecen localmente en el navegador.",
    openSource: "Código abierto",
    source: "El código fuente con licencia GPL-3.0 está disponible en [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "es-MX": {
    summary: "Bloquea YouTube Mixes y limpia las URL de reproducción de Mix.",
    intro: "YouTube Mix Blocker elimina las recomendaciones de YouTube Mix de las páginas de YouTube y limpia las URL de reproducción de Mix para que los videos se abran como enlaces de video normales.",
    quiet: "Está diseñado para ser discreto y minimalista: no reemplaza el feed, no agrega recomendaciones propias y no muestra una interfaz llamativa a menos que decidas abrir la ventana emergente.",
    features: "Funciones",
    bullets: [
      "Bloquea las tarjetas de YouTube Mix en las recomendaciones.",
      "Bloquea las tarjetas de YouTube Mix en los resultados de búsqueda.",
      "Bloquea las tarjetas de YouTube Mix en las recomendaciones de la barra lateral de la página de reproducción.",
      "Limpia las URL de reproducción de Mix eliminando los parámetros de lista de reproducción de Mix.",
      "Incluye contadores opcionales para Mixes bloqueados y URL limpiadas.",
      "Mantiene desactivado de forma predeterminada el contador de la insignia."
    ],
    privacy: "Privacidad",
    privacyBody: "Esta extensión solo se ejecuta en páginas de YouTube. No recopila, vende ni transmite tus datos de navegación. La configuración y los contadores permanecen localmente en el navegador.",
    openSource: "Código abierto",
    source: "El código fuente con licencia GPL-3.0 está disponible en [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "fur": {
    summary: "Al bloche YouTube Mixes e al nete i URL di visionament Mix.",
    intro: "YouTube Mix Blocker al gjave lis racomandazions YouTube Mix des pagjinis di YouTube e al nete i URL di visionament Mix, cussì i videos si vierzin come leams video normâi.",
    quiet: "Al è pensât par restâ cidin e minimâl: nissune sostituzion dal feed, nissune racomandazion proprie e nissune interface che tire la atenzion, gjavât che tu sielzis di vierzi il popup.",
    features: "Funzions",
    bullets: [
      "Al bloche lis schedis YouTube Mix tes racomandazions.",
      "Al bloche lis schedis YouTube Mix tai risultâts di ricercje.",
      "Al bloche lis schedis YouTube Mix tes racomandazions de sbare laterâl de pagjine di visionament.",
      "Al nete i URL di visionament Mix gjavant i parametris de playlist Mix.",
      "Al inclût contadôrs opzionâi pai Mixes blocâts e pai URL netâts.",
      "Al ten disativât par impostazion predefinide il contadôr dal badge."
    ],
    privacy: "Riservatece",
    privacyBody: "Cheste estension e funzione dome su pagjinis YouTube. No cjape, no vint e no trasmet i tiei dâts di navigazion. Impostazions e contadôrs a restin in locâl tal navigadôr.",
    openSource: "Open source",
    source: "Il codiç sorzint cun licence GPL-3.0 al è disponibil su [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "fy-NL": {
    summary: "Blokkearret YouTube Mixes en rommet Mix-sjoch-URL's op.",
    intro: "YouTube Mix Blocker ferwideret YouTube Mix-oanbefellings fan YouTube-siden en rommet Mix-sjoch-URL's op, sadat fideo's iepenje as gewoane fideokeppelings.",
    quiet: "It is ûntwurpen om stil en minimaal te bliuwen: gjin feedferfanging, gjin eigen oanbefellings en gjin oandachtlûkende UI, útsein as jo de popup iepenje.",
    features: "Funksjes",
    bullets: [
      "Blokkearret YouTube Mix-kaarten yn oanbefellings.",
      "Blokkearret YouTube Mix-kaarten yn sykresultaten.",
      "Blokkearret YouTube Mix-kaarten yn oanbefellings yn de sydbalke fan de sjochside.",
      "Rommet Mix-sjoch-URL's op troch Mix-playlistparameters te ferwiderjen.",
      "Befettet opsjonele tellers foar blokkearre Mixes en opromme URL's.",
      "Hâldt de badge-teller standert útskeakele."
    ],
    privacy: "Privacy",
    privacyBody: "Dizze útwreiding rint allinnich op YouTube-siden. Se sammelet, ferkeapet of ferstjoert jo blêdzjengegevens net. Ynstellings en tellers bliuwe lokaal yn de browser.",
    openSource: "Iepen boarne",
    source: "GPL-3.0-lisensearre boarnekoade is beskikber op [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "hsb": {
    summary: "Blokuje YouTube Mixes a čisći Mix-hladanske URL.",
    intro: "YouTube Mix Blocker wotstronja doporučenja YouTube Mix ze stronow YouTube a čisći Mix-hladanske URL, zo bychu so wideja jako zwučene wideowotkazy wočinili.",
    quiet: "Je tak wutworjeny, zo by ćichi a minimalny wostał: žana narunanska žórła, žane swójske doporučenja a žadyn napadny wužiwarski powjerch, chiba hdyž popup wočiniće.",
    features: "Funkcije",
    bullets: [
      "Blokuje karty YouTube Mix w doporučenjach.",
      "Blokuje karty YouTube Mix w pytanskich wuslědkach.",
      "Blokuje karty YouTube Mix w doporučenjach bóčneje lajsty hladanskeje strony.",
      "Čisći Mix-hladanske URL přez wotstronjenje parametrow Mix-playlisty.",
      "Wobsahuje opcionalne ličaki za blokowane Mixes a wučišćene URL.",
      "Wostaja ličak znamjenja po standardźe znjemóžnjeny."
    ],
    privacy: "Priwatnosć",
    privacyBody: "Tute rozšěrjenje běži jenož na stronach YouTube. Njezběra, njepředawa ani njepřenosi waše přehladowanske daty. Nastajenja a ličaki wostawaja lokalnje we wobhladowaku.",
    openSource: "Wotewrjene žórło",
    source: "Žórłowy kod licencowany pod GPL-3.0 je k dispoziciji na [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "ia": {
    summary: "Bloca YouTube Mixes e munda le URLs de vision de Mix.",
    intro: "YouTube Mix Blocker remove le recommendationes YouTube Mix del paginas de YouTube e munda le URLs de vision de Mix, assi que le videos se aperi como ligamines video normal.",
    quiet: "Illo es designate pro remaner quiete e minimal: nulle reimplaciamento del fluxo, nulle recommendationes proprie e nulle interfacie que attrappe attention, excepte si tu elige aperir le fenestra emergente.",
    features: "Functiones",
    bullets: [
      "Bloca cartas YouTube Mix in le recommendationes.",
      "Bloca cartas YouTube Mix in le resultatos de cerca.",
      "Bloca cartas YouTube Mix in le recommendationes del barra lateral del pagina de vision.",
      "Munda le URLs de vision de Mix removente parametros de playlist Mix.",
      "Include contadores optional pro Mixes blocate e URLs mundate.",
      "Mantene le contador del insignia disactivate per predefinition."
    ],
    privacy: "Privatessa",
    privacyBody: "Iste extension functiona solmente sur paginas YouTube. Illo non collige, vende o transmitte tu datos de navigation. Le configurationes e contadores remane localmente in le navigator.",
    openSource: "Fonte aperte",
    source: "Le codice fonte licentiate sub GPL-3.0 es disponibile sur [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "ka": {
    summary: "ბლოკავს YouTube Mixes-ს და ასუფთავებს Mix-ის ნახვის URL-ებს.",
    intro: "YouTube Mix Blocker შლის YouTube Mix რეკომენდაციებს YouTube გვერდებიდან და ასუფთავებს Mix-ის ნახვის URL-ებს, რათა ვიდეოები ჩვეულებრივი ვიდეო ბმულების სახით გაიხსნას.",
    quiet: "ის შექმნილია წყნარად და მინიმალურად მუშაობისთვის: არ ცვლის არხს, არ ამატებს საკუთარ რეკომენდაციებს და არ აჩვენებს ყურადღების მიმქცევ ინტერფეისს, თუ თავად არ გახსნით popup-ს.",
    features: "ფუნქციები",
    bullets: [
      "ბლოკავს YouTube Mix ბარათებს რეკომენდაციებში.",
      "ბლოკავს YouTube Mix ბარათებს ძიების შედეგებში.",
      "ბლოკავს YouTube Mix ბარათებს ნახვის გვერდის გვერდითა ზოლის რეკომენდაციებში.",
      "ასუფთავებს Mix-ის ნახვის URL-ებს Mix-ის დასაკრავი სიის პარამეტრების წაშლით.",
      "შეიცავს არასავალდებულო მთვლელებს დაბლოკილი Mixes-ისა და გასუფთავებული URL-ებისთვის.",
      "ნიშნის მთვლელი ნაგულისხმევად გამორთულია."
    ],
    privacy: "კონფიდენციალურობა",
    privacyBody: "ეს გაფართოება მუშაობს მხოლოდ YouTube გვერდებზე. ის არ აგროვებს, არ ყიდის და არ გადასცემს თქვენს დათვალიერების მონაცემებს. პარამეტრები და მთვლელები ლოკალურად რჩება ბრაუზერში.",
    openSource: "ღია წყარო",
    source: "GPL-3.0 ლიცენზირებული საწყისი კოდი ხელმისაწვდომია [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)-ზე."
  },
  "kab": {
    summary: "Yessewḥal YouTube Mixes u yesfeḍ URL n tmuɣli n Mix.",
    intro: "YouTube Mix Blocker yettakkes isumar YouTube Mix seg isebtar n YouTube u yesfeḍ URL n tmuɣli n Mix iwakken tividyutin ad ldint am iseɣwan n tvidyut yettwasnen.",
    quiet: "Yettwasebded akken ad yeqqim d asusam u d afessas: ulac abeddel n feed, ulac isumar ines, u ulac agrudem n useqdac yettawin tamuɣli ala ma tferneḍ ad teldiḍ popup.",
    features: "Timahilin",
    bullets: [
      "Yessewḥal tikarḍiwin YouTube Mix deg isumar.",
      "Yessewḥal tikarḍiwin YouTube Mix deg igmaḍ n unadi.",
      "Yessewḥal tikarḍiwin YouTube Mix deg isumar n tfeggagt n yidis n usebter n tmuɣli.",
      "Yesfeḍ URL n tmuɣli n Mix s tukksa n iɣewwaren n tebdart n tɣuri Mix.",
      "Yesɛa imsiḍnen ixetṛanen i Mixes yettusewḥalen akked URL yettusfeḍen.",
      "Yettaǧǧa amsiḍen n badge yensa s lexṣas."
    ],
    privacy: "Tabaḍnit",
    privacyBody: "Asiɣzef-agi iteddu kan deg isebtar n YouTube. Ur d-ileqqeḍ ara, ur iznuzu ara, ur issiweḍ ara isefka-inek n tunigin. Iɣewwaren akked imsiḍnen ad qqimen deg iminig s wudem adigan.",
    openSource: "Aɣbalu yeldin",
    source: "Tangalt taɣbalut s turagt GPL-3.0 tella deg [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "nn-NO": {
    summary: "Blokkerer YouTube Mixes og ryddar Mix-sjå-URL-ar.",
    intro: "YouTube Mix Blocker fjernar YouTube Mix-tilrådingar frå YouTube-sider og ryddar Mix-sjå-URL-ar slik at videoar opnar som vanlege videolenkjer.",
    quiet: "Han er laga for å vera stille og minimal: ingen utskifting av straumen, ingen eigne tilrådingar og ikkje noko grensesnitt som trekkjer merksemd, med mindre du vel å opna sprettoppvindauget.",
    features: "Funksjonar",
    bullets: [
      "Blokkerer YouTube Mix-kort i tilrådingar.",
      "Blokkerer YouTube Mix-kort i søkeresultat.",
      "Blokkerer YouTube Mix-kort i tilrådingane i sidestolpen på sjåsida.",
      "Ryddar Mix-sjå-URL-ar ved å fjerna Mix-spelelisteparametrar.",
      "Inneheld valfrie teljarar for blokkerte Mixes og rydda URL-ar.",
      "Held merketeljaren avslått som standard."
    ],
    privacy: "Personvern",
    privacyBody: "Denne utvidinga køyrer berre på YouTube-sider. Ho samlar ikkje inn, sel ikkje og sender ikkje nettlesardataa dine. Innstillingar og teljarar blir verande lokalt i nettlesaren.",
    openSource: "Open kjeldekode",
    source: "GPL-3.0-lisensiert kjeldekode er tilgjengeleg på [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  },
  "sq": {
    summary: "Bllokon YouTube Mixes dhe pastron URL-të e shikimit të Mix.",
    intro: "YouTube Mix Blocker heq rekomandimet YouTube Mix nga faqet e YouTube dhe pastron URL-të e shikimit të Mix, në mënyrë që videot të hapen si lidhje të zakonshme videoje.",
    quiet: "Është projektuar të mbetet i qetë dhe minimal: pa zëvendësim të furnizimit, pa rekomandime të veta dhe pa ndërfaqe që tërheq vëmendjen, përveç nëse zgjedh të hapësh popup-in.",
    features: "Veçoritë",
    bullets: [
      "Bllokon kartat YouTube Mix në rekomandime.",
      "Bllokon kartat YouTube Mix në rezultatet e kërkimit.",
      "Bllokon kartat YouTube Mix në rekomandimet e shiritit anësor të faqes së shikimit.",
      "Pastron URL-të e shikimit të Mix duke hequr parametrat e listës së luajtjes Mix.",
      "Përfshin numërues opsionalë për Mixes të bllokuara dhe URL të pastruara.",
      "E mban numëruesin e shenjës të çaktivizuar si parazgjedhje."
    ],
    privacy: "Privatësia",
    privacyBody: "Kjo shtesë funksionon vetëm në faqet e YouTube. Nuk mbledh, shet ose transmeton të dhënat e tua të shfletimit. Cilësimet dhe numëruesit mbeten lokalisht në shfletues.",
    openSource: "Burim i hapur",
    source: "Kodi burimor i licencuar me GPL-3.0 është i disponueshëm në [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox)."
  }
};

function getArgValue(name) {
  const prefix = `${name}=`;
  const inline = args.find(arg => arg.startsWith(prefix));
  if (inline) return inline.slice(prefix.length);

  const index = args.indexOf(name);
  if (index !== -1) return args[index + 1];

  return null;
}

const overwrite = args.includes("--overwrite");
const requestedLocale = getArgValue("--locale");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function protectTokens(value) {
  return value
    .replaceAll("YouTube Mix Blocker", appToken)
    .replaceAll("GPL-3.0", gplToken)
    .replaceAll(`[GitHub](${githubUrl})`, linkToken);
}

function restoreTokens(value) {
  return value
    .replaceAll(appToken, "YouTube Mix Blocker")
    .replaceAll(gplToken, "GPL-3.0")
    .replaceAll(linkToken, `[GitHub](${githubUrl})`)
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
}

async function readJSON(relativePath) {
  const filePath = path.join(root, relativePath);

  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch (error) {
    fail(`${relativePath}: ${error.message}`);
  }
}

function parseDescription(source) {
  const lines = source.trim().split(/\r?\n/);
  const headingIndexes = lines
    .map((line, index) => ({ line, index }))
    .filter(({ line }) => /^\*\*.+\*\*$/.test(line));

  if (headingIndexes.length !== 3) {
    fail(`${sourceLocale}/description.md must keep exactly three bold Markdown section headings.`);
  }

  const [featuresHeading, privacyHeading, sourceHeading] = headingIndexes;
  const intro = lines.slice(0, featuresHeading.index).join("\n").trim().split(/\n\n/);
  const bullets = lines
    .slice(featuresHeading.index + 1, privacyHeading.index)
    .filter(line => line.startsWith("- "))
    .map(line => line.slice(2).trim());
  const privacyBody = lines.slice(privacyHeading.index + 1, sourceHeading.index).join("\n").trim();
  const sourceBody = lines.slice(sourceHeading.index + 1).join("\n").trim();

  if (intro.length !== 2 || bullets.length !== 6 || privacyBody === "" || sourceBody === "") {
    fail(`${sourceLocale}/description.md does not match the approved AMO description shape.`);
  }

  return {
    intro: intro[0],
    quiet: intro[1],
    features: featuresHeading.line.slice(2, -2),
    bullets,
    privacy: privacyHeading.line.slice(2, -2),
    privacyBody,
    openSource: sourceHeading.line.slice(2, -2),
    source: sourceBody
  };
}

async function translateText(text, targetLanguage) {
  if (targetLanguage === "en") return text.trim();

  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const url = new URL("https://translate.googleapis.com/translate_a/single");
      url.searchParams.set("client", "gtx");
      url.searchParams.set("sl", "en");
      url.searchParams.set("tl", targetLanguage);
      url.searchParams.set("dt", "t");
      url.searchParams.set("q", protectTokens(text));

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const payload = await response.json();
      return restoreTokens(payload[0].map(part => part[0]).join(""));
    } catch (error) {
      if (attempt === 4) {
        fail(`${targetLanguage}: translation request failed: ${error.message}`);
      }

      await new Promise(resolve => setTimeout(resolve, attempt * 1500));
    }
  }
}

async function hasLocaleSource(amoLocale) {
  try {
    await access(path.join(listingRoot, amoLocale, "metadata.json"));
    await access(path.join(listingRoot, amoLocale, "description.md"));
    return true;
  } catch {
    return false;
  }
}

function renderDescription(data) {
  return [
    data.intro,
    "",
    data.quiet,
    "",
    `**${data.features}**`,
    "",
    ...data.bullets.map(item => `- ${item}`),
    "",
    `**${data.privacy}**`,
    "",
    data.privacyBody,
    "",
    `**${data.openSource}**`,
    "",
    data.source
  ].join("\n") + "\n";
}

const knownLocales = new Set(localeMap.map(([amoLocale]) => amoLocale));
if (requestedLocale && !knownLocales.has(requestedLocale)) {
  fail(`Unknown AMO locale ${requestedLocale}. Known locales: ${[...knownLocales].join(", ")}`);
}

const sourceMetadata = await readJSON(`store-listing/firefox-add-ons/amo-listing/${sourceLocale}/metadata.json`);
const sourceDescription = parseDescription(
  await readFile(path.join(listingRoot, sourceLocale, "description.md"), "utf8")
);

for (const [amoLocale, targetLanguage] of localeMap) {
  if (requestedLocale && amoLocale !== requestedLocale) continue;

  if (amoLocale !== sourceLocale && !overwrite && await hasLocaleSource(amoLocale)) {
    console.log(`Skipped ${amoLocale}; existing source is preserved. Use --overwrite to regenerate it.`);
    continue;
  }

  const data = amoLocale === sourceLocale
    ? { summary: sourceMetadata.summary, ...sourceDescription }
    : manualLocaleData[amoLocale] || {
      summary: await translateText(sourceMetadata.summary, targetLanguage),
      intro: await translateText(sourceDescription.intro, targetLanguage),
      quiet: await translateText(sourceDescription.quiet, targetLanguage),
      features: await translateText(sourceDescription.features, targetLanguage),
      bullets: await Promise.all(sourceDescription.bullets.map(item => translateText(item, targetLanguage))),
      privacy: await translateText(sourceDescription.privacy, targetLanguage),
      privacyBody: await translateText(sourceDescription.privacyBody, targetLanguage),
      openSource: await translateText(sourceDescription.openSource, targetLanguage),
      source: await translateText(sourceDescription.source, targetLanguage)
    };

  const localeDirectory = path.join(listingRoot, amoLocale);
  await mkdir(localeDirectory, { recursive: true });
  await writeFile(
    path.join(localeDirectory, "metadata.json"),
    `${JSON.stringify({ name: "YouTube Mix Blocker", summary: data.summary }, null, 2)}\n`
  );
  await writeFile(path.join(localeDirectory, "description.md"), renderDescription(data));
  console.log(`Wrote ${amoLocale}`);
}
