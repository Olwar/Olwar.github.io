import type { ContactKey, ProjectKey } from "./copy";

/**
 * The facts on the page that are the same in every language: links, logos
 * and dates. The page (components), the structured data and llms.txt
 * (seo.ts) all read them from here, so they never disagree.
 */
export const SITE = "https://olliairola.com/";
export const EMAIL = "olli@olliairola.com";
/** The newsletter: where it is sent from, and its page on this site. */
export const SUBSTACK = "https://tekoalyolli.substack.com/";
const NEWSLETTER_PAGE = "/uutiskirje/";

export interface Project {
  /** The key of the title and the description in copy.tsx. */
  key: ProjectKey;
  link: string;
  /** A 56 x 56 1-bit mark in /art/logos/. */
  logo: string;
  /** The project has ended; the card shows a label under the title. */
  retired?: boolean;
  /**
   * The schema.org type of the project. Never "WebSite": Google takes the name
   * of this site from the one WebSite in the structured data.
   */
  type: "MobileApplication" | "SoftwareApplication" | "WebApplication" | "CreativeWork" | "Periodical";
  /**
   * schema.org: what Olli is to the project. "creator" and "author" are his
   * own work; "contributor" is work that he does or did with others.
   */
  role: "creator" | "author" | "contributor";
  /** App stores, for the two phone apps. */
  stores?: string[];
  /**
   * The schema.org @id that the project's own site uses, so both sites
   * describe one thing. Without it the project gets an @id on this site.
   */
  id?: string;
  /** The page about the project on this site. The card links to it, not to `link`. */
  page?: string;
  /** `link` is a news article about the project, not the project itself. */
  article?: boolean;
}

export const projects: Project[] = [
  {
    key: "socialhuman",
    link: "https://socialhuman.dev/",
    logo: "socialhuman",
    type: "MobileApplication",
    role: "creator",
    id: "https://socialhuman.dev/#app",
    stores: [
      "https://apps.apple.com/app/id6761835659",
      "https://play.google.com/store/apps/details?id=com.socialhuman.app",
    ],
  },
  {
    key: "jollido",
    link: "https://jollido.app/",
    logo: "jollido",
    type: "MobileApplication",
    role: "contributor",
    id: "https://jollido.app/#app",
    stores: [
      "https://apps.apple.com/app/id6827898947",
      "https://play.google.com/store/apps/details?id=com.mentalnext.socialnext",
    ],
  },
  { key: "ilma", link: "https://ilma.io/", logo: "ilma", type: "WebApplication", role: "creator" },
  {
    key: "newsletter",
    link: SUBSTACK,
    page: NEWSLETTER_PAGE,
    logo: "tekoalyn-huipulla",
    type: "Periodical",
    role: "author",
  },
  {
    key: "sekasin",
    link: "https://mieli.fi/uutiset/sekasin-chat-hakee-tekoalysta-ratkaisuja-nuorten-mielenterveyskriisiin/",
    logo: "sekasin",
    article: true,
    type: "SoftwareApplication",
    role: "contributor",
  },
  {
    key: "behaviourLab",
    link: "https://lab.olliairola.com/",
    logo: "ai-behaviour-lab",
    id: "https://lab.olliairola.com/#website",
    type: "CreativeWork",
    role: "author",
  },
  {
    key: "futurePrediction",
    link: "https://future.olliairola.com/",
    logo: "future-prediction",
    id: "https://future.olliairola.com/#site",
    type: "CreativeWork",
    role: "creator",
  },
  {
    key: "scienceCheck",
    link: "https://science.olliairola.com/",
    logo: "science-check",
    id: "https://science.olliairola.com/#site",
    type: "CreativeWork",
    role: "creator",
  },
  {
    key: "parenting",
    link: "https://mieli.fi/tukea-ja-apua/vanhemmuuden-tekoalyapuri/",
    logo: "mieli",
    type: "SoftwareApplication",
    role: "contributor",
  },
  {
    key: "coach",
    link: "https://mieli.fi/paavalmentaja/",
    logo: "op",
    type: "SoftwareApplication",
    role: "contributor",
  },
  {
    key: "apartments",
    link: "https://asuntohaku.olliairola.com/",
    logo: "asuntohaku",
    type: "WebApplication",
    role: "creator",
  },
  {
    key: "soar",
    link: "https://soar.olliairola.com/",
    logo: "soar",
    retired: true,
    type: "CreativeWork",
    role: "creator",
  },
  {
    key: "polymarket",
    link: "https://polymarket.olliairola.com/",
    logo: "polymarket",
    retired: true,
    type: "CreativeWork",
    role: "creator",
  },
];

/** Employers on the page that have a site with an @id for the company. */
export const employers: Record<string, { "@id": string; url: string }> = {
  Jollido: { "@id": "https://jollido.app/#organization", url: "https://jollido.app/" },
};

export interface MediaItem {
  /** The title on the page: the published one, or its first part when it is long. */
  title: string;
  /** The full title from the publisher's page, when `title` is shorter. */
  fullTitle?: string;
  /** The name of the paper or the show; podcasts get " podcast" after it. */
  source: string;
  /** The publisher of an article. */
  publisher?: string;
  link: string;
  kind: "Article" | "Podcast";
  /** The day it was published, from the publisher's own page. */
  date: string;
  /** Olli wrote it. In the others he is the interviewed expert or the guest. */
  byOlli?: boolean;
  /** A 48 x 48 1-bit mark in /art/media/, shown at 1:1. */
  logo: string;
}

/** Newest first. */
export const mediaItems: MediaItem[] = [
  {
    title: "Moni hakee mielenterveysapua tekoälyltä, mutta siinä on riskinsä",
    fullTitle:
      "Moni hakee mielenterveysapua tekoälyltä, mutta siinä on riskinsä – ”Pahimmillaan tekoäly voi vahvistaa ajatusta, että ihmisen pitäisi tehdä itsemurha”",
    publisher: "Apu",
    source: "Apu",
    link: "https://www.apu.fi/artikkelit/moni-hakee-mielenterveysapua-tekoalylta-mutta-siina-on-riskinsa",
    kind: "Article",
    date: "2026-07-23",
    logo: "apu",
  },
  {
    title: "ChatGPT terapeuttina",
    fullTitle: "ChatGPT terapeuttina | Olli Airola #pjk 111",
    source: "Niinku asia on",
    link: "https://podcasts.apple.com/fi/podcast/chatgpt-terapeuttina-olli-airola-pjk-111/id1464577586?i=1000714318245",
    kind: "Podcast",
    date: "2025-06-24",
    logo: "niinku-asia-on",
  },
  {
    title: "Tekoälyn huipulla: vieraana Olli Airola",
    fullTitle: "016 - Tekoälyn huipulla: vieraana Olli Airola (TekoälyOlli)",
    source: "AIka Hyvä Maailma",
    link: "https://podcasts.apple.com/fi/podcast/016-teko%C3%A4lyn-huipulla-vieraana-olli-airola-teko%C3%A4lyolli/id1715699694?i=1000668616668",
    kind: "Podcast",
    date: "2024-09-06",
    logo: "aika-hyva-maailma",
  },
  {
    title: "Tekoäly neuvoi toimittajaa laittamaan kynähameen töihin",
    fullTitle:
      "Tekoäly neuvoi toimittajaa laittamaan kynähameen töihin – koneen ohjeistamasta työpäivästä tuli tuskainen",
    publisher: "Yle",
    source: "Yle Kulttuuricocktail",
    link: "https://yle.fi/a/74-20083714",
    kind: "Article",
    date: "2024-05-07",
    logo: "yle",
  },
  {
    title: "Toimittaja kokeili terapiaa, jossa terapeutti ei ole ihminen",
    fullTitle:
      "Toimittaja kokeili terapiaa, jossa terapeutti ei ole ihminen: tulokset hämääviä ja huolestuttavia",
    publisher: "Yle",
    source: "Yle",
    link: "https://yle.fi/a/74-20077840",
    kind: "Article",
    date: "2024-03-12",
    logo: "yle",
  },
  {
    title: "Tekoäly ja psykologia – vallankumouksellinen liitto?",
    publisher: "Psykologilehti",
    source: "Psykologilehti",
    link: "https://psykologilehti.fi/tekoaly-ja-psykologia-vallankumouksellinen-liitto/",
    kind: "Article",
    date: "2023-08-31",
    byOlli: true,
    logo: "psykologilehti",
  },
];

export const contactLinks: { key: ContactKey; href: string; page?: string }[] = [
  { key: "linkedin", href: "https://www.linkedin.com/in/tekoalyolli/" },
  { key: "instagram", href: "https://www.instagram.com/tekoalyolli/" },
  { key: "tiktok", href: "https://www.tiktok.com/@tekoalyolli" },
  { key: "newsletter", href: SUBSTACK, page: NEWSLETTER_PAGE },
  { key: "github", href: "https://github.com/Olwar" },
];

/**
 * A selection of issues for /uutiskirje/, newest first. `stories` are the three
 * main stories of the issue and `tip` is its tip of the week.
 */
export const issues = [
  {
    title: "OpenAI:n uusin malli vain kutsutuille",
    tip: "Tee oma 3D-malli yhdellä pyynnöllä",
    stories: "OpenAI:n Skydive ohjaa tietokonetta puheella, Claude lakkaa auttamasta kielimallien kehittäjiä, ja GPT-Adan saavat vain valitut.",
    slug: "openain-uusin-malli-vain-kutsutuille",
    date: "2026-12-22",
  },
  {
    title: "OpenAI:n GPT-6.2 sai tylyn vastaanoton",
    tip: "Opeta Claudelle oma työtapasi skillillä",
    stories: "Anthropic keräsi listautumisannissa 81 miljardia dollaria, Google julkaisi Gemini 4 Neonin, ja testaajat kritisoivat OpenAI:n uusia malleja.",
    slug: "openain-gpt-62-sai-tylyn-vastaanoton",
    date: "2026-11-22",
  },
  {
    title: "Yhdysvaltain äänestäjät kääntyivät datakeskuksia vastaan",
    tip: "Etsi työpaikka ja valmistaudu haastatteluun tekoälyn avulla",
    stories: "Äänestäjät kannattivat datakeskusten rajoittamista, Googlen satelliitin tekoäly vastasi kehotteeseen avaruudesta, ja Anthropicin kehitystyö nopeutui.",
    slug: "yhdysvaltain-aanestajat-kaantyivat",
    date: "2026-11-08",
  },
  {
    title: "Tekoäly löysi aukot, hyökkääjät tulivat perässä",
    tip: "Suojaa itsesi ja perheesi tekoälyhyökkäyksiltä",
    stories: "Tekoäly auttoi löytämään PHP:stä kaksi kriittistä haavoittuvuutta, Anthropic esitteli Claude Duetin, ja tietoturva-alalla oli poikkeuksellisen raskas viikko.",
    slug: "yhden-hakkerin-tekoalyagentit-murtautuivat",
    date: "2026-10-25",
  },
  {
    title: "Anthropic avasi uhkaraportin: kiinalaiset labrat myivät Claudea omana mallinaan",
    tip: "Selvitä, missä brändisi näkyy tekoälyhaussa",
    stories: "Anthropic kertoi, miten Claudea on käytetty väärin. Yhtiön tutkija erosi ja varoitti tekoälyn kilpavarustelusta, ja OpenAI väitti ratkaisseensa Navier–Stokes-ongelman.",
    slug: "anthropic-avasi-uhkaraportin-kiinalaiset",
    date: "2026-09-13",
  },
].map((issue) => ({ ...issue, link: `${SUBSTACK}p/${issue.slug}` }));

/** Olli's other public profiles, for the structured data only. */
export const otherProfiles = [
  "https://x.com/TekoalyOlli",
  "https://www.youtube.com/@TekoalyOlli",
  "https://professio.fi/people/olli-airola/",
];
