import type { Kaomoji } from "@/data/types";
import { copyAriaLabel, faceLangAttr } from "@/lib/utils";

export type GridItem = Pick<Kaomoji, "id" | "face" | "name"> &
  Partial<Kaomoji> & { multiline?: boolean; caption?: string; wide?: boolean };

function isTall(item: GridItem): boolean {
  if (item.multiline === true) return true;
  return item.face.includes("\n");
}

/** Static grid — copy handled by document delegation in copy-provider (no per-card hydration). */
export function KaomojiGridCore({
  items,
  empty = "No faces for this page yet.",
  compact = false,
  idPrefix,
}: {
  items: Array<GridItem>;
  empty?: string;
  /** Denser grid for single symbols. */
  compact?: boolean;
  /**
   * Optional scope for pages that render more than one grid, so the same face
   * shown in two grids gets two different DOM ids ("<idPrefix>-face-<id>").
   * copy-provider reads the face id from the part after "face-".
   */
  idPrefix?: string;
}) {
  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border bg-secondary/60 px-4 py-8 text-center type-meta">
        {empty}
      </p>
    );
  }

  return (
    <ul className={compact ? "kaomoji-grid kaomoji-grid--compact" : "kaomoji-grid"}>
      {items.map((item) => {
        const tall = isTall(item);
        const faceId = idPrefix
          ? `${idPrefix}-face-${item.id}`
          : `face-${item.id}`;
        return (
          <li key={item.id} className={item.wide ? "kaomoji-cell--wide" : undefined}>
            <article
              data-n={item.name}
              className={
                tall ? "kaomoji-card kaomoji-card--tall" : "kaomoji-card"
              }
            >
              <p
                id={faceId}
                className={
                  tall ? "kaomoji-face kaomoji-face--tall" : "kaomoji-face"
                }
                lang={faceLangAttr(item.face)}
              >
                {item.face}
              </p>
              {item.caption ? (
                <p className="kaomoji-caption">{item.caption}</p>
              ) : null}
              <button
                type="button"
                className="kaomoji-fav"
                aria-pressed="false"
                aria-label={`Add ${item.name} to favorites`}
                data-fav-id={item.id}
                /* name/face read from parent card (data-n + .kaomoji-face) to keep HTML lean */
              >
                ☆
              </button>
              <button
                type="button"
                className="kaomoji-copy"
                aria-label={copyAriaLabel(item.face, item.name)}
                aria-describedby={faceId}
                /* id derived from aria-describedby; face read from .kaomoji-face sibling (copy-provider fallback) to keep HTML lean */
              >
                Copy
              </button>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
