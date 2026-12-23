import Link from "@/components/link";
import {
  countByCategory,
  countByTags,
  countPopular,
  getFaceGroupsForPage,
  getForPage,
  getRelatedKaomojiFromScopes,
  ITEM_LIST_LIMIT,
  PAGE_GRID_LIMIT,
} from "@/data/index";
import { Breadcrumbs } from "@/components/kaomoji/breadcrumbs";
import { SubcategoryNav } from "@/components/kaomoji/subcategory-nav";
import { CategoryFacesToolbar } from "@/components/kaomoji/category-faces-toolbar";
import { KaomojiGrid } from "@/components/kaomoji/kaomoji-grid";
import { LazyRecentlyCopied } from "@/components/kaomoji/lazy-client";
import { LearnSection } from "@/components/kaomoji/learn-section";
import { FaqSection } from "@/components/kaomoji/faq-section";
import { MeaningCards } from "@/components/kaomoji/meaning-cards";
import { PAGE_MEANINGS } from "@/data/page-meanings";
import { JsonLd } from "@/components/layout/json-ld";
import {
  categoryPageHref,
  crawlablePageCountForMeta,
} from "@/lib/category-pagination";
import { PostCardList } from "@/components/blog/post-card-list";
import { GuideCardList } from "@/components/guides/guide-card-list";
import { postsForPage } from "@/lib/blog";
import { guidesForPage } from "@/lib/guides";
import { relatedPages, subcategoryNavItems, type SitePage } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, howToJsonLd, itemListJsonLd } from "@/lib/seo";
import { monthYearLabel, pageLastModified } from "@/lib/content-dates";
import { ProseLinks } from "@/components/kaomoji/prose-links";
import { HubExtras } from "@/components/kaomoji/hub-extras";

function isAngryFamilyPage(page: SitePage): boolean {
  if (page.path === "/angry-kaomoji" || page.parentPath === "/angry-kaomoji") {
    return true;
  }
  const angryTags = new Set([
    "angry",
    "tableflip",
    "table flip",
    "fight",
    "punch",
    "hit",
    "pout",
    "hmph",
    "annoyed",
    "rage",
    "glare",
  ]);
  return (page.tags ?? []).some((t) => angryTags.has(t.toLowerCase()));
}

function relatedFaceScopes(
  page: SitePage,
  related: SitePage[],
): { category?: string; tags?: string[] }[] {
  const angry = isAngryFamilyPage(page);
  return related
    .filter((item) => !(angry && item.category === "happy"))
    .map((item) => ({
      category: item.category,
      tags: item.tags,
    }));
}

function buildPageWindow(
  current: number,
  total: number,
  radius: number,
): Array<number | "ellipsis"> {
  if (total <= 0) return [];
  if (total === 1) return [1];
  const marks = new Set<number>();
  marks.add(1);
  marks.add(total);
  for (let n = current - radius; n <= current + radius; n += 1) {
    if (n >= 1 && n <= total) marks.add(n);
  }
  const sorted = [...marks].sort((a, b) => a - b);
  const items: Array<number | "ellipsis"> = [];
  for (let i = 0; i < sorted.length; i += 1) {
    const n = sorted[i]!;
    if (i > 0 && n - sorted[i - 1]! > 1) items.push("ellipsis");
    items.push(n);
  }
  return items;
}

function PaginationNav({
  basePath,
  prevHref,
  nextHref,
  safePage,
  crawlablePages,
}: {
  basePath: string;
  prevHref: string | null;
  nextHref: string | null;
  safePage: number;
  crawlablePages: number;
}) {
  const focus =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";
  const touch =
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full type-button";
  const dominantClass = `${touch} border border-primary bg-primary px-5 font-semibold text-accent-foreground transition-colors hover:border-primary-hover hover:bg-primary-hover ${focus}`;
  const disabledClass = `${touch} cursor-not-allowed border border-border bg-secondary px-5 font-medium text-foreground`;
  const pageQuietClass = `${touch} border border-border bg-card px-3 text-muted transition-colors hover:border-primary hover:bg-hover hover:text-foreground ${focus}`;
  const pageCurrentClass = `${touch} border border-primary bg-primary px-3 font-semibold text-accent-foreground`;
  const listClass =
    "m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0";

  const pagesMobile = buildPageWindow(safePage, crawlablePages, 1);
  const pagesDesktop = buildPageWindow(safePage, crawlablePages, 2);

  const renderPageList = (
    items: Array<number | "ellipsis">,
    visibilityClass: string,
  ) => (
    <ul className={`${listClass} ${visibilityClass}`}>
      {items.map((item, index) =>
        item === "ellipsis" ? (
          <li key={`gap-${visibilityClass}-${index}`} aria-hidden="true">
            <span className={`${touch} px-1 text-muted`}>...</span>
          </li>
        ) : (
          <li key={`${visibilityClass}-${item}`}>
            {item === safePage ? (
              <span className={pageCurrentClass} aria-current="page">
                {item}
              </span>
            ) : (
              <Link
                href={categoryPageHref(basePath, item)}
                className={pageQuietClass}
                aria-label={`Page ${item}`}
              >
                {item}
              </Link>
            )}
          </li>
        ),
      )}
    </ul>
  );

  return (
    <nav
      aria-label="Pagination"
      className="mt-6 flex flex-wrap items-center justify-center gap-2"
    >
      {prevHref ? (
        <Link href={prevHref} className={dominantClass}>
          Previous
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled="true">
          Previous
        </span>
      )}
      {renderPageList(pagesMobile, "flex sm:hidden")}
      {renderPageList(pagesDesktop, "hidden sm:flex")}
      {nextHref ? (
        <Link href={nextHref} className={dominantClass}>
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

function facesSectionHeading(page: SitePage): string {
  switch (page.path) {
    case "/":
      return "Popular kaomoji to copy";
    case "/kaomoji-copy-paste":
      return "Kaomoji copy and paste list";
    case "/japanese-emoticons":
      return "Japanese emoticons to copy";
    case "/text-faces":
      return "Text faces to copy";
    case "/kaomoji-generator":
      return "Build your face";
    default:
      return `${page.heading} to copy`;
  }
}

/** Heading + lead for the meanings cards; borders and art are not "faces". */
function meaningsCopy(page: SitePage): { heading: string; lead: string } {
  switch (page.path) {
    case "/border-kaomoji":
      return {
        heading: "Popular kaomoji borders and what they mean",
        lead: "Every divider is built from characters that each play a part. Here is how the most-used borders are put together.",
      };
    case "/art-kaomoji":
      return {
        heading: "Popular kaomoji art and how it is built",
        lead: "Each drawing is stacked row by row. Here is what every line of the most-copied pieces is doing.",
      };
    default: {
      const label = meaningLabel(page.label);
      return {
        heading: `Popular ${label} kaomoji and what they mean`,
        lead: meaningsLead(page.path, label),
      };
    }
  }
}

/** Lead line for the meanings cards, varied by mood so category pages do not share one sentence. */
const MEANINGS_LEADS: Record<string, string> = {
  "/happy-kaomoji": "Happy faces lean on wide eyes, open mouths, and raised arms.",
  "/sad-kaomoji": "Sad faces use lowered eyes, small mouths, and quiet posture.",
  "/crying-kaomoji": "Crying faces add tears, usually drawn with ; or T shapes.",
  "/angry-kaomoji": "Angry faces use sharp brows, clenched mouths, and anger marks.",
  "/shy-kaomoji": "Shy faces hide behind blush marks, small mouths, and turned eyes.",
  "/love-kaomoji": "Love faces pair soft eyes with hearts, blushes, and open arms.",
  "/kiss-kaomoji": "Kiss faces use puckered mouths like 3, z, or chu, often with a heart.",
  "/hug-kaomoji": "Hug faces reach out with arms like っ and づ around the cheeks.",
  "/smug-kaomoji": "Smug faces use sideways glances, tilted mouths, and a raised brow.",
  "/sleepy-kaomoji": "Sleepy faces use closed or flat eyes, often followed by zzZ.",
  "/confused-kaomoji": "Confused faces tilt their eyes or add a question mark beside the head.",
  "/shocked-kaomoji": "Shocked faces open the eyes and mouth wide, sometimes with sweat drops.",
  "/scared-kaomoji": "Scared faces use trembling lines, wide eyes, and sweat drops.",
  "/sick-kaomoji": "Sick faces use pale eyes, wavy mouths, and marks like thermometers.",
  "/nervous-kaomoji": "Nervous faces mix sweat drops, wavy mouths, and uneasy eyes.",
  "/sweat-kaomoji": "Sweat drop faces add a bead of sweat to show relief or awkwardness.",
  "/pout-kaomoji": "Pouting faces puff the cheeks or push the lips forward with a small frown.",
  "/fight-kaomoji": "Fight faces throw punches with arms like ノ and 彡 motion lines.",
  "/cool-kaomoji": "Cool faces wear shades like ヽ(⌐■_■)ノ or lean back with a calm grin.",
  "/devil-kaomoji": "Devil and goth faces add horns, dark eyes, and a sly grin.",
  "/sorry-kaomoji": "Sorry faces bow the head or press hands together in apology.",
  "/thank-you-kaomoji": "Thank-you faces bow or hold out hands, often with a small heart.",
  "/excited-kaomoji": "Excited faces raise both arms and open the mouth wide.",
  "/giggling-kaomoji": "Giggling faces cover the mouth with a hand or add small laugh marks.",
  "/smile-kaomoji": "Smiling faces use curved eyes and gentle mouths like ‿ and ▽.",
  "/wink-kaomoji": "Winking faces close one eye, often with a small smile.",
  "/thinking-kaomoji": "Thinking faces look up or sideways, sometimes with a hand on the chin.",
  "/waving-kaomoji": "Waving faces lift one arm, drawn with ノ or ﾉ, beside a smile.",
  "/running-kaomoji": "Running faces lean forward with motion lines behind them.",
  "/dance-kaomoji": "Dancing faces swing their arms and add music notes like ♪.",
  "/bowing-kaomoji": "Bowing faces lower the head, often with arms stretched forward.",
  "/thumbs-up-kaomoji": "Thumbs-up faces raise a hand like b or d beside a confident smile.",
  "/sparkle-kaomoji": "Sparkle faces surround a smile with stars and glitter marks.",
  "/star-kaomoji": "Star faces use ☆ or ★ as eyes, cheeks, or decorations.",
  "/flower-kaomoji": "Flower faces hold blossoms like ✿ or wear petals beside the cheeks.",
  "/food-kaomoji": "Food faces hold snacks, drinks, or treats next to a happy mouth.",
  "/birthday-kaomoji": "Birthday faces carry cakes, candles, and party marks.",
  "/halloween-kaomoji": "Halloween faces dress up as ghosts, pumpkins, and witches.",
  "/thanksgiving-kaomoji": "Thanksgiving faces bring turkeys, pies, and fall leaves.",
  "/new-year-kaomoji": "New Year faces add fireworks, bells, and countdown greetings.",
  "/winter-kaomoji": "Winter faces bundle up with snowflakes, scarves, and snowmen.",
  "/aesthetic-kaomoji": "Aesthetic faces wrap soft smiles in ribbons, sparkles, and frames.",
  "/animal-kaomoji": "Animal faces borrow ears, snouts, and paws from many creatures.",
  "/dog-kaomoji": "Dog faces use floppy ears, round noses, and wagging tails.",
  "/bunny-kaomoji": "Bunny faces use long ears like ʕ or ∪ and small round mouths.",
  "/bear-kaomoji": "Bear faces use round ears like ʕ and a small snout like ᴥ.",
  "/fish-kaomoji": "Fish faces use shapes like ><> and bubbles around them.",
  "/japanese-emoticons": "Japanese emoticons read upright and pack a lot of feeling into a few characters.",
  "/text-faces": "Text faces mix Western emoticons and Japanese kaomoji in one set.",
  "/uwu-kaomoji": "UwU faces use closed happy eyes and the UwU mouth itself.",
  "/roblox-kaomoji": "Roblox faces stick to short, simple characters that fit game chat.",
  "/lenny-face": "Lenny faces share the same ( ͡° ͜ʖ ͡°) core with small twists.",
  "/shrug-kaomoji": "Shrug faces raise both arms beside a flat, unbothered face.",
};

function meaningsLead(path: string, label: string): string {
  const first =
    MEANINGS_LEADS[path] ??
    `Each ${label} face gets its mood from a few small characters.`;
  return `${first} Here is how the most popular ones are built.`;
}

/** Lowercase mood labels mid-sentence, but keep holiday and proper names capitalized. */
function meaningLabel(label: string): string {
  return /^(Halloween|Christmas|Thanksgiving|Valentine|New Year|Roblox)/.test(label)
    ? label
    : label.toLowerCase();
}

function learnHeadingFor(pagePath: string, label: string): string {
  switch (pagePath) {
    case "/japanese-emoticons":
      return "What are Japanese emoticons?";
    case "/text-faces":
      return "What are text faces?";
    case "/kaomoji-copy-paste":
      return "What is kaomoji copy and paste?";
    case "/angry-kaomoji":
      return "About angry kaomoji";
    case "/cute-kaomoji":
      return "About cute kaomoji";
    case "/kaomoji-generator":
      return "About the kaomoji generator";
    case "/border-kaomoji":
      return "About kaomoji borders and dividers";
    case "/roblox-kaomoji":
      return "About Roblox kaomoji";
    case "/art-kaomoji":
      return "About kaomoji art";
    case "/kaomoji-app":
      return "About the kaomoji app";
    default:
      return `About ${label.toLowerCase()} faces`;
  }
}

export function CategoryView({
  page,
  pageNumber = 1,
}: {
  page: SitePage;
  pageNumber?: number;
}) {
  const safePage = Math.max(1, Math.floor(pageNumber));
  const faces = getForPage({ ...page, page: safePage });
  const related = relatedPages(page);
  const guides = guidesForPage(page.path);
  const blogPosts = postsForPage(page.path);
  const relatedFaces = getRelatedKaomojiFromScopes(
    relatedFaceScopes(page, related),
  );
  const total =
    page.tags && page.tags.length > 0
      ? countByTags(page.tags, {
          includeNewlines: page.includeNewlineFaces,
        })
      : page.category != null
        ? countByCategory(page.category)
        : page.path === "/kaomoji-copy-paste"
          ? countPopular()
          : faces.length;
  // Must match getStaticPaths (capped at MAX_PAGINATION_PAGES). Using the
  // uncapped catalog count here linked to /page/16+ URLs that 404 on live.
  const browsePages = crawlablePageCountForMeta({
    path: page.path,
    categoryId: page.category,
    tags: page.tags,
    includeNewlines: page.includeNewlineFaces,
  });
  const rangeStart =
    faces.length === 0 ? 0 : (safePage - 1) * PAGE_GRID_LIMIT + 1;
  const rangeEnd =
    faces.length === 0 ? 0 : Math.min(safePage * PAGE_GRID_LIMIT, total);
  const showPaging =
    ((page.tags && page.tags.length > 0) || page.category != null) &&
    browsePages > 1;
  const prevHref =
    safePage > 1 ? categoryPageHref(page.path, safePage - 1) : null;
  const nextHref =
    safePage < browsePages
      ? categoryPageHref(page.path, safePage + 1)
      : null;

  const toolbarItems = faces.map((item) => ({
    id: item.id,
    face: item.face,
    name: item.name,
  }));

  const showEducation = safePage === 1;
  const faceGroups =
    safePage === 1 && page.faceGroups
      ? getFaceGroupsForPage(page, page.faceGroups)
      : [];
  const faqSchema =
    showEducation && page.faqs && page.faqs.length > 0
      ? faqJsonLd(page.faqs)
      : null;

  const howToSchema =
    showEducation && page.howTo && page.howTo.length > 0
      ? howToJsonLd(page)
      : null;

  const itemListSchema =
    safePage === 1
      ? itemListJsonLd(page, faces.slice(0, ITEM_LIST_LIMIT))
      : null;

  const paginationProps = showPaging
    ? {
        basePath: page.path,
        prevHref,
        nextHref,
        safePage,
        crawlablePages: browsePages,
      }
    : null;

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8">
      <JsonLd data={breadcrumbJsonLd(page, { pageNumber: safePage })} />
      {itemListSchema ? <JsonLd data={itemListSchema} /> : null}
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      {howToSchema ? <JsonLd data={howToSchema} /> : null}
      <Breadcrumbs page={page} pageNumber={safePage} />
      <h1 className="mt-4 type-h1 lcp-hero tracking-tight">
        {page.heading}
        {safePage > 1 ? (
          <span className="text-muted"> - page {safePage}</span>
        ) : null}
      </h1>
      {safePage === 1 && total > 0 ? (
        <p className="mt-2 type-meta text-muted">
          {total.toLocaleString("en-US")} faces in this collection - Updated{
            " "
          }
          <time dateTime={pageLastModified(page)}>
            {monthYearLabel(pageLastModified(page))}
          </time>
        </p>
      ) : null}
      <p className="mt-3 max-w-2xl whitespace-pre-line type-body text-muted lcp-hero">{page.intro}</p>
      <SubcategoryNav items={subcategoryNavItems(page)} />

      <LazyRecentlyCopied />

      {faceGroups.length > 0 ? (
        <section className="mt-8" aria-labelledby="by-type-heading">
          <h2 id="by-type-heading" className="type-h2">
            {page.heading} by type
          </h2>
          <nav aria-label="Jump to type" className="mt-3">
            <ul className="chip-row">
              {faceGroups.map((group) => (
                <li key={group.id}>
                  <a href={`#type-${group.id}`} className="mood-chip mood-chip--idle">
                    {group.heading}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faces" className="mood-chip mood-chip--idle">
                  All {page.label} faces
                </a>
              </li>
            </ul>
          </nav>
          {faceGroups.map((group) => (
            <section
              key={group.id}
              id={`type-${group.id}`}
              className="mt-6 scroll-mt-28"
              aria-labelledby={`type-${group.id}-heading`}
            >
              <h3 id={`type-${group.id}-heading`} className="type-h3">
                {group.heading}
              </h3>
              <div className="mt-3 type-group-grid">
                <KaomojiGrid
                  items={group.items.map((item) => ({
                    ...item,
                    id: `${group.id}-${item.id}`,
                  }))}
                />
              </div>
            </section>
          ))}
        </section>
      ) : null}

      <section className="mt-8" id="faces" aria-labelledby="faces-heading">
        <h2 id="faces-heading" className="type-h2">
          {facesSectionHeading(page)}
        </h2>
        <CategoryFacesToolbar
          items={toolbarItems}
          label={page.label}
          total={total}
          safePage={safePage}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          pagination={
            paginationProps ? <PaginationNav {...paginationProps} /> : null
          }
        />
      </section>

      {showEducation && PAGE_MEANINGS[page.path] ? (
        <section className="mt-10" aria-labelledby="meanings-heading">
          <h2 id="meanings-heading" className="type-h2">
            {meaningsCopy(page).heading}
          </h2>
          <p className="mt-2 max-w-2xl type-meta leading-6">
            {meaningsCopy(page).lead}
          </p>
          <MeaningCards
            items={PAGE_MEANINGS[page.path]!.map((item, i) => ({
              ...item,
              id: `meaning-${page.path.slice(1)}-${i}`,
            }))}
          />
        </section>
      ) : null}

      {showEducation && page.howTo && page.howTo.length > 0 ? (
        <section className="mt-10 max-w-2xl" aria-labelledby="how-these-work">
          <h2 id="how-these-work" className="type-h2">
            How these faces work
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
          heading={learnHeadingFor(page.path, page.label)}
          definition={page.definition}
          learnMore={page.learnMore}
        />
      ) : null}

      {relatedFaces.length > 0 ? (
        <section className="mt-10" aria-labelledby="related-faces-heading">
          <h2 id="related-faces-heading" className="type-h2">
            Related faces
          </h2>
          <p className="mt-2 type-meta">
            A few faces from nearby categories.
          </p>
          <div className="mt-4">
            <KaomojiGrid items={relatedFaces} idPrefix="related" />
          </div>
        </section>
      ) : null}

      {showEducation && !(page.howTo && page.howTo.length > 0) ? (
      <section className="mt-10" aria-labelledby="how-heading">
        <h2 id="how-heading" className="type-h2">
          How to copy
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 type-meta leading-6">
          <li>Tap Copy on a face. It goes to your clipboard.</li>
          <li>The chip flashes Copied, and the face joins Recently copied so you can tap it again.</li>
          <li>Paste it into chat, a caption, or a bio.</li>
        </ol>
      </section>
      ) : null}

      {showEducation ? <HubExtras path={page.path} /> : null}

      {showEducation ? <FaqSection faqs={page.faqs} /> : null}

      {showEducation && guides.length > 0 ? (
        <section className="mt-10" aria-labelledby="guides-heading">
          <h2 id="guides-heading" className="type-h2">
            Learn more
          </h2>
          <GuideCardList items={guides} />
        </section>
      ) : null}

      {showEducation && blogPosts.length > 0 ? (
        <section className="mt-10" aria-labelledby="blog-heading">
          <h2 id="blog-heading" className="type-h2">
            From the blog
          </h2>
          <PostCardList items={blogPosts} />
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="mt-10" aria-labelledby="related-heading">
          <h2 id="related-heading" className="type-h2">
            Related pages
          </h2>
          <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {related.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 type-button transition-colors hover:border-primary hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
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
