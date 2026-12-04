import React, { useState } from "react";
import { Plate, SectionHeading } from "@/components/print";
import { Snow } from "@/components/Snow";
import { LangContext, course as c } from "@/copy";

// Web3Forms sends each signup to the owner's email. The key is public by design.
const ACCESS_KEY = "fc390bf7-1d36-4da6-a799-076188825b96";

type Status = "idle" | "sending" | "done" | "failed";

const WaitlistForm = () => {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    const data = new FormData(event.currentTarget);
    data.append("access_key", ACCESS_KEY);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      setStatus(json.success ? "done" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "done") {
    return (
      <p role="status" className="ink-card p-5 font-serif text-xl leading-snug">
        {c.form.done}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl">
      <label htmlFor="email" className="label">
        {c.form.label}
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          className="min-h-[48px] w-full min-w-0 rounded-none border border-foreground bg-background px-4 text-lg text-foreground"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="ink-button shrink-0 disabled:cursor-wait"
        >
          {status === "sending" ? c.form.sending : c.form.submit}
        </button>
      </div>
      <input type="hidden" name="subject" value={c.form.subject} />
      <input type="hidden" name="from_name" value="olliairola.com/kurssi" />
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden="true"
        style={{ display: "none" }}
      />
      <p className="mt-4 text-sm leading-relaxed">{c.form.privacy}</p>
      <p role="status" className="mt-2 min-h-[1.5rem] text-sm font-medium">
        {status === "failed" && c.form.failed}
      </p>
    </form>
  );
};

const Course = () => (
  <LangContext.Provider value="fi">
    <div id="top" className="relative isolate min-h-screen bg-background">
      <Snow />
      <a
        href="#main"
        className="ink-button sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        {c.skip}
      </a>

      <header className="elegant-container">
        <div className="pt-3 sm:pt-4">
          <a
            href="/fi/"
            className="label -mx-1.5 inline-flex min-h-[44px] items-center px-1.5 hover:bg-foreground hover:text-background sm:-mx-2 sm:px-2"
          >
            {c.home}
          </a>
        </div>
        <div className="mt-1 border-t-[3px] border-foreground" />
        <div className="mt-[3px] border-t border-foreground" />
      </header>

      <main id="main" className="elegant-container">
        {/* Hero with the form */}
        <section
          id="liity"
          className="grid grid-cols-1 gap-x-8 gap-y-8 py-12 md:grid-cols-[minmax(0,1fr)_392px] md:gap-y-10 md:py-16 md:[grid-template-areas:'title_title'_'text_plate'] lg:gap-x-16 lg:gap-y-8 lg:py-20 lg:[grid-template-areas:'title_plate'_'text_plate']"
        >
          <div className="md:[grid-area:title] lg:self-end">
            <p className="label">{c.kicker}</p>
            <h1 className="mt-6 text-[clamp(2.75rem,10vw,6rem)] leading-[0.95] tracking-[-0.02em]">
              {c.title}
            </h1>
            <p className="mt-5 font-serif text-[1.375rem] italic leading-snug lg:text-[1.75rem]">
              {c.subtitle}
            </p>
          </div>
          <div className="md:[grid-area:text] lg:self-start">
            <p className="font-serif text-[1.375rem] leading-snug lg:text-[1.625rem]">
              {c.lead}
            </p>
            <p className="content-width mt-4 text-lg leading-relaxed">{c.body}</p>
            <div className="mt-10">
              <WaitlistForm />
            </div>
          </div>
          <Plate
            name="workshop"
            figure="1"
            priority
            className="md:self-start md:[grid-area:plate] lg:self-center"
          />
        </section>

        {/* What you learn */}
        <section aria-labelledby="opit" className="py-12 md:py-20">
          <SectionHeading id="opit" number="01">
            {c.learnHeading}
          </SectionHeading>
          <ul>
            {c.learn.map((item) => (
              <li
                key={item.name}
                className="grid gap-1 border-b border-foreground py-5 first:pt-0 md:grid-cols-[22rem_minmax(0,1fr)] md:gap-8"
              >
                <h3 lang={item.lang} className="text-2xl">
                  {item.name}
                </h3>
                <p className="text-lg leading-relaxed md:pt-0.5">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Facts and the second call to action */}
        <section aria-labelledby="lyhyesti" className="py-12 md:py-20">
          <SectionHeading id="lyhyesti" number="02">
            {c.factsHeading}
          </SectionHeading>
          <dl className="grid grid-cols-1 gap-px border border-foreground bg-foreground min-[440px]:grid-cols-2 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.unit} className="flex flex-col-reverse justify-end bg-background p-6">
                <dt className="label mt-3">{f.unit}</dt>
                <dd className="font-serif text-[2rem] leading-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="content-width mt-8 text-base leading-relaxed">{c.note}</p>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-6">
            <p className="font-serif text-[1.75rem] leading-snug">{c.cta}</p>
            <a href="#liity" className="ink-button">
              {c.form.submit}
            </a>
          </div>
        </section>
      </main>

      <footer className="elegant-container mt-8">
        <div className="border-t border-foreground" />
        <div className="mt-[3px] border-t-[3px] border-foreground" />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8">
          <p className="label">© {new Date().getFullYear()} Olli Airola · Helsinki</p>
          <a
            href="#top"
            className="label -mx-1 -my-3 inline-flex min-h-[44px] items-center px-1 hover:bg-foreground hover:text-background"
          >
            {c.backToTop}
          </a>
        </div>
      </footer>
    </div>
  </LangContext.Provider>
);

export default Course;
