import { copy, courseHead, enHead, fiHead, type Lang } from "./copy";
import { EMAIL, SITE, contactLinks, mediaItems, otherProfiles, projects } from "./site-data";

/**
 * What search engines and AI engines read: the structured data (schema.org)
 * of each page, and llms.txt. scripts/prerender.mjs writes them at build
 * time. The text comes from copy.tsx and the facts from site-data.ts.
 */
const PERSON = { "@id": `${SITE}#person` };
const WEBSITE = { "@id": `${SITE}#website` };

export const pageUrl: Record<Lang, string> = { en: SITE, fi: `${SITE}fi/` };
const head: Record<Lang, { title: string; description: string }> = { en: enHead, fi: fiHead };

const website = {
  "@type": "WebSite",
  ...WEBSITE,
  url: SITE,
  name: "Olli Airola",
  alternateName: ["TekoälyOlli", "olliairola.com"],
  inLanguage: ["en", "fi"],
  publisher: PERSON,
};

const person = (lang: Lang) => ({
  "@type": "Person",
  ...PERSON,
  name: "Olli Airola",
  givenName: "Olli",
  familyName: "Airola",
  alternateName: "TekoälyOlli",
  url: SITE,
  image: ["1x1", "4x3", "16x9"].map((ratio) => `${SITE}olli-airola-${ratio}.jpg`),
  email: `mailto:${EMAIL}`,
  description: head[lang].description,
  jobTitle: ["AI Research Engineer", "Chief Technology Officer", lang === "fi" ? "Psykologi" : "Psychologist"],
  worksFor: [
    { "@type": "Organization", name: "Jollido", url: "https://jollido.app/" },
    { "@type": "Organization", name: "Illusian Founder Office" },
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: lang === "fi" ? "Psykologian maisteri (PsM)" : "Master of Psychology (M.Psych.)",
  },
  address: { "@type": "PostalAddress", addressLocality: "Helsinki", addressCountry: "FI" },
  knowsLanguage: ["fi", "en"],
  knowsAbout:
    lang === "fi"
      ? ["Tekoäly", "Psykologia", "Tekoäly mielenterveyden tukena", "Kielimallit", "Ohjelmistokehitys"]
      : ["Artificial intelligence", "Psychology", "AI in mental health", "Large language models", "Software development"],
  sameAs: [...contactLinks.map((l) => l.href), ...otherProfiles],
});

const media = mediaItems.map((m) => ({
  "@type": m.kind === "Podcast" ? "PodcastEpisode" : m.byOlli ? "Article" : "NewsArticle",
  "@id": m.link,
  url: m.link,
  [m.kind === "Podcast" ? "name" : "headline"]: m.title,
  datePublished: m.date,
  inLanguage: "fi",
  ...(m.byOlli ? { author: PERSON } : { [m.kind === "Podcast" ? "actor" : "mentions"]: PERSON }),
  ...(m.kind === "Podcast"
    ? { partOfSeries: { "@type": "PodcastSeries", name: m.source } }
    : { publisher: { "@type": "Organization", name: m.source.split(" ")[0] } }),
}));

const works = (lang: Lang) =>
  projects.map((p) => ({
    "@type": p.type,
    "@id": `${p.link}#project`,
    url: p.link,
    // The newsletter has a Finnish name only; its English card says "AI Newsletter".
    name: copy[p.key === "newsletter" ? "fi" : lang].projects.items[p.key].title,
    description: copy[lang].projects.items[p.key].description,
    [p.role]: PERSON,
    ...(p.type === "Periodical" && { inLanguage: "fi" }),
    ...(p.stores && {
      applicationCategory: p.key === "socialhuman" ? "SocialNetworkingApplication" : "HealthApplication",
      operatingSystem: "iOS, Android",
      installUrl: p.stores,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    }),
  }));

/** The structured data of the home page. `modified` is the day its text last changed. */
export const homeGraph = (lang: Lang, modified?: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    website,
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl[lang]}#profile`,
      url: pageUrl[lang],
      name: head[lang].title,
      description: head[lang].description,
      inLanguage: lang,
      isPartOf: WEBSITE,
      mainEntity: PERSON,
      ...(modified && { dateModified: modified }),
    },
    person(lang),
    ...works(lang),
    ...media,
  ],
});

export const courseGraph = (modified?: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    website,
    {
      "@type": "WebPage",
      "@id": `${courseHead.url}#page`,
      url: courseHead.url,
      name: courseHead.title,
      description: courseHead.description,
      inLanguage: "fi",
      isPartOf: WEBSITE,
      mainEntity: { "@id": `${courseHead.url}#course` },
      ...(modified && { dateModified: modified }),
    },
    {
      "@type": "Course",
      "@id": `${courseHead.url}#course`,
      url: courseHead.url,
      name: "Opeta Claudelle työsi",
      description: courseHead.description,
      inLanguage: "fi",
      provider: PERSON,
    },
    { "@type": "Person", ...PERSON, name: "Olli Airola", url: SITE },
  ],
});

/** llms.txt: the English page as plain Markdown, for AI agents that ask for it. */
export const llmsTxt = () => {
  const c = copy.en;
  const jobs = c.experience.map(
    (j) => `- ${j.role}${j.company ? `, ${j.company}` : ""} (${j.period})${j.note ? `: ${j.note}` : ""}`
  );
  const work = projects.map((p) => {
    const { title, description } = c.projects.items[p.key];
    const stores = p.stores ? ` App Store: ${p.stores[0]} Google Play: ${p.stores[1]}` : "";
    return `- [${title}](${p.link})${p.retired ? " (retired)" : ""}: ${description}${stores}`;
  });
  const press = [...mediaItems]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(
      (m) =>
        `- [${m.title}](${m.link}): ${m.source}${m.kind === "Podcast" ? " podcast" : ""}, ${m.date}${m.byOlli ? ", written by Olli Airola" : ""}`
    );
  return `# Olli Airola

> Olli Airola (also known as TekoälyOlli) is a psychologist (M.Psych.) and AI research engineer based in Helsinki, Finland. He created SocialHuman, the human-only social network, is the CTO of Jollido, builds AI tools for mental health, and writes Tekoälyn Huipulla, one of the biggest AI newsletters in Finland.

- Website in English: ${pageUrl.en}
- Website in Finnish: ${pageUrl.fi}
- Email: ${EMAIL}

## Experience

${jobs.join("\n")}

## Projects

${work.join("\n")}

## Media (in Finnish)

${press.join("\n")}

## Profiles

${[...contactLinks.map((l) => l.href), ...otherProfiles].map((u) => `- ${u}`).join("\n")}
`;
};
