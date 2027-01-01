import type { ReactNode } from "react";
import { Snow } from "@/components/Snow";
import { LangContext } from "@/copy";

/** The frame of the pages in Finnish only: masthead, main and footer. */
export const FinnishPage = ({
  text: c,
  children,
}: {
  text: {
    skip: string;
    home: string;
    backToTop: string;
    /** One more page of this site, in the footer. */
    link?: { href: string; label: string };
  };
  children: ReactNode;
}) => (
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
        {children}
      </main>

      <footer className="elegant-container mt-8">
        <div className="border-t border-foreground" />
        <div className="mt-[3px] border-t-[3px] border-foreground" />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8">
          <p className="label">© {new Date().getFullYear()} Olli Airola · Helsinki</p>
        {c.link && (
          <a
            href={c.link.href}
            className="label -mx-1 -my-3 inline-flex min-h-[44px] items-center px-1 hover:bg-foreground hover:text-background"
          >
            {c.link.label}
          </a>
        )}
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
