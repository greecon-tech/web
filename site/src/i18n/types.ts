import type { ReactNode } from "react";
import type { PageKey } from "../lib/seo";

/** Renders a link to another page of the site in the current language. */
export type LinkFn = (page: PageKey, label: ReactNode) => ReactNode;

export type PageMeta = {
  /** <title>, roughly 60 characters. */
  title: string;
  /** Meta description, roughly 155 characters. */
  description: string;
  /** Social-card title; defaults to `title`. */
  ogTitle?: string;
  /** Breadcrumb label. */
  crumb: string;
};

export type PhilosophyContent = { title: string; lines: ReactNode[] };

export type DetailPageContent = {
  title: string;
  subtitle: string;
  intro: string;
  sections: { title: string; body: ReactNode }[];
  philosophy: PhilosophyContent;
};

/** A sales landing page for one offer (home solar, business solar, hotel wastewater). */
export type SolutionContent = {
  /** Short label above the H1. */
  eyebrow: string;
  /** H1, containing the page's primary keyword. */
  title: string;
  /** Answer-first opening paragraph (40–60 words), what assistants should quote. */
  answer: string;
  /** Points shown as a list under the answer. */
  highlights: string[];
  sections: { title: string; body: ReactNode }[];
  stepsHeading: string;
  steps: { title: string; body: string }[];
  /** Plain-text questions and answers: shown on the page and emitted as FAQPage structured data. */
  faq: { q: string; a: string }[];
  /** Name and type for the Service structured data. */
  serviceName: string;
  serviceType: string;
  /** Subject line for the quote e-mail. */
  quoteSubject: string;
  /** Primary sources for the facts on the page. */
  sources: { label: string; url: string }[];
  /** Short name used on cards and in links from other pages. */
  cardTitle: string;
  cardText: string;
};

export type LegalContent = {
  title: string;
  updated: string;
  intro: ReactNode[];
  sections: { title: string; body: ReactNode }[];
};

export interface Dictionary {
  meta: Record<PageKey, PageMeta>;

  site: {
    tagline: string;
    keywords: string[];
    platformDescription: string;
    processName: string;
    services: Record<"energy" | "agriculture" | "water", { name: string; serviceType: string }>;
  };

  header: {
    menu: string;
    close: string;
    goHome: string;
    mainNav: string;
    platformCta: string;
    call: string;
    email: string;
    blog: string;
    links: Record<"home" | "energy" | "agriculture" | "water" | "technology" | "gaia", string>;
    /** Accessible name for the language switcher, e.g. "Language". */
    language: string;
  };

  footer: {
    explore: string;
    legal: string;
    follow: string;
    language: string;
    terms: string;
    privacy: string;
    blog: string;
    socialLabel: string;
    rights: string;
    links: Record<"energy" | "agriculture" | "water" | "technology" | "gaia", string>;
  };

  contact: {
    heading: string;
    tagline: string;
    copy: string;
    email: string;
    phone: string;
    location: string;
    locationValue: string;
  };

  blog: {
    /** What the blog calls itself, and its description, for structured data. */
    siteName: string;
    description: string;
    heading: string;
    allArticles: string;
    readArticle: string;
    /** Shown when the articles are in a different language from the page. */
    englishOnly: string;
    categories: Record<string, string>;
    moreOn: Record<"energy" | "agriculture" | "water" | "platform" | "technology", string>;
  };

  alt: { gaiaMark: string; platformScreenshot: string; platformDiagram: string };
  aria: { openPlatform: string; backHome: string; greeconHome: string; mainSections: string };

  home: {
    hero: ReactNode[];
    cards: Record<"energy" | "agriculture" | "water", { title: string; text: string }>;
    platform: { heading: string; body: ReactNode; open: string; seeTechnology: string };
    impact: { heading: string; text: string };
    partnerships: { heading: string; text: string };
    future: { heading: string; text: string };
  };

  technology: {
    title: string;
    intro: string;
    open: string;
    steps: { title: string; body: string; emphasis?: string }[];
    philosophy: PhilosophyContent;
    poweredBy: string;
  };

  /** Calls to action and shared labels for the sales pages. */
  sales: {
    quoteHeading: string;
    quoteText: string;
    quoteButton: string;
    callButton: string;
    faqHeading: string;
    solutionsHeading: string;
    solutionsIntro: string;
    /** Text before the list of documents a visitor can send with a quote request. */
    quoteBodyIntro: string;
    sourcesHeading: string;
  };

  solutions: Record<"solarHomes" | "solarBusiness" | "hotelWastewater", SolutionContent>;

  /** Questions and answers on the home page (also FAQPage structured data). */
  homeFaq: { q: string; a: string }[];

  energy: DetailPageContent;
  agriculture: DetailPageContent;
  water: DetailPageContent;

  gaia: { lede: string; paragraphs: ReactNode[] };

  terms: (ln: LinkFn) => LegalContent;
  privacy: (ln: LinkFn) => LegalContent;
}
