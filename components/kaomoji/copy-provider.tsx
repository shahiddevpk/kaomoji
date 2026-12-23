"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";

export type CopiedFace = {
  id: string;
  face: string;
  name: string;
};

export type CopyFlash = {
  id: string;
  state: "copied" | "error";
  label: string;
};

type CopyState = {
  recent: CopiedFace[];
  flash: CopyFlash | null;
  copy: (item: CopiedFace) => void;
};

const STORAGE_KEY = "pastekaomoji-recent";
const MAX_RECENT = 8;
const EMPTY: CopiedFace[] = [];
const FLASH_MS = 2000;

let recentCache: CopiedFace[] = EMPTY;
let flashCache: CopyFlash | null = null;
let loaded = false;
let flashTimer: number | null = null;
let clickBound = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readStored(): CopiedFace[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as CopiedFace[];
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed
      .filter(
        (item) =>
          item &&
          typeof item.face === "string" &&
          typeof item.id === "string" &&
          typeof item.name === "string",
      )
      .slice(0, MAX_RECENT);
  } catch {
    return EMPTY;
  }
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  recentCache = readStored();
}

function getRecent() {
  ensureLoaded();
  return recentCache;
}

function getFlash() {
  return flashCache;
}

function startFlash(id: string, state: "copied" | "error", label: string) {
  flashCache = { id, state, label };
  if (flashTimer !== null) window.clearTimeout(flashTimer);
  flashTimer = window.setTimeout(() => {
    flashCache = null;
    flashTimer = null;
    emit();
    mirrorFlashToDom(null);
  }, FLASH_MS);
}

/**
 * Grid cards omit data-copy-id; id is derived from aria-describedby="face-<id>"
 * or "<scope>-face-<id>" when a grid sets idPrefix (related faces, search results).
 */
const GRID_COPY = ".kaomoji-card .kaomoji-copy[aria-describedby]";
function copyIdOf(el: Element): string | null {
  const id = el.getAttribute("data-copy-id");
  if (id) return id;
  if (!el.matches(GRID_COPY)) return null;
  const d = el.getAttribute("aria-describedby") ?? "";
  if (d.startsWith("face-")) return d.slice(5);
  const scoped = d.indexOf("-face-");
  return scoped > 0 ? d.slice(scoped + 6) : null;
}

function mirrorFlashToDom(flash: CopyFlash | null) {
  if (typeof document === "undefined") return;

  document.querySelectorAll(`[data-copy-id][data-copied], ${GRID_COPY}[data-copied]`).forEach((node) => {
    if (!(node instanceof HTMLElement)) return;
    const id = copyIdOf(node);
    if (flash && id === flash.id) return;
    if (node.children.length === 0) {
      const original = node.getAttribute("data-copy-label-original") ?? "Copy";
      node.textContent = original;
    }
    node.removeAttribute("data-copied");
    const aria = node.getAttribute("data-copy-aria-original");
    if (aria) node.setAttribute("aria-label", aria);
  });

  if (!flash) return;

  const flashTargets = [
    ...document.querySelectorAll(`[data-copy-id="${CSS.escape(flash.id)}"]`),
    // Match by parsed id so scoped grids ("<scope>-face-<id>") flash too.
    ...[...document.querySelectorAll(GRID_COPY)].filter(
      (node) => copyIdOf(node) === flash.id,
    ),
  ];
  flashTargets.forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      if (!node.hasAttribute("data-copy-label-original")) {
        node.setAttribute(
          "data-copy-label-original",
          (node.textContent ?? "Copy").trim() || "Copy",
        );
      }
      if (!node.hasAttribute("data-copy-aria-original")) {
        const aria = node.getAttribute("aria-label");
        if (aria) node.setAttribute("data-copy-aria-original", aria);
      }
      if (node.children.length === 0) {
        node.textContent = flash.label;
      }
      node.setAttribute("data-copied", flash.state);
      node.setAttribute("aria-live", "polite");
      node.setAttribute(
        "aria-label",
        flash.state === "copied" ? "Copied" : "Copy failed",
      );
    });
}

async function writeClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  if (!ok) throw new Error("copy failed");
}

function finishCopy(item: CopiedFace, ok: boolean) {
  if (ok) {
    ensureLoaded();
    recentCache = [
      item,
      ...recentCache.filter((entry) => entry.id !== item.id),
    ].slice(0, MAX_RECENT);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentCache));
    } catch {
      /* ignore quota */
    }
    bumpCopyCount(item);
    startFlash(item.id, "copied", "Copied");
  } else {
    startFlash(item.id, "error", "Failed");
  }
  emit();
  mirrorFlashToDom(flashCache);
  queueMicrotask(() => mirrorFlashToDom(flashCache));
  requestAnimationFrame(() => mirrorFlashToDom(flashCache));
  window.setTimeout(() => mirrorFlashToDom(flashCache), 0);
}

function copyFace(item: CopiedFace, _control?: Element | null) {
  void writeClipboard(item.face).then(
    () => finishCopy(item, true),
    () => finishCopy(item, false),
  );
}

function faceFromElement(el: Element): CopiedFace | null {
  const id = copyIdOf(el);
  const name =
    el.getAttribute("data-copy-name") ??
    el.closest("[data-n]")?.getAttribute("data-n") ??
    null;
  if (!id || !name) return null;
  let face = el.getAttribute("data-copy-face");
  if (face === null || face === "") {
    const card = el.closest("li, article, section, .kaomoji-card");
    const faceNode =
      (card && card.querySelector(".kaomoji-face")) ||
      el.querySelector(".kaomoji-face");
    face = faceNode?.textContent ?? null;
  }
  if (face === null || face === "") return null;
  return { id, face, name };
}

function onDocumentClick(event: MouseEvent) {
  const raw = event.target;
  if (!(raw instanceof Node)) return;
  // Clicks on the text node inside a <button>Copy</button> are not Elements.
  const target = raw instanceof Element ? raw : raw.parentElement;
  if (!target) return;
  const control = target.closest(`[data-copy-id], ${GRID_COPY}`);
  if (!control) return;
  // React buttons handle their own onClick; skip if defaultPrevented by React.
  if (event.defaultPrevented) return;
  const item = faceFromElement(control);
  if (!item) return;
  event.preventDefault();
  copyFace(item, control);
}

function bindCopyListener() {
  if (typeof document === "undefined" || clickBound) return;
  clickBound = true;
  document.addEventListener("click", onDocumentClick);
}

if (typeof document !== "undefined") {
  bindCopyListener();
}

/** Provider only mounts the delegated listener — does not subscribe (avoids remounting the tree). */
export function CopyProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Allow re-bind after HMR resets the DOM listener but keeps the module flag.
    clickBound = false;
    bindCopyListener();
    return () => {
      document.removeEventListener("click", onDocumentClick);
      clickBound = false;
    };
  }, []);

  return children;
}

export function useCopy(): CopyState {
  const recent = useSyncExternalStore(subscribe, getRecent, () => EMPTY);
  const flash = useSyncExternalStore(subscribe, getFlash, () => null);
  return { recent, flash, copy: copyFace };
}

/** Per-device copy counts for "Your most copied" (no server, no tracking). */
export const COUNT_KEY = "pastekaomoji-copy-counts";
export type CopyCount = { id: string; face: string; name: string; n: number };
function bumpCopyCount(item: CopiedFace) {
  try {
    const all = JSON.parse(localStorage.getItem(COUNT_KEY) || "{}") as Record<string, CopyCount>;
    const prev = all[item.face];
    all[item.face] = { id: item.id, face: item.face, name: item.name, n: (prev?.n ?? 0) + 1 };
    const keep = Object.values(all).sort((x, y) => y.n - x.n).slice(0, 50);
    localStorage.setItem(COUNT_KEY, JSON.stringify(Object.fromEntries(keep.map((c) => [c.face, c]))));
  } catch {
    /* ignore */
  }
}
export function readTopCopied(limit = 8): CopyCount[] {
  try {
    const all = JSON.parse(localStorage.getItem(COUNT_KEY) || "{}") as Record<string, CopyCount>;
    return Object.values(all).filter((c) => c && c.n >= 2).sort((x, y) => y.n - x.n).slice(0, limit);
  } catch {
    return [];
  }
}
