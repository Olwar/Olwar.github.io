import { createContext, useContext, type ReactNode } from "react";
import { EMAIL } from "./site-data";

/**
 * All the text on the page, in English and Finnish. Both objects have the
 * type `Copy`, so TypeScript stops the build when one language misses a
 * string. The English page is `/`, the Finnish page is `/fi/`.
 */
export type Lang = "en" | "fi";

export const LangContext = createContext<Lang>("en");
export const useLang = () => useContext(LangContext);
export const useCopy = () => copy[useLang()];

/** The other language, for the language link in the masthead. */
interface OtherLang {
  lang: Lang;
  href: string;
  label: string;
}

interface Job {
  role: string;
  /** The language of the title, when it is not the language of the page. */
  lang?: Lang;
  company?: string;
  period: string;
  note?: string;
}

interface ProjectText {
  title: string;
  /** Olli's part in the project. The card shows it before the description. */
  mine?: string;
  description: string;
  /** The language of the title, when it is not the language of the page. */
  lang?: Lang;
}

export type SectionId = "about" | "experience" | "projects" | "media" | "contact";
export type PlateName = "ice" | "patient" | "workshop";
export type ProjectKey =
  | "socialhuman"
  | "jollido"
  | "ilma"
  | "newsletter"
  | "sekasin"
  | "parenting"
  | "coach"
  | "apartments"
  | "soar"
  | "polymarket"
  | "behaviourLab"
  | "futurePrediction";
export type ContactKey = "linkedin" | "instagram" | "tiktok" | "newsletter" | "github";

export interface Copy {
  skip: string;
  nav: { label: string; sections: Record<SectionId, string>; other: OtherLang };
  hero: { kicker: ReactNode; line: string; contact: string; projects: string };
  fig: string;
  plates: Record<PlateName, { caption: string; alt: string }>;
  headings: Record<SectionId, string>;
  about: { body: ReactNode[]; portraitAlt: string };
  experience: Job[];
  projects: { view: string; retired: string; items: Record<ProjectKey, ProjectText> };
  media: { read: string; listen: string; podcast: string };
  contact: {
    email: string;
    copy: string;
    copied: string;
    copiedSr: string;
    failed: string;
    links: Record<ContactKey, { label: string; value: string }>;
  };
  newTab: string;
  backToTop: string;
}

const en: Copy = {
  skip: "Skip to content",
  nav: {
    label: "Sections",
    sections: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      media: "Media",
      contact: "Contact",
    },
    other: { lang: "fi", href: "/fi/", label: "Suomeksi" },
  },
  hero: {
    kicker: "Psychologist & AI Research Engineer",
    line: "Combining artificial intelligence and psychology to deepen our understanding of how technology can enhance human potential.",
    contact: "Get in touch",
    projects: "See projects",
  },
  fig: "Fig.",
  plates: {
    ice: {
      caption: "Helsinki, seen from the frozen sea.",
      alt: "A lone figure in a long coat stands on the sea ice, looking at the Helsinki skyline and its domed cathedral while snow falls.",
    },
    patient: {
      caption: "The patient.",
      alt: "A small robot lies on a therapist's couch while a man in a cap sits in an armchair and takes notes.",
    },
    workshop: {
      caption: "The workshop.",
      alt: "Two hands assemble a clockwork brain from gears under a desk lamp, next to a smoking soldering iron.",
    },
  },
  headings: {
    about: "About",
    experience: "Experience",
    projects: "Selected Projects",
    media: "Media Appearances",
    contact: "Get in Touch",
  },
  about: {
    body: [
      <>
        I'm Olli Airola, a psychologist (M.Psych.) and AI research engineer
        based in Helsinki, Finland. Online, I'm known as{" "}
        <span lang="fi">TekoälyOlli</span>. I created SocialHuman, the
        human-only social network, and I build AI tools for mental health, such
        as{" "}
        <span lang="fi">Sekasin-tekoälyapuri</span>,{" "}
        <span lang="fi">Vanhemmuuden tekoälyapuri</span>, and{" "}
        <span lang="fi">OP Päävalmentaja</span>. I also write{" "}
        <a href="/uutiskirje/" hrefLang="fi" lang="fi" className="ink-underline">
          Tekoälyn Huipulla
        </a>
        , one of the biggest AI
        newsletters in Finland.
      </>,
      "My approach to AI development is grounded in both technical expertise and a deep understanding of human psychology, ensuring technology serves humanity meaningfully.",
    ],
    portraitAlt: "Olli Airola in a cap, leaning on a wooden railing outdoors.",
  },
  experience: [
    { role: "Chief Technology Officer", company: "Jollido", period: "Apr 2025 — Present" },
    { role: "AI Research Engineer", company: "Illusian Founder Office", period: "Oct 2024 — Present" },
    {
      role: "Solopreneur",
      period: "Oct 2023 — Present",
      note: "Software projects, AI consulting, lectures, and psychological assessments",
    },
    { role: "Data & AI Engineer", company: "Codento Oy", period: "Apr 2023 — Oct 2023" },
    {
      role: "Psychologist",
      company: "Various Organizations",
      period: "Jan 2020 — Jun 2023",
      note: "4.48/5 client satisfaction rating",
    },
  ],
  projects: {
    view: "View project →",
    retired: "Retired",
    items: {
      socialhuman: {
        title: "SocialHuman",
        description:
          "A human-only social network. Every post is taken live in the app by a real person, with no uploads and no filters, and checked before anyone sees it. Free on iOS and Android.",
      },
      jollido: {
        title: "Jollido",
        mine: "I'm the CTO of Jollido.",
        description:
          "A social anxiety app with an AI coach that helps you practice before real situations like meetings, parties, and dates. Built by psychologists. Free to download on iOS and Android.",
      },
      ilma: {
        title: "Ilma",
        description:
          "More accurate than Finland's own weather services, FMI and Foreca. Ilma blends six weather models and shows where they disagree, so you know how much to trust each forecast.",
      },
      newsletter: {
        title: "AI Newsletter",
        description:
          "Tekoälyn Huipulla is one of the biggest AI newsletters in Finland. Free and in Finnish, with the goal of making Finland the #1 country in AI knowledge.",
      },
      sekasin: {
        title: "Sekasin-tekoälyapuri",
        lang: "fi",
        description:
          "Mental health AI assistant helping youth access support when human assistance isn't available. Built at Illusian Founder Office.",
      },
      parenting: {
        title: "Vanhemmuuden tekoälyapuri",
        lang: "fi",
        description:
          "24/7 AI assistant that gives parents research-based support on parenting, child development, and mental health. Made with MIELI ry, SOS-Lapsikylä, and the Finnish Red Cross.",
      },
      coach: {
        title: "OP Päävalmentaja",
        lang: "fi",
        description:
          "AI tool that helps youth sports coaches support young athletes' mental well-being and find words for difficult conversations. Made with MIELI ry and OP Pohjola.",
      },
      apartments: {
        title: "Asuntohaku – HSL-matka-ajat",
        lang: "fi",
        description:
          "Apartment search tool that compares HSL public transport, bike, and car travel times from Oikotie listings to the places you visit most.",
      },
      soar: {
        title: "SOAR",
        description:
          "An experiment where 25 AI models traded crypto, and later US stocks, with paper money. It ran for 13 months and ended in November 2026. The site shows the result of every bot.",
      },
      polymarket: {
        title: "Polymarket Dashboard",
        description:
          "An experiment where an AI model bet on Polymarket prediction markets with $1,000 of paper money. Every day it researched the markets with web search and financial data. The dashboard shows every bet and its result.",
      },
      behaviourLab: {
        title: "AI Behaviour Lab",
        description:
          "Experiments on how Claude, an AI model, behaves. Each experiment has one question, one chart, and one answer.",
      },
      futurePrediction: {
        title: "Future Prediction",
        description:
          "Claude, an AI model, predicts what happens in the next month, the next year, and the next 10 years. Each prediction has a chance in percent. On the date, the site shows if it came true.",
      },
    },
  },
  media: { read: "Read", listen: "Listen", podcast: " podcast" },
  contact: {
    email: "Email",
    copy: "Copy address",
    copied: "Copied ✓",
    copiedSr: "Email address copied",
    failed: "Copying did not work. Select the address above and copy it.",
    links: {
      linkedin: { label: "LinkedIn", value: "Connect professionally" },
      instagram: { label: "Instagram", value: "Follow @tekoalyolli" },
      tiktok: { label: "TikTok", value: "Follow @tekoalyolli" },
      newsletter: { label: "AI Newsletter", value: "Subscribe for free (in Finnish)" },
      github: { label: "GitHub", value: "View my open source projects" },
    },
  },
  newTab: "(opens in a new tab)",
  backToTop: "Back to top ↑",
};

// Write the Finnish as a Finn writes it first, not as a translation. Job
// titles and other English terms stay in English, with lang="en".
// Non-breaking spaces (\u00A0) keep "1 000" on one line.
const fi: Copy = {
  skip: "Siirry sisältöön",
  nav: {
    label: "Osiot",
    sections: {
      about: "Minusta",
      experience: "Työkokemus",
      projects: "Projektit",
      media: "Mediassa",
      contact: "Yhteystiedot",
    },
    other: { lang: "en", href: "/", label: "English" },
  },
  hero: {
    kicker: (
      <>
        Psykologi &amp; <span lang="en">AI Research Engineer</span>
      </>
    ),
    line: "Yhdistän tekoälyä ja psykologiaa. Haluan ymmärtää, miten teknologia voi tuoda esiin ihmisten parhaat puolet.",
    contact: "Ota yhteyttä",
    projects: "Katso projektit",
  },
  fig: "Kuva",
  plates: {
    ice: {
      caption: "Helsinki merijäältä nähtynä.",
      alt: "Pitkätakkinen hahmo seisoo yksin merijäällä lumisateessa ja katsoo kohti Helsingin rantaa ja tuomiokirkon kupolia.",
    },
    patient: {
      caption: "Potilas.",
      alt: "Pieni robotti makaa terapeutin divaanilla. Lippalakkipäinen mies istuu nojatuolissa ja tekee muistiinpanoja.",
    },
    workshop: {
      caption: "Verstas.",
      alt: "Kädet kokoavat pöytälampun valossa mekaanisia aivoja hammasrattaista. Vieressä savuaa juotoskolvi.",
    },
  },
  headings: {
    about: "Minusta",
    experience: "Työkokemus",
    projects: "Projektit",
    media: "Mediassa",
    contact: "Ota yhteyttä",
  },
  about: {
    body: [
      <>
        Olen Olli Airola, helsinkiläinen psykologi (PsM) ja{" "}
        <span lang="en">AI research engineer</span>. Verkossa minut tunnetaan
        TekoälyOllina. Kehitin
        SocialHuman-somepalvelun, jossa kaikki sisältö on oikeiden ihmisten
        tekemää. Olen
        myös ollut mukana kehittämässä mielenterveyttä tukevia
        tekoälytyökaluja, kuten
        Sekasin-tekoälyapuria, Vanhemmuuden tekoälyapuria ja OP
        Päävalmentajaa. Lisäksi kirjoitan{" "}
        <a href="/uutiskirje/" className="ink-underline">
          Tekoälyn Huipulla -uutiskirjettä
        </a>
        , joka on Suomen suurimpia tekoälyuutiskirjeitä.
      </>,
      "Tekoälyä kehittäessäni nojaan sekä tekniseen osaamiseen että ihmismielen tuntemukseen. Tavoitteeni on, että teknologiasta on ihmisille aidosti hyötyä.",
    ],
    portraitAlt: "Lippalakkipäinen Olli Airola nojaa ulkona puiseen kaiteeseen.",
  },
  experience: [
    { role: "Chief Technology Officer", lang: "en", company: "Jollido", period: "4/2025 alkaen" },
    { role: "AI Research Engineer", lang: "en", company: "Illusian Founder Office", period: "10/2024 alkaen" },
    {
      role: "Yksinyrittäjä",
      period: "10/2023 alkaen",
      note: "Ohjelmistoprojekteja, tekoälykonsultointia, luentoja ja psykologisia arviointeja",
    },
    { role: "Data & AI Engineer", lang: "en", company: "Codento Oy", period: "4/2023–10/2023" },
    {
      role: "Psykologi",
      company: "Useita työnantajia",
      period: "1/2020–6/2023",
      note: "Asiakastyytyväisyys 4,48/5",
    },
  ],
  projects: {
    view: "Katso projekti →",
    retired: "Päättynyt",
    items: {
      socialhuman: {
        title: "SocialHuman",
        description:
          "Somepalvelu vain ihmisille. Julkaisut kuvataan suoraan sovelluksessa, eikä valmiita kuvia tai suodattimia voi käyttää. Jokainen julkaisu tarkistetaan, ennen kuin se näkyy muille. Ilmainen iOS:lle ja Androidille.",
      },
      jollido: {
        title: "Jollido",
        mine: "Olen Jollidon CTO.",
        description:
          "Jollido on psykologien kehittämä sovellus, josta saat apua sosiaaliseen jännittämiseen: tekoälyvalmentajan kanssa voit harjoitella etukäteen jännittäviä tilanteita, kuten palavereja, juhlia ja treffejä. Ladattavissa ilmaiseksi iOS:lle ja Androidille.",
      },
      ilma: {
        title: "Ilma",
        description:
          "Ilma ennustaa tarkemmin kuin Ilmatieteen laitos ja Foreca. Se yhdistää kuusi säämallia ja näyttää, kuinka paljon niiden ennusteet eroavat toisistaan. Erosta näet, miten luotettava ennuste on.",
      },
      newsletter: {
        title: "Tekoälyn Huipulla",
        description:
          "Yksi Suomen suurimmista tekoälyuutiskirjeistä. Ilmainen ja suomenkielinen. Tavoitteena on tehdä Suomesta tekoälyosaamisen ykkösmaa.",
      },
      sekasin: {
        title: "Sekasin-tekoälyapuri",
        description:
          "Tekoälyapuri, joka tukee nuoria silloin, kun Sekasin-chatissa ei ole ihmistä vastaamassa. Kehitetty Illusian Founder Officessa.",
      },
      parenting: {
        title: "Vanhemmuuden tekoälyapuri",
        description:
          "Tekoälyapuri, joka tukee vanhempia ympäri vuorokauden. Se antaa tutkittua tietoa vanhemmuudesta, lapsen kehityksestä ja mielenterveydestä. Kehitetty yhteistyössä MIELI ry:n, SOS-Lapsikylän ja Suomen Punaisen Ristin kanssa.",
      },
      coach: {
        title: "OP Päävalmentaja",
        description:
          "Tekoälytyökalu junioriurheilun valmentajille. Sen avulla valmentaja voi tukea urheilijoiden mielen hyvinvointia ja ottaa vaikeat asiat puheeksi. Kehitetty yhteistyössä MIELI ry:n ja OP Pohjolan kanssa.",
      },
      apartments: {
        title: "Asuntohaku – HSL-matka-ajat",
        description:
          "Asunnonhakutyökalu, joka näyttää Oikotien asunnoista matka-ajat paikkoihin, joissa käyt useimmin: HSL:n joukkoliikenteellä, pyörällä ja autolla.",
      },
      soar: {
        title: "SOAR",
        description:
          "Kokeilu, jossa 25 tekoälymallia kävi leikkirahalla kauppaa ensin kryptovaluutoilla ja myöhemmin myös yhdysvaltalaisilla osakkeilla. Se kesti 13 kuukautta ja päättyi marraskuussa 2026. Sivulta näkee jokaisen mallin tuloksen.",
      },
      polymarket: {
        title: "Polymarket Dashboard",
        lang: "en",
        description:
          "Kokeilu, jossa tekoälymalli löi vetoa Polymarketin ennustemarkkinoilla 1\u00A0000 leikkidollarilla. Malli kävi vetokohteet läpi joka päivä verkkohakujen ja taloustietojen avulla. Dashboardista näkee jokaisen vedon ja sen tuloksen.",
      },
      behaviourLab: {
        title: "AI Behaviour Lab",
        lang: "en",
        description:
          "Kokeita, joissa selvitetään, miten tekoälymalli Claude käyttäytyy. Jokaisessa kokeessa on yksi kysymys, yksi kaavio ja yksi vastaus.",
      },
      futurePrediction: {
        title: "Future Prediction",
        lang: "en",
        description:
          "Tekoälymalli Claude ennustaa, mitä tapahtuu seuraavan kuukauden, vuoden ja kymmenen vuoden aikana. Jokaiselle ennusteelle se antaa todennäköisyyden prosentteina. Kun määräpäivä koittaa, sivulta näkee, toteutuiko ennuste.",
      },
    },
  },
  media: { read: "Lue", listen: "Kuuntele", podcast: " -podcast" },
  contact: {
    email: "Sähköposti",
    copy: "Kopioi osoite",
    copied: "Kopioitu ✓",
    copiedSr: "Sähköpostiosoite kopioitu",
    failed: "Kopiointi ei onnistunut. Valitse osoite ja kopioi se itse.",
    links: {
      linkedin: { label: "LinkedIn", value: "Löydät minut LinkedInistä" },
      instagram: { label: "Instagram", value: "Seuraa @tekoalyolli" },
      tiktok: { label: "TikTok", value: "Seuraa @tekoalyolli" },
      newsletter: { label: "Tekoälyn Huipulla", value: "Tilaa ilmainen tekoälyuutiskirje" },
      github: { label: "GitHub", value: "Avoimen lähdekoodin projektini" },
    },
  },
  newTab: "(avautuu uuteen välilehteen)",
  backToTop: "Sivun alkuun ↑",
};

export const copy: Record<Lang, Copy> = { en, fi };

/**
 * The <head> texts of each page. scripts/prerender.mjs writes them into the
 * empty tags of index.html.
 */
export const enHead = {
  url: "https://olliairola.com/",
  locale: "en_US",
  title: "Olli Airola — Psychologist & AI Research Engineer",
  description:
    "Finnish psychologist and AI research engineer in Helsinki. Creator of SocialHuman, CTO at Jollido, and writer of the Tekoälyn Huipulla AI newsletter.",
  ogDescription:
    "Psychologist and AI research engineer. Creator of SocialHuman, the human-only social network, and AI tools for mental health.",
  imageAlt: "Olli Airola, psychologist and AI research engineer",
};

export const fiHead = {
  url: "https://olliairola.com/fi/",
  locale: "fi_FI",
  title: "Olli Airola (TekoälyOlli) – psykologi & AI Research Engineer",
  description:
    "Helsinkiläinen psykologi ja AI Research Engineer. SocialHumanin tekijä, Jollidon CTO ja Tekoälyn Huipulla -uutiskirjeen kirjoittaja.",
  ogDescription:
    "Psykologi ja AI Research Engineer. SocialHumanin tekijä, joka on myös ollut mukana kehittämässä mielenterveyttä tukevia tekoälytyökaluja.",
  imageAlt: "Olli Airola, psykologi ja AI Research Engineer",
};

/**
 * The course waitlist page at /kurssi/. The course is in Finnish only, so
 * this text has no English version and is not part of `Copy`.
 */
export const course = {
  skip: "Siirry sisältöön",
  home: "← Olli Airola",
  kicker: "Uusi kurssi",
  title: "Opeta Claudelle työsi",
  subtitle: "Sitten se tekee sen puolestasi.",
  lead: "Opetat kerran. Claude tekee sen siitä lähtien.",
  body: "Harjoittelet koko ajan omalla työlläsi, ja lopussa Claude tekee sen puolestasi.",
  form: {
    label: "Sähköpostiosoitteesi",
    submit: "Liity odotuslistalle",
    sending: "Lähetetään…",
    privacy:
      "Kuulet ensimmäisenä, kun kurssi aukeaa. Käytän osoitettasi vain tätä kurssia koskeviin viesteihin, ja voit pyytää sen poistoa milloin tahansa.",
    done: "Kiitos! Olet odotuslistalla. Kerron sinulle, kun kurssi aukeaa.",
    failed:
      `Lähetys ei onnistunut. Yritä uudelleen tai kirjoita osoitteeseen ${EMAIL}.`,
    subject: "Uusi odotuslistalainen: Opeta Claudelle työsi",
  },
  learnHeading: "Kurssilla opit",
  learn: [
    { name: "Hyvä pyyntö", text: "Kysyt oikein, ja vastaus osuu kohdalleen." },
    { name: "Research", lang: "en", text: "Claude tekee monta hakua ja kokoaa raportin lähteineen." },
    { name: "Projects, Instructions ja muisti", text: "Claude tuntee aineistosi, ohjeesi ja tyylisi joka kerta." },
    { name: "Connectors", lang: "en", text: "Claude lukee sähköpostisi, kalenterisi ja Google Driven." },
    { name: "Artifacts", lang: "en", text: "Pienet sovellukset, dokumentit, esitykset ja taulukot suoraan keskustelusta." },
    { name: "Excel, PowerPoint ja Chrome", text: "Claude työskentelee siellä, missä sinäkin." },
    { name: "Skills", lang: "en", text: "Tallennat työtapasi, ja Claude käyttää sitä aina oikeassa kohdassa." },
    { name: "Cowork", lang: "en", text: "Claude tekee monivaiheisen tehtävän koneellasi alusta loppuun." },
    { name: "Ajastus ja silmukat", text: "Claude tekee tehtävän joka viikko ilman sinua." },
  ] as { name: string; lang?: "en"; text: string }[],
  factsHeading: "Kurssi lyhyesti",
  facts: [
    { value: "Suomeksi", unit: "videot ja harjoitukset" },
    { value: "Omaan tahtiin", unit: "aloitat, kun sinulle sopii" },
    { value: "Oma tehtäväsi", unit: "harjoittelet omalla työlläsi" },
    { value: "Ei koodia", unit: "ohjelmointia ei tarvita" },
  ],
  note: "Käytät Clauden työpöytäsovellusta. Osa ominaisuuksista, esimerkiksi Research ja ajastetut tehtävät, vaatii maksullisen Claude-tilauksen.",
  cta: "Haluatko mukaan ensimmäisten joukossa?",
  link: { href: "/uutiskirje/", label: "Tekoälyn Huipulla -uutiskirje" },
  backToTop: "Sivun alkuun ↑",
};

/**
 * The newsletter page at /uutiskirje/. The newsletter is in Finnish only, so
 * this text has no English version and is not part of `Copy`. The facts come
 * from the issues of 2026: three main stories, short news and one tip in each,
 * about 1,000 words, on Sundays.
 */
export const newsletter = {
  skip: "Siirry sisältöön",
  home: "← Olli Airola",
  name: "Tekoälyn Huipulla",
  kicker: "Tekoälyn Huipulla -uutiskirje",
  title: "Viikon tekoälyuutiset suomeksi",
  lead: "Tekoälyn Huipulla on ilmainen suomenkielinen tekoälyuutiskirje. Saat viikon tärkeimmät uutiset ja yhden käytännön vinkin sähköpostiisi.",
  body: (
    <>
      Olen Olli Airola, psykologi ja <span lang="en">AI Research Engineer</span>.
      Olen kirjoittanut tätä uutiskirjettä vuodesta 2023, ja sillä on yli
      2&nbsp;000 tilaajaa.
    </>
  ),
  form: {
    heading: "Tilaa ilmaiseksi",
    help: (
      <>
        Kirjoita sähköpostiosoitteesi ja paina <span lang="en">Subscribe</span>. Kun
        painikkeessa näkyy ✓, tilaus on vastaanotettu.
      </>
    ),
    frameTitle: "Uutiskirjeen tilauslomake (Substack)",
    confirm:
      "Tarkista vielä, että osoite on oikein. Jos Substack pyytää sähköpostilla vahvistusta, tilaus alkaa vasta, kun avaat viestissä olevan linkin. Katso tarvittaessa myös roskapostikansiosta.",
    fallback: "Jos ✓ ei tule näkyviin tai osoitteessa on virhe, lataa sivu uudelleen ja yritä uudestaan. Voit myös",
    fallbackLink: "tilata Substackissa",
    note: "Kirje lähetetään Substackin kautta. Voit perua tilauksen milloin tahansa. Tilaamalla hyväksyt Substackin ehdot:",
    legal: [
      { name: "Käyttöehdot", link: "https://substack.com/tos" },
      { name: "Tietosuojakäytäntö", link: "https://substack.com/privacy" },
      {
        name: "Tietojen keruu",
        link: "https://substack.com/ccpa#information-collection-notice-and-disclosures",
      },
    ],
  },
  insideHeading: "Mitä kirjeessä on",
  inside: [
    {
      name: "Kolme pääuutista",
      text: "Viikon isoimmat tapahtumat ja niiden merkitys. Usein mukana ovat OpenAI, Anthropic ja Google.",
    },
    { name: "Muut uutiset", text: "Loput viikon tapahtumista lyhyesti." },
    {
      name: "Viikon AI-vinkki",
      text: "Käytännön ohje, esimerkiksi siitä, miten yhdistät Clauden sähköpostiisi ja kalenteriisi.",
    },
  ],
  issuesHeading: "Poimintoja aiemmista kirjeistä",
  tip: "Vinkki:",
  archive: "Kaikki kirjeet",
  faqHeading: "Usein kysyttyä",
  faq: [
    {
      q: "Mikä Tekoälyn Huipulla -uutiskirje on?",
      a: "Tekoälyn Huipulla on suomenkielinen uutiskirje, joka kertoo viikon tärkeimmät tekoälyuutiset ja antaa yhden käytännön vinkin. Se on ilmestynyt joulukuusta 2023 lähtien, ja sillä on yli 2\u00A0000 tilaajaa.",
    },
    {
      q: "Kuka uutiskirjettä kirjoittaa?",
      a: (
        <>
          Olli Airola eli TekoälyOlli. Hän on helsinkiläinen psykologi, joka
          työskentelee tekoälyn parissa: Jollidossa{" "}
          <span lang="en">CTO</span>:na ja Illusian Founder Officessa{" "}
          <span lang="en">AI Research Engineerinä</span>.
        </>
      ),
    },
    {
      q: "Kenelle kirje sopii?",
      a: "Kaikille, jotka haluavat pysyä perillä tekoälyn kehityksestä ja oppia hyödyntämään sitä työssään ja arjessaan. Teknistä taustaa ei tarvita.",
    },
    {
      q: "Maksaako uutiskirje jotain?",
      a: "Ei. Tilaaminen ja lukeminen on ilmaista.",
    },
    {
      q: "Milloin kirje ilmestyy?",
      a: "Kerran viikossa, yleensä sunnuntaisin. Joskus kirje voi olla tauolla. Yhden kirjeen lukee noin viidessä minuutissa.",
    },
    {
      q: "Miten perun tilauksen?",
      a: "Jokaisen kirjeen lopussa on linkki, josta tilauksen voi perua.",
    },
  ] as { q: string; a: ReactNode }[],
  cta: "Seuraava kirje sähköpostiisi?",
  ctaButton: "Tilaa ilmaiseksi",
  backToTop: "Sivun alkuun ↑",
};

/** The <head> texts of /uutiskirje/. */
export const newsletterHead = {
  url: "https://olliairola.com/uutiskirje/",
  locale: "fi_FI",
  title: "Tekoälyuutiskirje suomeksi | Tekoälyn Huipulla",
  description:
    "Viikon tärkeimmät tekoälyuutiset suomeksi ja yksi käytännön vinkki sähköpostiisi. Olli Airolan ilmaisella uutiskirjeellä on yli 2\u00A0000 tilaajaa.",
  image: "https://olliairola.com/og-uutiskirje.png",
  /** Servers of the sign-up form: the browser connects to them early. */
  preconnect: ["https://tekoalyolli.substack.com", "https://substackcdn.com"],
  imageAlt: "Viikon tekoälyuutiset suomeksi. Tekoälyn Huipulla, ilmainen uutiskirje.",
};

/** The 404 page: one page for both languages. */
export const notFound = {
  head: "Page not found — Olli Airola",
  label: "Error 404",
  title: "Page not found",
  titleFi: "Sivua ei löytynyt",
  home: "Front page",
  homeFi: "Etusivulle",
};

/** The <head> texts of /kurssi/. */
export const courseHead = {
  url: "https://olliairola.com/kurssi/",
  locale: "fi_FI",
  title: "Opeta Claudelle työsi – Olli Airolan kurssi",
  description:
    "Suomenkielinen kurssi, jolla opetat Claudelle yhden toistuvan työtehtäväsi. Sitten se tekee sen puolestasi. Liity odotuslistalle.",
  imageAlt: "Olli Airola",
};
