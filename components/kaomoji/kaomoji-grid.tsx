import { KaomojiGridCore, type GridItem } from "@/components/kaomoji/kaomoji-grid-core";

export type { GridItem };

export function KaomojiGrid({
  items,
  empty,
  idPrefix,
}: {
  items: Array<GridItem>;
  empty?: string;
  idPrefix?: string;
}) {
  return <KaomojiGridCore items={items} empty={empty} idPrefix={idPrefix} />;
}
