import { ProseLinks } from "@/components/kaomoji/prose-links";
import type { SitePage } from "@/lib/site";

type LearnSectionProps = {
  /** Section H2, e.g. "What is kaomoji?" or a mood-specific title. */
  heading: string;
  definition?: string;
  learnMore?: string;
};

/** Renders optional definition + learnMore under a clear H2. Server-friendly. */
export function LearnSection({
  heading,
  definition,
  learnMore,
}: LearnSectionProps) {
  if (!definition && !learnMore) return null;

  const definitionParagraphs = definition
    ? definition.split(/\n\n+/).map((p) => p.trim()).filter(Boolean)
    : [];
  const learnMoreParagraphs = learnMore
    ? learnMore.split(/\n\n+/).map((p) => p.trim()).filter(Boolean)
    : [];

  // A learnMore block that starts with "## " renders as an H3 subheading.
  const renderBlock = (para: string, className: string, key: string) =>
    para.startsWith("## ") ? (
      <h3 key={key} className="mt-6 type-h3 text-foreground">
        <ProseLinks text={para.slice(3).trim()} />
      </h3>
    ) : (
      <p key={key} className={className}>
        <ProseLinks text={para} />
      </p>
    );

  return (
    <section className="mt-10 max-w-2xl" aria-labelledby="learn-heading">
      <h2 id="learn-heading" className="type-h2">
        {heading}
      </h2>
      {definitionParagraphs.map((para) =>
        renderBlock(para, "mt-3 type-body text-muted whitespace-pre-line", para.slice(0, 48)),
      )}
      {learnMoreParagraphs.map((para) =>
        renderBlock(para, "mt-3 type-meta leading-7 whitespace-pre-line", para.slice(0, 48)),
      )}
    </section>
  );
}

/** Convenience: pull definition/learnMore from a SitePage when present. */
export function LearnSectionFromPage({
  page,
  heading,
}: {
  page: SitePage;
  heading: string;
}) {
  return (
    <LearnSection
      heading={heading}
      definition={page.definition}
      learnMore={page.learnMore}
    />
  );
}
