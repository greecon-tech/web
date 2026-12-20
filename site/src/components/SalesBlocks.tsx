import Link from "next/link";
import { localePath, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { SOLUTION_KEYS, type SolutionKey } from "../lib/schema";
import { ORG, PAGES } from "../lib/seo";

/** mailto link with a subject and a short checklist of what to send, so the first e-mail already has what engineers need. */
export function quoteHref(locale: Locale, subject: string, checklist: string[]) {
  const t = getDictionary(locale).sales;
  const body = [t.quoteBodyIntro, "", ...checklist.map((line) => `- ${line}`), ""].join("\n");
  return `mailto:${ORG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Quote request band: e-mail (pre-filled) and phone. */
export function QuoteCta({
  locale,
  subject,
  checklist,
  id
}: {
  locale: Locale;
  subject: string;
  checklist: string[];
  id?: string;
}) {
  const t = getDictionary(locale).sales;
  return (
    <section className="quote-cta" aria-labelledby={id}>
      <div className="wrap">
        <h2 id={id}>{t.quoteHeading}</h2>
        <p>{t.quoteText}</p>
        <div className="quote-cta__actions">
          <a className="platform-link platform-link--primary" href={quoteHref(locale, subject, checklist)}>
            {t.quoteButton}
          </a>
          <a className="platform-link quote-cta__call" href={`tel:${ORG.telephone}`}>
            {t.callButton}: {ORG.telephoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Visible questions and answers. Pair with faqNode() in the page's JSON-LD, using the same items. */
export function FaqSection({ locale, items, id }: { locale: Locale; items: ReadonlyArray<{ q: string; a: string }>; id: string }) {
  const t = getDictionary(locale).sales;
  return (
    <section className="faq wrap" aria-labelledby={id}>
      <h2 id={id}>{t.faqHeading}</h2>
      {items.map((item) => (
        <details key={item.q} className="faq__item">
          <summary>
            <h3>{item.q}</h3>
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </section>
  );
}

/** Cards linking to the sales pages (home page and sector pages). */
export function SolutionLinks({ locale, only, id }: { locale: Locale; only?: SolutionKey[]; id: string }) {
  const t = getDictionary(locale);
  const keys = only ?? SOLUTION_KEYS;
  return (
    <section className="solutions wrap" aria-labelledby={id}>
      <h2 id={id} className="eyebrow-heading underline">
        {t.sales.solutionsHeading}
      </h2>
      {only ? null : <p className="solutions__intro">{t.sales.solutionsIntro}</p>}
      <ul className="solutions__grid">
        {keys.map((key) => (
          <li key={key}>
            <Link href={localePath(locale, PAGES[key].path)} className="solutions__card">
              <h3>{t.solutions[key].cardTitle}</h3>
              <p>{t.solutions[key].cardText}</p>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
