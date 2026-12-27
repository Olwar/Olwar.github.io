import React from "react";
import { notFound as c } from "@/copy";

const NotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="elegant-container py-16 text-center">
        <p className="label">{c.label}</p>
        <h1 className="mt-6 text-5xl md:text-6xl">{c.title}</h1>
        <p lang="fi" className="mt-4 font-serif text-2xl italic">
          {c.titleFi}
        </p>
        <div className="dot-rule mx-auto mt-8 w-24" aria-hidden="true" />
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="/" className="ink-button">
            {c.home}
          </a>
          <a href="/fi/" lang="fi" className="ink-button ink-button-outline">
            {c.homeFi}
          </a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
