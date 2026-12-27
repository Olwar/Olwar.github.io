import React from "react";
import { SectionHeading } from "./print";
import { useCopy } from "@/copy";
import { mediaItems } from "@/site-data";

const MediaSection = () => {
  const c = useCopy();
  return (
    <section aria-labelledby="media" className="scroll-reveal py-12 md:py-20">
      <SectionHeading id="media" number="04">
        {c.headings.media}
      </SectionHeading>

      <ul>
        {mediaItems.map((item) => (
          <li key={item.link} className="border-b border-foreground">
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-3 grid gap-2 px-3 py-6 transition-colors duration-150 hover:bg-foreground hover:text-background md:grid-cols-[15rem_minmax(0,1fr)_7rem] md:items-center md:gap-8"
            >
              <span className="flex items-center gap-4">
                <img
                  src={`/art/media/${item.logo}.png`}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="pixelated box-content h-12 w-12 shrink-0 border border-foreground"
                />
                <span className="label">
                  <span lang="fi">
                    {item.source}
                    {item.kind === "Podcast" && c.media.podcast}
                  </span>{" "}
                  <time dateTime={item.date} className="block">
                    {item.date.slice(0, 4)}
                  </time>
                </span>
              </span>
              <span
                lang="fi"
                className="font-serif text-xl leading-snug md:text-2xl"
              >
                {item.title}
              </span>
              <span className="label md:text-right">
                {item.kind === "Podcast" ? c.media.listen : c.media.read} →
                <span className="sr-only"> {c.newTab}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MediaSection;
