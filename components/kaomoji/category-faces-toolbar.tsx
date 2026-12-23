import type { ReactNode } from "react";
import { KaomojiGrid } from "@/components/kaomoji/kaomoji-grid";

export type ToolbarFace = {
  id: string;
  face: string;
  name: string;
};

/** Natural plural noun for the search hint, so labels like "Text faces" never read "face face". */
function searchNoun(label?: string): string {
  if (!label) return "faces";
  const special: Record<string, string> = {
    "Text faces": "text faces",
    "Lenny face": "Lenny faces",
    Japanese: "Japanese emoticons",
    Animals: "animal faces",
    "Thank you": "thank-you faces",
    Borders: "borders",
    Art: "kaomoji art",
  };
  if (special[label]) return special[label];
  const keepCase = /^(Halloween|Christmas|Thanksgiving|Valentine's Day|New Year|Roblox|UwU)$/.test(label);
  return `${keepCase ? label : label.toLowerCase()} faces`;
}

export function CategoryFacesToolbar({
  items,
  total,
  safePage,
  rangeStart,
  rangeEnd,
  pagination = null,
  label,
}: {
  items: ToolbarFace[];
  total: number;
  safePage: number;
  rangeStart: number;
  rangeEnd: number;
  pagination?: ReactNode;
  /** Page label, used to vary the search hint per collection. */
  label?: string;
}) {
  const showingLabel =
    safePage > 1 && items.length > 0
      ? `Showing ${rangeStart}-${rangeEnd} of ${total}`
      : `Showing ${items.length}${total > items.length ? ` of ${total}` : ""} faces`;

  const hint =
    total > items.length || safePage > 1
      ? label === "Copy and paste"
        ? ". Search in the header to browse the full library"
        : `. Search in the header to find more ${searchNoun(label)}`
      : " in this set";

  return (
    <>
      <p className="mt-2 type-meta m-0">
        {showingLabel}
        {hint}
      </p>
      <div className="mt-4">
        <KaomojiGrid items={items} />
      </div>
      {pagination}
    </>
  );
}
