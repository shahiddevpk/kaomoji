import type { Metadata } from "next";
import type { Kaomoji } from "@/data/types";
import { getPage, siteConfig, type SitePage } from "@/lib/site";
import { absoluteUrl, canonicalPath } from "@/lib/utils";

/**
 * Per-page primary title - never blanket-append "Copy and Paste".
 * Hub uses a full absolute title; other pages use root `%s | Paste Kaomoji`.
 */
function documentTitleSegment(page: SitePage): string {
  return page.titleSegment;
}

export function pageMetadata(
  page: SitePage,
  options?: { pageNumber?: number },
): Metadata {
  const pageNumber = options?.pageNumber ?? 1;
  const baseSegment = documentTitleSegment(page);
  const segment =
    pageNumber > 1 ? `${baseSegment} - page ${pageNumber}` : baseSegment;
  const fullTitle =
    page.path === "/" ? segment : `${segment} | ${siteConfig.siteName}`;
  const pathForCanonical =
    pageNumber > 1 ? `${page.path}/page/${pageNumber}` : page.path;
  const canonical = canonicalPath(pathForCanonical);

  // Page 2+ is noindex,follow. robots.txt must not block /*/page/, so crawlers can read it.
  // Do not emit rel=prev/next: Google does not use those hints, and they
  // would point crawlers at URLs we intentionally keep out of the index.
  const robots =
    pageNumber > 1
      ? { index: false, follow: true }
      : page.robots
        ? {
            index: page.robots.index ?? true,
            follow: page.robots.follow ?? true,
          }
        : undefined;

  return {
    title: page.path === "/" ? { absolute: segment } : segment,
    description:
      pageNumber > 1
        ? `${page.description} (page ${pageNumber})`
        : page.description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description: page.description,
      url: canonical,
      siteName: siteConfig.siteName,
      type: "website",
      locale: siteConfig.locale,
      // Keep layout default OG; omitting images here would wipe root openGraph.images.
      images: [
        {
          url: absoluteUrl("/og.png"),
          width: 1200,
          height: 630,
          alt: `${siteConfig.siteName}: kaomoji library by mood`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: page.description,
      images: [absoluteUrl("/og.png")],
    },
  };
}

export function breadcrumbJsonLd(
  page: SitePage,
  options?: { pageNumber?: number },
) {
  const pageNumber = options?.pageNumber ?? 1;
  const elements: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }> = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: absoluteUrl("/"),
    },
  ];
  let position = 2;
  if (page.parentPath) {
    const parent = getPage(page.parentPath);
    elements.push({
      "@type": "ListItem",
      position,
      name: parent.heading,
      item: absoluteUrl(parent.path),
    });
    position += 1;
  }
  elements.push({
    "@type": "ListItem",
    position,
    name: page.heading,
    item: absoluteUrl(page.path),
  });
  position += 1;
  if (pageNumber > 1) {
    elements.push({
      "@type": "ListItem",
      position,
      name: `Page ${pageNumber}`,
      item: absoluteUrl(`${page.path}/page/${pageNumber}`),
    });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: elements,
  };
}

/** Stable entity ids shared across pages (Organization on the homepage, Person on /about/). */
export const ORGANIZATION_ID = absoluteUrl("/") + "#organization";
export const AUTHOR_ID = absoluteUrl("/about/") + "#author";

/**
 * Organization for the homepage. Logo is the 180x180 apple-touch icon (logo.svg is a 40x40 icon).
 * email matches the address shown on /contact/.
 */
export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.siteName,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/apple-touch-icon.png"),
      width: 180,
      height: 180,
    },
    email: "hello@pastekaomoji.com",
  };
}

/** Person named on /about/ ("Who runs Paste Kaomoji": Muhammad Shahid). */
export function authorPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: "Muhammad Shahid",
    url: absoluteUrl("/about/"),
    worksFor: { "@id": ORGANIZATION_ID },
  };
}

/** Author reference for BlogPosting and Article, matching the Person on /about/. */
export function authorRef() {
  return {
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: "Muhammad Shahid",
    url: absoluteUrl("/about/"),
  };
}

/** Publisher reference with name and logo kept inline so single-page validators see them. */
export function publisherRef() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.siteName,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/apple-touch-icon.png") },
  };
}

/** WebApplication markup for the /kaomoji-generator/ builder. */
export function generatorAppJsonLd(page: SitePage) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": absoluteUrl(page.path) + "#app",
    name: "Kaomoji Generator",
    url: absoluteUrl(page.path),
    description: page.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** Homepage only: WebSite plus the Organization it is published by, in one @graph. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/") + "#website",
    name: siteConfig.siteName,
    alternateName: ["Paste Kaomoji library", "pastekaomoji.com"],
    url: absoluteUrl("/"),
    description: siteConfig.description,
        inLanguage: siteConfig.locale.replace("_", "-"),
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

/** ItemList for category/utility grids. No Product/Offer.
 * numberOfItems must equal itemListElement length (the faces passed in —
 * typically the page-1 slice capped at ITEM_LIST_LIMIT), not the full catalog total.
 */
export function itemListJsonLd(
  page: SitePage,
  faces: Pick<Kaomoji, "face" | "name">[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: page.heading,
    numberOfItems: faces.length,
    itemListElement: faces.map((face, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: face.face,
      description: face.name,
    })),
  };
}

/**
 * HowTo JSON-LD retired: Google no longer shows HowTo rich results.
 * Kept as a no-op so callers stay simple; visible how-to steps are unchanged.
 */
export function howToJsonLd(_page: SitePage): Record<string, unknown> | null {
  return null;
}

/**
 * Strip [label](/path/) links so FAQ and HowTo text stays plain in JSON-LD.
 * Do not strip * _ ` ~ — they are part of faces like (^_^) and ¯\_(ツ)_/¯.
 */
function plainTextAnswer(answer: string): string {
  return answer
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * FAQPage JSON-LD. Emit only when faqs.length > 0.
 * Answers are forced to plain text (no markdown).
 */
export function faqJsonLd(
  faqs: { question: string; answer: string }[],
): Record<string, unknown> | null {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: plainTextAnswer(item.answer),
      },
    })),
  };
}
