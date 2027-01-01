import { FinnishPage } from "@/components/FinnishPage";
import { Plate, SectionHeading } from "@/components/print";
import { copy, newsletter as c } from "@/copy";
import { SUBSTACK, issues } from "@/site-data";

/** 2026-12-22 as 22.12.2026. */
const finnishDate = (date: string) => date.split("-").reverse().map(Number).join(".");

const newTab = { target: "_blank", rel: "noopener noreferrer" };
const NewTab = () => <span className="sr-only"> {copy.fi.newTab}</span>;

/**
 * Substack's own form, so each sign-up goes to the Substack list. Up to 160 px
 * of height it shows the form only; from 165 px it adds its title. Its text is
 * in English (Substack has no Finnish), so the Finnish help is around it. At
 * 384 px of width its field lines up with the text of the card.
 *
 * The sandbox has no `allow-popups` on purpose. On submit, Substack opens
 * about:blank in a new tab and sends it to its own page later. A reader in an
 * Android in-app browser was left on the blank tab. Without the new tab, the
 * form shows ✓ in its button, and `help` explains it. The sandbox also stops
 * the legal links in the form, so the card has its own. `allow-modals` lets
 * Substack say "confirm your email" (an alert).
 */
const SignUp = () => (
  <div id="tilaa" className="dither-shadow max-w-xl scroll-mt-6">
    <div className="ink-card pt-4">
      <h2 className="px-5 text-[1.75rem]">{c.form.heading}</h2>
      <p className="mt-1 px-5">{c.form.help}</p>
      <iframe
        src={`${SUBSTACK}embed`}
        title={c.form.frameTitle}
        sandbox="allow-forms allow-modals allow-same-origin allow-scripts"
        className="one-bit-frame mx-2 -mt-1 block h-[160px] w-[calc(100%-1rem)] max-w-[384px] border-0"
      />
      <p className="border-t border-foreground px-5 pt-4 leading-relaxed">{c.form.confirm}</p>
      <p className="px-5 pt-2 leading-relaxed">
        {c.form.fallback}{" "}
        <a
          href={`${SUBSTACK}subscribe`}
          {...newTab}
          className="ink-underline inline-flex min-h-[44px] items-center"
        >
          {c.form.fallbackLink}
          <NewTab />
        </a>
        .
      </p>
      <p className="border-t border-foreground px-5 pt-4 text-sm leading-relaxed">{c.form.note}</p>
      <ul className="flex flex-wrap gap-x-5 px-5 pb-1 text-sm">
        {c.form.legal.map((item) => (
          <li key={item.link}>
            <a
              href={item.link}
              {...newTab}
              className="ink-underline inline-flex min-h-[44px] items-center"
            >
              {item.name}
              <NewTab />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Newsletter = () => (
  <FinnishPage text={c}>
    {/* Hero with the form */}
    <section className="grid grid-cols-1 gap-x-8 gap-y-8 pb-12 pt-6 md:grid-cols-[minmax(0,1fr)_392px] md:gap-y-8 md:pb-16 md:pt-8 md:[grid-template-areas:'title_title'_'text_plate'] lg:gap-x-16 lg:gap-y-6 lg:pb-20 lg:pt-12 lg:[grid-template-areas:'title_plate'_'text_plate']">
      <div className="md:[grid-area:title] lg:self-end">
        <p className="label">{c.kicker}</p>
        <h1 className="mt-4 text-[clamp(2rem,8.6vw,4.5rem)] leading-[0.98] tracking-[-0.02em]">
          {c.title}
        </h1>
      </div>
      <div className="md:[grid-area:text] lg:self-start">
        <p className="font-serif text-xl leading-snug md:text-[1.375rem] lg:text-2xl">
          {c.lead}
        </p>
        <div className="mt-6">
          <SignUp />
        </div>
        <p className="content-width mt-8 text-lg leading-relaxed">{c.body}</p>
      </div>
      <Plate
        name="patient"
        figure="1"
        priority
        className="md:self-start md:[grid-area:plate] lg:self-center"
      />
    </section>

    {/* What each issue has */}
    <section aria-labelledby="sisalto" className="py-12 md:py-20">
      <SectionHeading id="sisalto" number="01">
        {c.insideHeading}
      </SectionHeading>
      <ul>
        {c.inside.map((item) => (
          <li
            key={item.name}
            className="grid gap-1 border-b border-foreground py-5 first:pt-0 md:grid-cols-[22rem_minmax(0,1fr)] md:gap-8"
          >
            <h3 className="text-2xl">{item.name}</h3>
            <p className="text-lg leading-relaxed md:pt-0.5">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>

    {/* Issues to read first */}
    <section aria-labelledby="kirjeet" className="py-12 md:py-20">
      <SectionHeading id="kirjeet" number="02">
        {c.issuesHeading}
      </SectionHeading>
      <ul>
        {issues.map((issue) => (
          <li
            key={issue.link}
            className="relative -mx-3 grid gap-2 px-3 py-6 transition-colors duration-150 after:absolute after:inset-x-3 after:bottom-0 after:border-b after:border-foreground first:-mt-6 hover:bg-foreground hover:text-background has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-[-3px] md:grid-cols-[9rem_minmax(0,1fr)] md:gap-8"
          >
            <time dateTime={issue.date} className="label md:pt-2">
              {finnishDate(issue.date)}
            </time>
            <div>
              <h3 className="text-xl leading-snug md:text-2xl">
                <a href={issue.link} {...newTab} className="stretched-link">
                  {issue.title}
                  <NewTab />
                </a>
              </h3>
              <p className="mt-1 max-w-[62ch]">{issue.stories}</p>
              <p className="mt-1 font-medium">
                {c.tip} {issue.tip}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <a href={`${SUBSTACK}archive`} {...newTab} className="ink-button ink-button-outline mt-10">
        {c.archive}
        <NewTab />
      </a>
    </section>

    {/* Questions and the second call to action */}
    <section aria-labelledby="kysyttya" className="py-12 md:py-20">
      <SectionHeading id="kysyttya" number="03">
        {c.faqHeading}
      </SectionHeading>
      <ul>
        {c.faq.map((item) => (
          <li
            key={item.q}
            className="grid gap-2 border-b border-foreground py-5 first:pt-0 md:grid-cols-[22rem_minmax(0,1fr)] md:gap-8"
          >
            <h3 className="text-2xl">{item.q}</h3>
            <p className="content-width text-lg leading-relaxed md:pt-0.5">{item.a}</p>
          </li>
        ))}
      </ul>
      <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-6">
        <p className="font-serif text-[1.75rem] leading-snug">{c.cta}</p>
        <a href="#tilaa" className="ink-button">
          {c.ctaButton}
        </a>
      </div>
    </section>
  </FinnishPage>
);

export default Newsletter;
