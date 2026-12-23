/**
 * Per-page content dates: the single source for sitemap <lastmod> and the
 * visible "Updated" label on category pages, so the two always agree.
 */
import { postsForPage } from "@/lib/blog";
import { guidesForPage } from "@/lib/guides";
import type { SitePage } from "@/lib/site";

/** Existing pages that gained links to the phase 2 emoji pages (2026-11-15). */
const REFRESHED_2026_11_15 = new Set([
  "/emoji-copy-paste",
  "/cat-kaomoji",
  "/cute-kaomoji",
  "/smile-kaomoji",
  "/happy-kaomoji",
  "/giggling-kaomoji",
  "/cute-symbols",
  "/lenny-face",
  "/animal-kaomoji",
  "/uwu-kaomoji",
  "/sleepy-kaomoji",
  "/kaomoji-copy-paste",
]);

/** Latest content date: page's own edit date, or a newer guide or post it now features. */
export function pageLastModified(page: SitePage): string {
  const dates = [
    contentModified(page),
    ...(REFRESHED_2026_11_15.has(page.path) ? ["2026-11-15"] : []),
    ...guidesForPage(page.path).map((g) => g.updated),
    ...postsForPage(page.path).map((p) => p.updated),
  ];
  return dates.reduce((latest, d) => (d > latest ? d : latest));
}

function contentModified(page: SitePage): string {
  switch (page.path) {
    case "/lenny-face":
    case "/table-flip-kaomoji":
    case "/kaomoji-copy-paste":
    case "/crying-kaomoji":
    case "/wink-kaomoji":
    case "/sad-kaomoji":
    case "/kiss-kaomoji":
    case "/bear-kaomoji":
    case "/hug-kaomoji":
    case "/happy-kaomoji":
    case "/heart-kaomoji":
    case "/star-kaomoji":
    case "/cat-kaomoji":
    case "/bunny-kaomoji":
    case "/love-kaomoji":
    case "/sparkle-kaomoji":
    case "/angry-kaomoji":
    case "/sleepy-kaomoji":
    case "/symbols-copy-paste":
    case "/cute-symbols":
    case "/privacy":
    case "/kaomoji-generator":
    case "/contact":
      // Keyword & copy optimization pass (2026-12-23).
      return "2026-12-23";
    case "/":
      // Guides section + guide links added to the hub.
      return "2026-10-20";
    case "/halloween-kaomoji":
      // Happy Halloween & trick-or-treat group, 20 new faces, new FAQs.
      return "2026-10-25";
    case "/japanese-emoticons":
    case "/text-faces":
    case "/thumbs-up-kaomoji":
    case "/bowing-kaomoji":
    case "/running-kaomoji":
    case "/waving-kaomoji":
    case "/flower-kaomoji":
    case "/thinking-kaomoji":
    case "/cute-kaomoji":
    case "/fight-kaomoji":
    case "/pout-kaomoji":
      return "2026-10-05";
    case "/shrug-kaomoji":
    case "/uwu-kaomoji":
    case "/food-kaomoji":
    case "/emoticons":
    case "/emoji-combos":
    case "/shy-kaomoji":
      return "2026-10-19";
    case "/christmas-kaomoji":
      // Expanded with greeting templates, chat examples, and platform notes (2026-12-23).
      return "2026-12-23";
    case "/thanksgiving-kaomoji":
    case "/sorry-kaomoji":
    case "/thank-you-kaomoji":
    case "/cool-kaomoji":
    case "/sick-kaomoji":
    case "/scared-kaomoji":
    case "/devil-kaomoji":
      return "2026-10-19";
    case "/new-year-kaomoji":
    case "/winter-kaomoji":
      return "2026-10-21";
    case "/valentine-kaomoji":
      // Expanded with tone table, chat examples, and platform notes (2026-12-23).
      return "2026-12-23";
    case "/disclaimer":
      return "2026-10-21";
    case "/emoji-copy-paste":
    case "/heart-emoji":
    case "/crying-emoji":
    case "/star-emoji":
      return "2026-11-04";
    case "/smiley-face-emoji":
    case "/cat-emoji":
    case "/funny-emoji":
    case "/cute-emoji":
      return "2026-11-15";
    case "/border-kaomoji":
    case "/roblox-kaomoji":
    case "/art-kaomoji":
    case "/kaomoji-app":
      return "2026-10-24";
    case "/terms":
      // Terms wording revised; visible effective date is October 21, 2026.
      return "2026-10-21";
    default:
      return "2026-09-25";
  }
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-09-25" -> "September 2026" (same month/year style the category label used). */
export function monthYearLabel(iso: string): string {
  const [year, month] = iso.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}
