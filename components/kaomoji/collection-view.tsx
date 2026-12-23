import Link from "@/components/link";
import { Breadcrumbs } from "@/components/kaomoji/breadcrumbs";
import { FaqSection } from "@/components/kaomoji/faq-section";
import { KaomojiGridCore } from "@/components/kaomoji/kaomoji-grid-core";
import { LazyRecentlyCopied } from "@/components/kaomoji/lazy-client";
import { LearnSection } from "@/components/kaomoji/learn-section";
import { JsonLd } from "@/components/layout/json-ld";
import {
  collections,
  countCollection,
  type CollectionKey,
  type CollectionSection,
} from "@/data/collections";
import { breadcrumbJsonLd, faqJsonLd, howToJsonLd, itemListJsonLd } from "@/lib/seo";
import { relatedPages, type SitePage } from "@/lib/site";
import { copyAriaLabel } from "@/lib/utils";
import { ProseLinks } from "@/components/kaomoji/prose-links";

/** Dense grid when most items are single symbols (long strings just wrap). */
function isMostlyShort(section: CollectionSection): boolean {
  const short = section.items.filter((item) => [...item.v].length <= 3).length;
  return short / section.items.length >= 0.7;
}

function itemId(key: string, section: string, index: number): string {
  return `${key}-${section}-${index}`;
}

function TableSection({
  collectionKey,
  section,
}: {
  collectionKey: string;
  section: CollectionSection;
}) {
  return (
    <div className="emoticon-table mt-4">
      <table>
        <thead>
          <tr>
            <th scope="col">{section.column ?? "Emoticon"}</th>
            <th scope="col">Meaning</th>
            <th scope="col">
              <span className="sr-only">Copy</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {section.items.map((item, i) => {
            const id = itemId(collectionKey, section.id, i);
            const name = item.m ?? item.v;
            return (
              <tr key={id}>
                <td>
                  <span id={`face-${id}`} className="kaomoji-face emoticon-cell">
                    {item.v}
                  </span>
                </td>
                <td className="type-meta">{item.m}</td>
                <td>
                  <button
                    type="button"
                    className="kaomoji-copy emoticon-copy"
                    aria-label={copyAriaLabel(item.v, name)}
                    data-copy-id={id}
                    data-copy-name={name}
                    data-copy-face={item.v}
                  >
                    Copy
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/**
 * /cute-symbols/ splits its sections across pages to keep page 1 light on mobile.
 * Page 1 shows the first CUTE_SYMBOLS_PAGE1_SECTIONS groups; page 2 shows the rest.
 */
const CUTE_SYMBOLS_PAGE1_SECTIONS = 5;

export function cuteSymbolsPageCount(): number {
  return collections["cute-symbols"].length > CUTE_SYMBOLS_PAGE1_SECTIONS ? 2 : 1;
}

function CollectionPagination({
  basePath,
  current,
  total,
}: {
  basePath: string;
  current: number;
  total: number;
}) {
  const focus =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";
  const touch =
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full type-button";
  const dominantClass = `${touch} border border-primary bg-primary px-5 font-semibold text-accent-foreground transition-colors hover:border-primary-hover hover:bg-primary-hover ${focus}`;
  const disabledClass = `${touch} cursor-not-allowed border border-border bg-secondary px-5 font-medium text-foreground`;
  const pageQuietClass = `${touch} border border-border bg-card px-3 text-muted transition-colors hover:border-primary hover:bg-hover hover:text-foreground ${focus}`;
  const pageCurrentClass = `${touch} border border-primary bg-primary px-3 font-semibold text-accent-foreground`;
  const href = (n: number) => (n <= 1 ? `${basePath}/` : `${basePath}/page/${n}/`);
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return (
    <nav
      aria-label="Pagination"
      className="mt-6 flex flex-wrap items-center justify-center gap-2"
    >
      {current > 1 ? (
        <Link href={href(current - 1)} className={dominantClass}>
          Previous
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled="true">
          Previous
        </span>
      )}
      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0">
        {pages.map((n) => (
          <li key={n}>
            {n === current ? (
              <span className={pageCurrentClass} aria-current="page">
                {n}
              </span>
            ) : (
              <Link href={href(n)} className={pageQuietClass} aria-label={`Page ${n}`}>
                {n}
              </Link>
            )}
          </li>
        ))}
      </ul>
      {current < total ? (
        <Link href={href(current + 1)} className={dominantClass}>
          Next
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled="true">
          Next
        </span>
      )}
    </nav>
  );
}

/** Copy-paste page for a curated non-kaomoji collection (emoticons, symbols, combos). */
export function CollectionView({
  page,
  collectionKey,
  pageNumber = 1,
}: {
  page: SitePage;
  collectionKey: CollectionKey;
  pageNumber?: number;
}) {
  const allSections = collections[collectionKey];
  const paged = collectionKey === "cute-symbols" && cuteSymbolsPageCount() > 1;
  const totalPages = paged ? cuteSymbolsPageCount() : 1;
  const safePage = Math.min(Math.max(1, Math.floor(pageNumber)), totalPages);
  const sections = !paged
    ? allSections
    : safePage === 1
      ? allSections.slice(0, CUTE_SYMBOLS_PAGE1_SECTIONS)
      : allSections.slice(CUTE_SYMBOLS_PAGE1_SECTIONS);
  const showEducation = safePage === 1;
  const total = countCollection(collectionKey);
  const shownItems = sections.reduce((n, s) => n + s.items.length, 0);
  const shownBefore = allSections
    .slice(0, allSections.indexOf(sections[0]!))
    .reduce((n, s) => n + s.items.length, 0);
  const related = relatedPages(page);
  const listItems = sections
    .flatMap((s, si) =>
      s.items.map((item, i) => ({
        id: itemId(collectionKey, s.id, i),
        face: item.v,
        name: item.m ?? `${s.heading} ${si + 1}.${i + 1}`,
      })),
    )
    .slice(0, 96);
  const faqSchema = page.faqs?.length ? faqJsonLd(page.faqs) : null;
  const howToSchema = page.howTo?.length ? howToJsonLd(page) : null;

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8">
      <JsonLd data={breadcrumbJsonLd(page, { pageNumber: safePage })} />
      {showEducation ? <JsonLd data={itemListJsonLd(page, listItems)} /> : null}
      {showEducation && faqSchema ? <JsonLd data={faqSchema} /> : null}
      {showEducation && howToSchema ? <JsonLd data={howToSchema} /> : null}
      <Breadcrumbs page={page} />
      <h1 className="mt-4 type-h1 lcp-hero tracking-tight">
        {page.heading}
        {safePage > 1 ? <span className="text-muted"> - page {safePage}</span> : null}
      </h1>
      {showEducation ? (
        <p className="mt-3 max-w-2xl type-body text-muted lcp-hero">{page.intro}</p>
      ) : (
        <p className="mt-3 max-w-2xl type-body text-muted lcp-hero">
          More cute symbols to copy and paste: brackets, dividers, arrows, tiny faces, and
          other handy marks. Tap any symbol to copy it.
        </p>
      )}

      <nav aria-label="Jump to section" className="mt-5">
        <ul className="chip-row">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="mood-chip mood-chip--idle">
                {s.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <LazyRecentlyCopied />

      <p className="mt-6 type-meta">
        {paged
          ? `Showing ${shownBefore + 1}-${shownBefore + shownItems} of ${total} items (page ${safePage} of ${totalPages}). Tap Copy on any one.`
          : `${total} items in ${sections.length} groups. Tap Copy on any one.`}
      </p>

      {sections.map((s) => (
        <section
          key={s.id}
          id={s.id}
          className="mt-8 scroll-mt-28"
          aria-labelledby={`${s.id}-heading`}
        >
          <h2 id={`${s.id}-heading`} className="type-h2">
            {s.heading}
          </h2>
          <p className="mt-2 max-w-2xl type-meta leading-6">{s.intro}</p>
          {s.layout === "table" ? (
            <TableSection collectionKey={collectionKey} section={s} />
          ) : (
            <div className="mt-4">
              <KaomojiGridCore
                compact={isMostlyShort(s)}
                items={s.items.map((item, i) => ({
                  id: itemId(collectionKey, s.id, i),
                  face: item.v,
                  name: item.m ?? `${s.heading} ${i + 1}`,
                  caption: item.m,
                  wide: [...item.v].length > 3,
                }))}
              />
            </div>
          )}
        </section>
      ))}

      {paged ? (
        <CollectionPagination basePath={page.path} current={safePage} total={totalPages} />
      ) : null}

      {showEducation && page.howTo && page.howTo.length > 0 ? (
        <section className="mt-10 max-w-2xl" aria-labelledby="how-these-work">
          <h2 id="how-these-work" className="type-h2">
            How to use them
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 type-meta leading-6">
            {page.howTo.map((step) => (
              <li key={step}>
                <ProseLinks text={step} />
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {showEducation ? (
        <LearnSection
          heading={`About ${page.label.toLowerCase()}`}
          definition={page.definition}
          learnMore={page.learnMore}
        />
      ) : null}

      {showEducation ? <FaqSection faqs={page.faqs} /> : null}

      {related.length > 0 ? (
        <section className="mt-10" aria-labelledby="related-heading">
          <h2 id="related-heading" className="type-h2">
            Related pages
          </h2>
          <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {related.map((item) => (
              <li key={item.path}>
                <Link href={`${item.path}/`} className="related-pill">
                  {item.heading}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
