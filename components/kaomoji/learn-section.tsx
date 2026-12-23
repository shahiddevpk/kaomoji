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

  const isSep = (l: string) => /^\|?[\s:|-]+\|?$/.test(l) && l.includes("-");
  const isRow = (l: string) => l.startsWith("|");
  // Split a cell row on unescaped pipes; \| stays inside the cell.
  const splitRow = (line: string) => {
    const s = line.trim().replace(/^\|/, "");
    const cells: string[] = [];
    let cur = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i]!;
      if (ch === "\\" && s[i + 1] === "|") {
        cur += "|";
        i++;
      } else if (ch === "|") {
        cells.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim() || !s.endsWith("|")) cells.push(cur.trim());
    return cells;
  };
  const isTable = (para: string) => {
    const lines = para.split("\n").map((l) => l.trim()).filter(Boolean);
    return (
      lines.length >= 2 &&
      lines.every((l) => l.startsWith("|")) &&
      isSep(lines[1]!)
    );
  };
  const isList = (para: string) => {
    const lines = para.split("\n").map((l) => l.trim()).filter(Boolean);
    return lines.length > 0 && lines.every((l) => l.startsWith("- "));
  };

  /**
   * Split blocks on blank lines, and also split a "## " heading or a pipe
   * table away from neighbouring lines when no blank line separates them.
   */
  const toBlocks = (text?: string): string[] => {
    if (!text) return [];
    const out: string[] = [];
    for (const para of text.split(/\n\n+/)) {
      let cur: string[] = [];
      const flush = () => {
        const s = cur.join("\n").trim();
        if (s) out.push(s);
        cur = [];
      };
      for (const raw of para.split("\n")) {
        const l = raw.trim();
        if (!l) continue;
        if (l.startsWith("## ")) {
          flush();
          out.push(l);
          continue;
        }
        const curIsTable = cur.length > 0 && isRow(cur[0]!.trim());
        if (isRow(l) !== curIsTable && cur.length > 0) flush();
        cur.push(l);
      }
      flush();
    }
    return out;
  };

  const definitionParagraphs = toBlocks(definition);
  const learnMoreParagraphs = toBlocks(learnMore);

  // A learnMore block that starts with "## " renders as an H3 subheading.
  // A Markdown pipe table renders as a semantic <table>; "- " lines render as a list.
  const renderBlock = (para: string, className: string, key: string) =>
    isTable(para) ? (
      (() => {
        const lines = para.split("\n").map((l) => l.trim()).filter(Boolean);
        const head = splitRow(lines[0]!);
        const rows = lines.slice(2).map(splitRow);
        return (
          <div
            key={key}
            className="mt-4 overflow-x-auto rounded-2xl border border-border"
            tabIndex={0}
            role="region"
            aria-label={`${heading} table`}
          >
            <table className="guide-table w-full text-left text-sm">
              <thead>
                <tr>
                  {head.map((cell, i) => (
                    <th key={i} scope="col">
                      <ProseLinks text={cell} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row">
                          <ProseLinks text={cell} />
                        </th>
                      ) : (
                        <td key={i}>
                          <ProseLinks text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })()
    ) : isList(para) ? (
      <ul key={key} className="mt-3 list-disc space-y-2 pl-5 type-meta leading-7">
        {para
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l, i) => (
            <li key={i}>
              <ProseLinks text={l.slice(2).trim()} />
            </li>
          ))}
      </ul>
    ) : para.startsWith("## ") ? (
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
      {definitionParagraphs.map((para, i) =>
        renderBlock(para, "mt-3 type-body text-muted whitespace-pre-line", `def-${i}`),
      )}
      {learnMoreParagraphs.map((para, i) =>
        renderBlock(para, "mt-3 type-meta leading-7 whitespace-pre-line", `more-${i}`),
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
