import { createElement, Fragment, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { copy, course, courseHead, enHead, fiHead, type Lang, type ProjectKey } from "./copy";
import { EMAIL, SITE, contactLinks, employers, mediaItems, otherProfiles, projects } from "./site-data";

/**
 * What search engines and AI engines read: the structured data (schema.org)
 * of each page, and llms.txt. scripts/prerender.mjs writes them at build
 * time. The text comes from copy.tsx and the facts from site-data.ts.
 */
const PERSON = { "@id": `${SITE}#person` };
const WEBSITE = { "@id": `${SITE}#website` };

const head = { en: enHead, fi: fiHead };

/** The jobs that go on today, with a company, from the Experience section. */
const currentJobs = copy.en.experience.filter((j) => j.company && j.period.endsWith("Present"));
if (!currentJobs.length) throw new Error("No current job in the Experience section");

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
  jobTitle: [lang === "fi" ? "Psykologi" : "Psychologist", ...currentJobs.map((j) => j.role)],
  worksFor: currentJobs.map((j) => ({ "@type": "Organization", name: j.company, ...employers[j.company!] })),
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
  // The newsletter is not a profile: it is a work, below. jollido.app has its
  // own @id for him, and the last link joins the two.
  sameAs: [
    ...contactLinks.filter((l) => l.key !== "newsletter").map((l) => l.href),
    ...otherProfiles,
    "https://jollido.app/about#olli-airola",
  ],
});

const media = mediaItems.map((m) => ({
  "@type": m.kind === "Podcast" ? "PodcastEpisode" : m.byOlli ? "Article" : "NewsArticle",
  "@id": m.link,
  url: m.link,
  [m.kind === "Podcast" ? "name" : "headline"]: m.fullTitle ?? m.title,
  datePublished: m.date,
  inLanguage: "fi",
  ...(m.byOlli ? { author: PERSON } : { [m.kind === "Podcast" ? "actor" : "mentions"]: PERSON }),
  ...(m.kind === "Podcast"
    ? { partOfSeries: { "@type": "PodcastSeries", name: m.source } }
    : { publisher: { "@type": "Organization", name: m.publisher } }),
}));

/** The newsletter has a Finnish name only; its English card says "AI Newsletter". */
const workName = (key: ProjectKey, lang: Lang) =>
  copy[key === "newsletter" ? "fi" : lang].projects.items[key].title;

const works = (lang: Lang) =>
  projects.map((p) => ({
    "@type": p.type,
    "@id": p.id ?? `${SITE}#${p.key}`,
    ...(p.article ? { subjectOf: { "@type": "NewsArticle", url: p.link } } : { url: p.link }),
    name: workName(p.key, lang),
    description: copy[lang].projects.items[p.key].description,
    [p.role]: PERSON,
    ...(p.type === "Periodical" && { inLanguage: "fi", alternateName: "Tekoälyn huipulla" }),
    ...(p.stores && {
      applicationCategory: p.key === "socialhuman" ? "SocialNetworkingApplication" : "HealthApplication",
      operatingSystem: "iOS, Android",
      installUrl: p.stores,
    }),
  }));

/** The structured data of a home page. `modified` is the day its text last changed. */
export const homeGraph = (lang: Lang, modified?: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    website,
    {
      "@type": "ProfilePage",
      "@id": `${head[lang].url}#profile`,
      url: head[lang].url,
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
      name: course.title,
      description: courseHead.description,
      inLanguage: "fi",
      provider: PERSON,
    },
    { "@type": "Person", ...PERSON, name: "Olli Airola", url: SITE },
  ],
});

const plain = (node: ReactNode) =>
  renderToStaticMarkup(createElement(Fragment, null, node))
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

/** llms.txt: the English page as plain Markdown, for AI agents that ask for it. */
export const llmsTxt = () => {
  const c = copy.en;
  const jobs = c.experience.map(
    (j) => `- ${j.role}${j.company ? `, ${j.company}` : ""} (${j.period})${j.note ? `: ${j.note}` : ""}`
  );
  const work = projects.map((p) => {
    const { description } = c.projects.items[p.key];
    const stores = p.stores ? ` App Store: ${p.stores[0]} Google Play: ${p.stores[1]}` : "";
    return `- [${workName(p.key, "en")}](${p.link})${p.retired ? " (retired)" : ""}: ${description}${stores}`;
  });
  const press = mediaItems.map(
    (m) =>
      `- [${m.fullTitle ?? m.title}](${m.link}): ${m.source}${m.kind === "Podcast" ? " podcast" : ""}, ${m.date}${m.byOlli ? ", written by Olli Airola" : ""}`
  );
  return `# Olli Airola

> Olli Airola, also known as TekoälyOlli. ${enHead.description}

- Website in English: ${enHead.url}
- Website in Finnish: ${fiHead.url}
- Email: ${EMAIL}

## About, in his own words

${c.about.body.map(plain).join("\n\n")}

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
