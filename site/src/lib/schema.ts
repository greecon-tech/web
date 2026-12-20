import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import type { BlogPost } from "./blog";
import { BLOG_URL, ORG, OG_IMAGE, PAGES, PLATFORM_URL, SITE_URL, pageUrl, type PageKey } from "./seo";

const abs = (path: string) => `${SITE_URL}${path}`;

export const ids = {
  org: `${SITE_URL}/#organization`,
  site: `${SITE_URL}/#website`,
  platform: `${SITE_URL}/#platform`
} as const;

const area = { "@type": "Country", name: "Albania" };

type ServiceKey = "energy" | "agriculture" | "water";
export type SolutionKey = "solarHomes" | "solarBusiness" | "hotelWastewater";
export const SOLUTION_KEYS: SolutionKey[] = ["solarHomes", "solarBusiness", "hotelWastewater"];
const serviceKeys: ServiceKey[] = ["energy", "agriculture", "water"];
const serviceId = (key: ServiceKey | SolutionKey, locale: Locale) => `${pageUrl(key, locale)}#service`;
const isSolution = (key: PageKey): key is SolutionKey => (SOLUTION_KEYS as string[]).includes(key);

function organization(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@type": "Organization",
    "@id": ids.org,
    name: ORG.name,
    legalName: ORG.legalName,
    taxID: ORG.taxId,
    url: SITE_URL + "/",
    slogan: t.site.tagline,
    description: t.meta.home.description,
    logo: { "@type": "ImageObject", url: abs("/greecon-mark.svg"), caption: "Greecon logo" },
    image: abs(OG_IMAGE.url),
    email: ORG.email,
    telephone: ORG.telephone,
    address: { "@type": "PostalAddress", ...ORG.address },
    areaServed: area,
    sameAs: ORG.sameAs,
    knowsAbout: [
      "Renewable energy",
      "Solar photovoltaic systems",
      "Agrivoltaics",
      "Battery energy storage",
      "Smart agriculture",
      "IoT sensors",
      "SCADA",
      "Water management",
      "Wastewater treatment and reuse",
      "Industrial automation"
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: ORG.email,
        telephone: ORG.telephone,
        availableLanguage: ["English", "Albanian"]
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Greecon systems",
      itemListElement: [
        ...serviceKeys.map((key) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": serviceId(key, locale),
            name: t.site.services[key].name,
            url: pageUrl(key, locale)
          }
        })),
        ...SOLUTION_KEYS.map((key) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": serviceId(key, locale),
            name: t.solutions[key].serviceName,
            url: pageUrl(key, locale)
          }
        }))
      ]
    }
  };
}

function website(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": ids.site,
    url: SITE_URL + "/",
    name: ORG.name,
    description: getDictionary(locale).site.tagline,
    inLanguage: LOCALES.map((code) => LOCALE_INFO[code].htmlLang),
    publisher: { "@id": ids.org }
  };
}

/** Site-wide graph, rendered once in each root layout. */
export function siteGraph(locale: Locale) {
  return { "@context": "https://schema.org", "@graph": [organization(locale), website(locale)] };
}

/** The Greecon Platform (app.greecon.earth) as a software entity. */
export function platformNode(locale: Locale) {
  return {
    "@type": "SoftwareApplication",
    "@id": ids.platform,
    name: "Greecon Platform",
    description: getDictionary(locale).site.platformDescription,
    url: PLATFORM_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    screenshot: abs("/platform-screenshot.jpg"),
    publisher: { "@id": ids.org }
  };
}

export function gaiaNode(locale: Locale) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${pageUrl("gaia", locale)}#software`,
    name: "GAIA Tech",
    description: getDictionary(locale).meta.gaia.description,
    url: pageUrl("gaia", locale),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    isPartOf: { "@id": ids.platform },
    publisher: { "@id": ids.org }
  };
}

/**
 * The Greecon Blog, with the articles currently featured on the page. `base` is the blog root the page links to
 * (the Albanian blog when it exists, otherwise the English one), so the entity describes what visitors really get.
 */
export function blogNode(posts: ReadonlyArray<BlogPost>, locale: Locale, base: string) {
  const blogLocale = base === BLOG_URL ? DEFAULT_LOCALE : locale;
  const t = getDictionary(blogLocale);
  return {
    "@type": "Blog",
    "@id": `${base}/#blog`,
    name: t.blog.siteName,
    url: `${base}/`,
    description: t.blog.description,
    inLanguage: LOCALE_INFO[blogLocale].htmlLang,
    publisher: { "@id": ids.org },
    ...(posts.length
      ? {
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: post.url,
            datePublished: post.date,
            inLanguage: post.lang,
            ...(post.description ? { description: post.description } : {}),
            ...(post.category ? { articleSection: post.category } : {})
          }))
        }
      : {})
  };
}

function serviceNode(key: ServiceKey, locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@type": "Service",
    "@id": serviceId(key, locale),
    name: t.site.services[key].name,
    serviceType: t.site.services[key].serviceType,
    description: t.meta[key].description,
    url: pageUrl(key, locale),
    provider: { "@id": ids.org },
    areaServed: area,
    image: abs(OG_IMAGE.url)
  };
}

/** A sales page's offer as a Service, linked to the broader sector service it belongs to. */
function solutionServiceNode(key: SolutionKey, locale: Locale) {
  const t = getDictionary(locale);
  const c = t.solutions[key];
  const parent: ServiceKey = key === "hotelWastewater" ? "water" : "energy";
  return {
    "@type": "Service",
    "@id": serviceId(key, locale),
    name: c.serviceName,
    serviceType: c.serviceType,
    description: t.meta[key].description,
    url: pageUrl(key, locale),
    provider: { "@id": ids.org },
    areaServed: area,
    isRelatedTo: { "@id": serviceId(parent, locale) },
    image: abs(OG_IMAGE.url),
    potentialAction: {
      "@type": "CommunicateAction",
      name: t.sales.quoteHeading,
      target: `mailto:${ORG.email}`
    }
  };
}

/** Questions and answers shown on a page, as FAQPage. Only for Q&As that are visible on that page. */
export function faqNode(key: PageKey, locale: Locale, items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl(key, locale)}#faq`,
    inLanguage: LOCALE_INFO[locale].htmlLang,
    isPartOf: { "@id": `${pageUrl(key, locale)}#webpage` },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };
}

/** How-to-buy steps on a sales page. */
function stepsNode(key: SolutionKey, locale: Locale) {
  const c = getDictionary(locale).solutions[key];
  return {
    "@type": "ItemList",
    "@id": `${pageUrl(key, locale)}#steps`,
    name: c.stepsHeading,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: c.steps.length,
    itemListElement: c.steps.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.title,
      description: step.body
    }))
  };
}

/** The ordered steps shown on the Technology & Process page, as a list. */
export function processList(locale: Locale) {
  const t = getDictionary(locale);
  const steps = t.technology.steps;
  return {
    "@type": "ItemList",
    "@id": `${pageUrl("technology", locale)}#process`,
    name: t.site.processName,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: steps.length,
    itemListElement: steps.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.title,
      description: step.body
    }))
  };
}

/** WebPage + breadcrumb (+ page-specific entities) for one page in one language. */
export function pageGraph(key: PageKey, locale: Locale, extra: object[] = []) {
  const t = getDictionary(locale);
  const page = PAGES[key];
  const meta = t.meta[key];
  const url = pageUrl(key, locale);
  const isService = key === "energy" || key === "agriculture" || key === "water" || isSolution(key);
  const nodes: object[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: LOCALE_INFO[locale].htmlLang,
      isPartOf: { "@id": ids.site },
      about: { "@id": isService ? serviceId(key, locale) : ids.org },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: abs(OG_IMAGE.url),
        width: OG_IMAGE.width,
        height: OG_IMAGE.height
      },
      dateModified: page.lastModified,
      ...(key === "home" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
      ...(page.speakable ? { speakable: { "@type": "SpeakableSpecification", cssSelector: page.speakable } } : {})
    }
  ];

  if (key !== "home") {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.meta.home.crumb, item: pageUrl("home", locale) },
        { "@type": "ListItem", position: 2, name: meta.crumb, item: url }
      ]
    });
  }

  if (isSolution(key)) {
    const c = t.solutions[key];
    const parent = key === "hotelWastewater" ? "water" : "energy";
    // Home › sector › offer, so the page sits under its sector in search results.
    const crumb = nodes[1] as { itemListElement: object[] };
    crumb.itemListElement = [
      { "@type": "ListItem", position: 1, name: t.meta.home.crumb, item: pageUrl("home", locale) },
      { "@type": "ListItem", position: 2, name: t.meta[parent].crumb, item: pageUrl(parent, locale) },
      { "@type": "ListItem", position: 3, name: meta.crumb, item: url }
    ];
    nodes.push(solutionServiceNode(key, locale), faqNode(key, locale, c.faq), stepsNode(key, locale));
  } else if (isService) nodes.push(serviceNode(key, locale));
  return { "@context": "https://schema.org", "@graph": [...nodes, ...extra] };
}
