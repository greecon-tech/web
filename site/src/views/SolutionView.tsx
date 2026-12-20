import Link from "next/link";
import { Contact, SiteFooter } from "../components/Contact";
import { BlogCta, DetailSection, ReturnMark } from "../components/DetailPage";
import { EnergyIcon, WaterIcon } from "../components/icons";
import { JsonLd } from "../components/JsonLd";
import { FaqSection, QuoteCta, SolutionLinks } from "../components/SalesBlocks";
import { localePath, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { getBlogBase } from "../lib/blog";
import { SOLUTION_KEYS, pageGraph, type SolutionKey } from "../lib/schema";
import { PAGES } from "../lib/seo";

/** What a visitor should send with a quote request, per offer (first lines of the pre-filled e-mail). */
const checklist: Record<Locale, Record<SolutionKey, string[]>> = {
  sq: {
    solarHomes: ["Adresa / qyteti:", "Faturat e energjisë të 12 muajve të fundit (bashkëngjitur)", "Foto të çatisë (bashkëngjitur)", "Me bateri apo pa bateri:", "Telefoni:"],
    solarBusiness: ["Emri i biznesit dhe vendndodhja:", "Faturat e 12 muajve të fundit dhe fuqia e kontraktuar", "Çati apo tokë, sipërfaqja e përafërt:", "Ngarkesat kryesore (motorë, ftohje, pompa):", "Telefoni:"],
    hotelWastewater: ["Emri i hotelit dhe vendndodhja:", "Numri i shtretërve (në pikun e sezonit):", "Kuzhinë / pishinë / lavanderi:", "Si shkarkohet uji sot:", "Telefoni:"]
  },
  en: {
    solarHomes: ["Address / town:", "Last 12 months of electricity bills (attached)", "Photos of the roof (attached)", "With or without batteries:", "Phone:"],
    solarBusiness: ["Business name and location:", "Last 12 months of bills and contracted power", "Roof or ground, approximate area:", "Main loads (motors, cooling, pumps):", "Phone:"],
    hotelWastewater: ["Hotel name and location:", "Number of beds (peak season):", "Kitchen / pool / laundry:", "How wastewater is discharged today:", "Phone:"]
  }
};

/** The blog guide that answers the informational questions for each offer (same slug in every blog language). */
const guideSlug: Record<SolutionKey, string> = {
  solarHomes: "solar-panels-home-cost-albania",
  solarBusiness: "solar-panels-business-albania",
  hotelWastewater: "hotel-wastewater-treatment-albania"
};

const guideLabel: Record<Locale, Record<SolutionKey, string>> = {
  sq: {
    solarHomes: "Udhëzues: sa kushton sistemi fotovoltaik për shtëpi dhe si llogaritet →",
    solarBusiness: "Udhëzues: panele diellore për biznes dhe vetëprodhimi →",
    hotelWastewater: "Udhëzues: trajtimi i ujërave të ndotura për hotele dhe çfarë kërkon ligji →"
  },
  en: {
    solarHomes: "Guide: what a home solar system costs and how it is sized →",
    solarBusiness: "Guide: solar panels for business and self-production →",
    hotelWastewater: "Guide: hotel wastewater treatment and what the law requires →"
  }
};

export async function SolutionView({ locale, page }: { locale: Locale; page: SolutionKey }) {
  const t = getDictionary(locale);
  const c = t.solutions[page];
  const sector = page === "hotelWastewater" ? "water" : "energy";
  const Icon = sector === "water" ? WaterIcon : EnergyIcon;
  const others = SOLUTION_KEYS.filter((key) => key !== page);
  const blogBase = await getBlogBase(locale);

  return (
    <main className="detail-page solution-page">
      <JsonLd data={pageGraph(page, locale)} />

      <header className="detail-intro">
        <div className="detail-icon">
          <Icon tile="light" size={72} />
        </div>
        <p className="detail-eyebrow">
          <Link href={localePath(locale, PAGES[sector].path)}>{t.meta[sector].crumb}</Link> · {c.eyebrow}
        </p>
        <h1>{c.title}</h1>
        <div className="detail-lede">
          <p className="solution-answer">{c.answer}</p>
        </div>
        <ul className="solution-highlights">
          {c.highlights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="quote-cta__actions quote-cta__actions--center">
          <a className="platform-link platform-link--primary" href={`#quote-${page}`}>
            {t.sales.quoteHeading} →
          </a>
        </div>
      </header>

      <div className="detail-body wrap">
        {c.sections.map((section) => (
          <DetailSection key={section.title} title={section.title}>
            {section.body}
          </DetailSection>
        ))}
        <section className="detail-section">
          <h2>{c.stepsHeading}</h2>
          <ol className="solution-steps">
            {c.steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}.</strong> {step.body}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div id={`quote-${page}`}>
        <QuoteCta locale={locale} subject={c.quoteSubject} checklist={checklist[locale][page]} id={`${page}-quote-heading`} />
      </div>

      <FaqSection locale={locale} items={c.faq} id={`${page}-faq-heading`} />

      <p className="tech-cta wrap">
        <a href={`${blogBase}/blog/${guideSlug[page]}`}>{guideLabel[locale][page]}</a>
      </p>

      <section className="sources wrap" aria-labelledby={`${page}-sources-heading`}>
        <h2 id={`${page}-sources-heading`}>{t.sales.sourcesHeading}</h2>
        <ul>
          {c.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <SolutionLinks locale={locale} only={others} id={`${page}-more-heading`} />

      <BlogCta locale={locale} sector={sector} text={sector} />
      <ReturnMark locale={locale} />

      <Contact email="info@greecon.earth" locale={locale} />
      <SiteFooter locale={locale} page={page} />
    </main>
  );
}
