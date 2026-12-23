/**
 * White/card idle + strong primary blue when selected
 * (uses --active / --hover / --primary from the site color theory).
 */
export function moodChipClass(active: boolean): string {
  return active
    ? "mood-chip mood-chip--active"
    : "mood-chip mood-chip--idle";
}

/** Per-mood pastel tile tints: warm/rose/love/blue/red/green/amber/purple/teal */
const MOOD_TILE_VARIANTS: Record<string, string> = {
  // Happiness / energy / action
  "/happy-kaomoji": "mood-tile--warm",
  "/excited-kaomoji": "mood-tile--warm",
  "/giggling-kaomoji": "mood-tile--warm",
  "/smile-kaomoji": "mood-tile--warm",
  "/waving-kaomoji": "mood-tile--warm",
  "/dance-kaomoji": "mood-tile--warm",
  "/running-kaomoji": "mood-tile--warm",
  "/thumbs-up-kaomoji": "mood-tile--warm",
  // Cute / soft
  "/cute-kaomoji": "mood-tile--rose",
  "/shy-kaomoji": "mood-tile--rose",
  "/wink-kaomoji": "mood-tile--rose",
  "/bunny-kaomoji": "mood-tile--rose",
  // Love / affection
  "/heart-kaomoji": "mood-tile--love",
  "/love-kaomoji": "mood-tile--love",
  "/kiss-kaomoji": "mood-tile--love",
  "/hug-kaomoji": "mood-tile--love",
  // Sad / calm
  "/sad-kaomoji": "mood-tile--blue",
  "/crying-kaomoji": "mood-tile--blue",
  "/nervous-kaomoji": "mood-tile--blue",
  "/sweat-kaomoji": "mood-tile--blue",
  "/sleepy-kaomoji": "mood-tile--blue",
  // Anger / intensity
  "/angry-kaomoji": "mood-tile--red",
  "/table-flip-kaomoji": "mood-tile--red",
  "/fight-kaomoji": "mood-tile--red",
  "/pout-kaomoji": "mood-tile--red",
  // Nature / animals
  "/animal-kaomoji": "mood-tile--green",
  "/cat-kaomoji": "mood-tile--green",
  "/dog-kaomoji": "mood-tile--green",
  "/bear-kaomoji": "mood-tile--green",
  "/flower-kaomoji": "mood-tile--green",
  "/christmas-kaomoji": "mood-tile--green",
  "/winter-kaomoji": "mood-tile--blue",
  "/valentine-kaomoji": "mood-tile--love",
  // Star / celebration / surprise
  "/star-kaomoji": "mood-tile--amber",
  "/sparkle-kaomoji": "mood-tile--amber",
  "/new-year-kaomoji": "mood-tile--amber",
  "/birthday-kaomoji": "mood-tile--amber",
  "/shocked-kaomoji": "mood-tile--amber",
  // Mystery / thinking / spooky
  "/thinking-kaomoji": "mood-tile--purple",
  "/confused-kaomoji": "mood-tile--purple",
  "/smug-kaomoji": "mood-tile--purple",
  "/halloween-kaomoji": "mood-tile--purple",
  // Aquatic / tools / respectful
  "/fish-kaomoji": "mood-tile--teal",
  "/kaomoji-generator": "mood-tile--teal",
  "/bowing-kaomoji": "mood-tile--teal",
  // Famous text faces + new themes
  "/lenny-face": "mood-tile--purple",
  "/shrug-kaomoji": "mood-tile--purple",
  "/uwu-kaomoji": "mood-tile--rose",
  "/aesthetic-kaomoji": "mood-tile--rose",
  "/food-kaomoji": "mood-tile--amber",
  "/thanksgiving-kaomoji": "mood-tile--amber",
  "/sorry-kaomoji": "mood-tile--blue",
  "/thank-you-kaomoji": "mood-tile--love",
  "/cool-kaomoji": "mood-tile--purple",
  "/sick-kaomoji": "mood-tile--green",
  "/scared-kaomoji": "mood-tile--blue",
  "/devil-kaomoji": "mood-tile--red",
  "/emoticons": "mood-tile--teal",
  "/cute-symbols": "mood-tile--love",
  "/emoji-combos": "mood-tile--warm",
  "/emoji-copy-paste": "mood-tile--amber",
  "/heart-emoji": "mood-tile--love",
  "/crying-emoji": "mood-tile--blue",
  "/star-emoji": "mood-tile--amber",
  "/smiley-face-emoji": "mood-tile--amber",
  "/cat-emoji": "mood-tile--warm",
  "/funny-emoji": "mood-tile--teal",
  "/cute-emoji": "mood-tile--love",
  "/symbols-copy-paste": "mood-tile--purple",
  "/border-kaomoji": "mood-tile--love",
  "/roblox-kaomoji": "mood-tile--teal",
  "/art-kaomoji": "mood-tile--purple",
  "/kaomoji-app": "mood-tile--amber",
};

export function moodTileClass(path?: string): string {
  if (path) {
    const variant = MOOD_TILE_VARIANTS[path];
    if (variant) return `mood-tile ${variant}`;
  }
  return "mood-tile";
}
