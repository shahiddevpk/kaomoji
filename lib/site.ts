/** Per-argument memo (stand-in for React cache() in a static build). */
function memo<A, R>(fn: (a: A) => R): (a: A) => R {
  const m = new Map<A, R>();
  return (a) => { if (!m.has(a)) m.set(a, fn(a)); return m.get(a)!; };
}

// Lives in its own module so client code (lib/utils) can use it without
// bundling every page's copy from this file.
export { siteConfig } from "@/lib/site-config";
import { gapCopy } from "@/data/gap-copy";
import { gapCopy2 } from "@/data/gap-copy-2";
import { emojiPages } from "@/data/emoji-pages";
import { emojiPages2 } from "@/data/emoji-pages-2";

export type PageGroup = "hub" | "browse" | "trust";

export type SitePage = {
  path: string;
  label: string;
  /** Visible H1 - matches primary intent, not a shared template. */
  heading: string;
  /**
   * Document title segment before `| Paste Kaomoji`.
   * Hub uses a full absolute title (includes brand) instead.
   */
  titleSegment: string;
  description: string;
  intro: string;
  group: PageGroup;
  /** Category key for primary grid filter. Omitted pages show popular or full mix. */
  category?: string;
  /**
   * Tag filter (ANY match). Use instead of category for mood/tag browse pages.
   * A page uses either category or tags, not both.
   */
  tags?: string[];
  /** When true, tag pages also include faces with real newline characters. */
  includeNewlineFaces?: boolean;
  /** Parent browse path for nested subcategory IA (breadcrumbs + chips). */
  parentPath?: string;
  /** Optional robots override; omit for index,follow. Pagination n>=2 uses noindex in pageMetadata. */
  robots?: { index?: boolean; follow?: boolean };
  /** Short how-to / explainer bullets under the grid intro (unique per page). */
  howTo?: string[];
  /**
   * In-page "browse by type" sections (page 1 only). Each face lands in the
   * first group whose glyph it contains; the full grid stays below.
   */
  faceGroups?: { id: string; heading: string; glyphs: string[] }[];
  /** HowTo JSON-LD name override (non-kaomoji collection pages). */
  howToName?: string;
  /** Optional FAQ pairs for FAQPage JSON-LD + on-page FAQ section (page 1 only). */
  faqs?: { question: string; answer: string }[];
  /** Short unique "what is…" block when set. */
  definition?: string;
  /** Extra educational paragraph(s); multiline with \n\n. */
  learnMore?: string;
  related: string[];
};

export const pages: SitePage[] = [
  {
    path: "/",
    label: "Home",
    heading: "Kaomoji",
    titleSegment: "Paste Kaomoji: Japanese Text Faces to Copy & Paste",
    description:
      "Browse 24,000+ kaomoji by mood: cute (◕‿◕), happy (＾▽＾), cat, sad, Lenny face, shrug ¯\\_(ツ)_/¯, and more. One tap copies it into Discord, WhatsApp, or any chat.",
    intro:
      "Over 24,000 Japanese text faces sorted into 50+ moods and themes, from cute (◕‿◕✿) and crying (╥﹏╥) to the Lenny face and shrug. Tap any face to copy it, then paste it into chat, a caption, or your bio.",
    group: "hub",
    howTo: [
      "Browse the mood tiles (cute, happy, cat, sad, and more) or search by name to find the right faces.",
      "Tap Copy on any kaomoji. The full character string lands on your clipboard instantly.",
      "Switch to Discord, WhatsApp, Instagram, SMS, or any chat and paste with Ctrl+V, Cmd+V, or long-press Paste.",
    ],
    definition:
      "Kaomoji are Japanese-style text faces made from punctuation, symbols, and letters so feeling shows up in plain text. They travel as normal characters, so they work in chats and comments where picture stickers sometimes fail or look inconsistent.\n\nPaste Kaomoji groups them by mood and format so you can find a face fast, copy it in one tap, and drop it into Discord, WhatsApp, Slack, SMS, or a comment. Because they are editable text, you can type around them or tweak a character when you want a custom twist.",
    learnMore:
      "Most kaomoji are built from punctuation and Unicode symbols rather than a single picture glyph. Eyes usually carry the mood; arms, cheeks, and sweat marks add motion or tone. The result is a face that travels as editable text: you can type around it, tweak a character, or drop it into any field that accepts typing.\n\nFaces are sorted by mood so you can go straight to the feeling you want instead of scrolling through thousands of random faces. Multiline faces need a font and chat field that preserve line breaks, or the stack can collapse into one messy row.\n\nHow to read a kaomoji: look at the eyes first. Wide circles (°o°) signal shock; happy crescents (＾▽＾) signal joy; downcast lines (╥﹏╥) signal sadness. Arms formed by characters like \\, /, ง, and ε= show whether a figure is waving, fighting, or running. Cheek marks and sweat drops add blush, nerves, or embarrassment. The pattern is consistent enough that a new face reads at a glance once you know the grammar.\n\nKaomoji vs emoji: emoji are single picture glyphs rendered by a font, so they can look completely different on iPhone vs Android vs Windows. Kaomoji are assembled from ordinary punctuation and Unicode letters, so they look the same everywhere text appears. They are also editable: copy one and change a character to shift the mood, something you cannot do with a picture glyph.\n\nWhere kaomoji paste cleanly: Discord, WhatsApp, Instagram captions and bios, Twitter/X, TikTok bios, Slack, Telegram, SMS, and most email clients all handle single-line faces without issues. Multiline stacked art, like the drawings on [kaomoji art](/art-kaomoji/), needs a field that preserves line breaks. Notes apps and long bio fields usually work; tight single-line inputs collapse the stack into one messy row.\n\nKaomoji outside Japan: the format spread beyond Japan through early forum culture and later through Discord and Tumblr, where the expressive range, from a blush to a full table-flip gag, gave them staying power that emoji could not replace. A hand-assembled text face feels intentional in a way a single-tap sticker does not.\n\nCommon spellings: kaomoji (顔文字) is the standard romanization. Frequent alternate spellings include kaomojis, kamoji, kaomiji, kaimoji, koamoji, kaoemoji, and kaemoji. All point to the same family of Japanese-style text faces.",
    faqs: [
      {
        question: "What is a kaomoji?",
        answer: "A kaomoji is a text face built from keyboard characters, often read sideways or upright, that shows an emotion or reaction. Classic examples include happy (^_^), sad (T_T), and surprised (⊙_⊙).",
      },
      {
        question: "Is it kaomoji or kaomojis?",
        answer: "Both spellings are common in English. Kaomoji is the usual singular; kaomojis often means the category or a bunch of faces. They refer to the same text-face family on this site: one library, not separate pages for the plural.",
      },
      {
        question: "I searched kamoji, kaomojis, or another spelling: is that the same thing?",
        answer: "Yes. All of these are common alternate spellings: kamoji, kaomojis, kaomiji, kaimoji, koamoji, kaoemoji, kaemoji, and kao emoji. They all refer to the same Japanese-style text faces, so however you spelled it, you are in the right place.",
      },
      {
        question: "What is the difference between kaomoji and emoji?",
        answer: "Emoji are picture characters from a font or OS (like 😀). Kaomoji are assembled from ordinary punctuation and letters. Kaomoji usually look the same across apps; emoji can change style by phone or platform.",
      },
      {
        question: "How do I copy and paste kaomoji?",
        answer: "Open a face on this site, tap Copy, then paste with your keyboard shortcut or long-press Paste in the app. On phones, leave the page open or keep the face in your clipboard until you switch to the chat.",
      },
      {
        question: "What do Japanese emoticons mean?",
        answer: "Most Japanese text faces map to a mood: eyes and mouth show joy, tears, anger, love, or shyness. Context matters. The same shape can read playful in a meme chat and sharp in a serious thread.",
      },
      {
        question: "Are text faces the same as kaomoji?",
        answer: "“Text faces” is the broad English label for any face made of characters. Kaomoji usually means the Japanese-rooted style (often with fuller eyes, cheeks, or arms). Many people use the words interchangeably when browsing copy-paste lists.",
      },
      {
        question: "Any tips for pasting kaomoji on mobile?",
        answer: "Copy from the site, switch to your chat app, then long-press the message field and choose Paste. If a multiline face breaks, paste into a note first to confirm every line copied, then send. Avoid apps that strip special Unicode if a face looks empty.",
      },
      {
        question: "Where can I find star kaomoji?",
        answer: "Open the Star Kaomoji page for ★ and ✦ text faces. For glitter and shine effects, try Sparkle Kaomoji instead. Both pages have one-tap copy.",
      },
      {
        question: "What kaomoji should I use for laughing or giggling?",
        answer: "Open Giggling Kaomoji for the full spectrum of laugh faces, from quiet giggles (≧▽≦) to burst laughs. Happy Kaomoji has cheers and smiles if you need something less specific.",
      },
    ],
    related: [],
  },
  {
    path: "/cute-kaomoji",
    label: "Cute",
    heading: "Cute Kaomoji",
    titleSegment: "Cute Kaomoji & Kawaii Faces (◕‿◕)",
    description:
      "Cute kaomoji and kawaii faces (◕‿◕) to copy and paste: soft blushes and tiny hugs. 100+ adorable Japanese text faces for Discord, WhatsApp, and chat.",
    intro:
      "Soft kawaii smiles, blush, and tiny hugs ready to copy and paste in one tap. These are the classic kawaii faces; for decorated, pastel bio styles see aesthetic kaomoji. For louder cheers, waves, and big grins, try happy kaomoji.",
    group: "browse",
    category: "cute",
    faceGroups: [
      { id: "blush", heading: "Blushing faces", glyphs: ["⁄", "///", "〃", "˶", "*´", "♡"] },
      { id: "flower", heading: "Flower & pastel faces", glyphs: ["✿", "❀", "ꕤ", "🌸", "𐙚"] },
      { id: "animal", heading: "Tiny animal faces", glyphs: ["ʕ", "ฅ", "ᴥ", "ᐢ", "૮", "ω"] },
      { id: "sparkle", heading: "Sparkly faces", glyphs: ["✧", "☆", "⋆", "✩", "˚"] },
    ],
    howTo: [
      "Scan for the softness level you want: blushing smile, tiny wave, or gentle kawaii pose.",
      "Tap Copy; the face pastes as editable plain text, no special app needed.",
      "Paste after a compliment, a sweet greeting, or any message that should feel warm.",
    ],
    definition:
      "This set favors soft eyes, blush, and gentle smiles meant to feel warm on sight. Use them when you want sweetness without a long written compliment.",
    learnMore:
      "Kawaii (可愛い) culture elevated cuteness from a visual style into a social language in 1970s Japan. These text faces follow the same logic as kawaii design: oversized eyes, miniaturized features, and soft round shapes trigger warmth instinctively. The faces work across language barriers because the visual cues (wide eyes, small mouth, gentle blush) are emotionally legible to almost any viewer without any cultural context.\n\nMost adorable faces share a few construction habits: round brackets instead of square ones, a tiny mouth like ω or ▽, and blush marks drawn with ⁄ or *. Sparkles such as ✧ placed beside the eyes add brightness. Because the features are small and soft, these faces rarely read as sarcastic, which makes them a dependable choice for compliments, thank-you notes, and friendly greetings.",
    faqs: [
      {
        question: "Why does the ω mouth look so cute?",
        answer:
          "The ω glyph resembles a small cat-like mouth with puffed cheeks. That rounded shape signals softness and contentment, so faces using it tend to look gentle and endearing.",
      },
      {
        question: "Is kaomoji cute the same as cute kaomoji?",
        answer: "Yes. Kaomoji cute and cute kaomoji both mean kawaii text faces like (◕‿◕): everything on this page.",
      },
      {
        question: "What makes a kaomoji “cute” instead of just happy?",
        answer: "Cute sets lean soft: round eyes, blush marks, tiny mouths, or shy sparkles. Happy can be big and loud; cute stays gentle and approachable.",
      },
      {
        question: "Are kawaii faces okay for work chats?",
        answer: "Soft smiles and tiny waves usually read friendly. Skip overly flirty or baby-talk faces in formal threads, and match whatever tone your team already uses.",
      },
      {
        question: "How do I pick one cute face fast?",
        answer: "Scan for the eye style you like (big, sparkly, or half-closed), then copy the first face that fits the message length you need. Shorter faces paste cleaner in tight SMS fields.",
      },
      {
        question: "Do these faces work in usernames or bios?",
        answer: "Often yes, if the platform allows special characters. Test paste once. Some sites strip unusual symbols from display names.",
      },
      {
        question: "What are aesthetic and cutecore kaomoji?",
        answer:
          "Aesthetic and cutecore kaomoji are the soft, decorated subset of cute faces, like (˶ᵔ ᵕ ᵔ˶) or ꒰ᐢ. .ᐢ꒱ with ribbons, flowers, and sparkles. The aesthetic kaomoji page collects the ribbon, ꒰ ꒱ bracket, fluffy, and dreamy styles on their own.",
      },
    ],
    related: ["/happy-kaomoji", "/aesthetic-kaomoji", "/cat-kaomoji", "/heart-kaomoji", "/shy-kaomoji", "/kaomoji-copy-paste", "/uwu-kaomoji", "/cute-emoji"],
  },
  {
    path: "/happy-kaomoji",
    label: "Happy",
    heading: "Happy Kaomoji",
    titleSegment: "Happy Kaomoji (＾▽＾) Copy and Paste Faces",
    description:
      "Happy kaomoji (＾▽＾) copy and paste: cheers, waves, laughing text faces, and big grins. Upbeat Japanese emoticons with one-tap copy for any chat or bio.",
    intro:
      "Cheers, waves, and easy grins for upbeat chat - tap to copy. These are the loud, cheerful ones. For soft blushes and kawaii affection, the cute page is a better fit.",
    group: "browse",
    category: "happy",
    faceGroups: [
      { id: "cheer", heading: "Cheering kaomoji", glyphs: ["ヽ(", "\\(", "ﾉ)", "ノ)", "o(", "٩("] },
      { id: "laugh", heading: "Laughing kaomoji", glyphs: ["≧▽≦", "≧∇≦", "^o^", "^O^", "∀", "ﾜﾗ", "笑"] },
      { id: "sparkle", heading: "Happy kaomoji with sparkles", glyphs: ["✧", "☆", "★", "✨", "*:･ﾟ"] },
      { id: "smile", heading: "Smiling kaomoji", glyphs: ["◕‿◕", "^_^", "＾＾", "◠‿◠", "ᵔᴗᵔ", "^‿^"] },
    ],
    howTo: [
      "Decide how loud you want to be: a calm grin, a cheerful wave, or both arms up.",
      "Tap Copy. The whole face, arms included, goes to your clipboard.",
      "Paste it into a congratulations, a hello, or any message that should sound happy.",
    ],
    definition:
      "Happy kaomoji are the cheerful ones: big grins, cheers, and waves. They are louder than a quiet smile and warmer than a plain face.",
    learnMore:
      "Eyes crinkled or wide open, mouths raised or open in laughter, arms sometimes extended. These faces carry the energy of good news or a warm hello. They sit between the soft gentleness of cute and the intensity of excited.\n\nHappiness in kaomoji is mostly carried by the eyes. Upturned arcs like ＾ and ◠ read as a closed-eye smile, round eyes like ◕ read as bright and open, and squeezed shapes like ≧ ≦ read as a big grin. Mouths such as ▽, ‿, and ω set the intensity from a soft smile to a cheer. Happy faces are the most flexible mood on the site: they work as a greeting, a thank-you, a sign that a joke landed, or a gentle way to end a message so plain text does not come across as cold.",
    faqs: [
      {
        question: "What is a simple happy kaomoji for work chat?",
        answer: "Short faces like (^_^) or (＾▽＾) are friendly without being loud and stay readable in tools like Slack or Teams. Avoid faces with many extra symbols in formal threads, where a compact face looks more professional.",
      },
      {
        question: "Is kaomoji happy the same as happy kaomoji?",
        answer: "Yes, just a different word order. Kaomoji happy searches want joyful text faces like (＾▽＾). Tap any face here to copy it.",
      },
      {
        question: "How is happy different from cute on this site?",
        answer: "Happy faces are cheers, waves, and big grins. Cute faces are soft blushes and gentle kawaii affection. Use happy when the vibe should feel upbeat and loud rather than soft.",
      },
      {
        question: "When should I pick a happy kaomoji?",
        answer: "Pick one for congratulations, hellos, or light celebration in chat. If you need shy blush or tiny hugs, the cute page fits better.",
      },
      {
        question: "Do happy faces work in group chats?",
        answer: "Yes. Short cheers and waves usually read clearly in busy threads. Prefer compact faces when the chat field is narrow.",
      },
      {
        question: "Can I use happy kaomoji on Discord and WhatsApp?",
        answer: "Yes. Happy faces use standard Unicode that pastes cleanly on Discord, WhatsApp, Instagram, and most chat apps. Tap Copy and paste. No special settings needed.",
      },
    ],
    related: ["/cute-kaomoji", "/cat-kaomoji", "/sad-kaomoji", "/angry-kaomoji", "/thumbs-up-kaomoji", "/dance-kaomoji", "/smiley-face-emoji"],
  },
  {
    path: "/cat-kaomoji",
    label: "Cat",
    heading: "Cat Kaomoji",
    titleSegment: "Cat Kaomoji (=^･ω･^=) Copy and Paste Neko",
    description:
      "Cat kaomoji (=^･ω･^=) to copy and paste: 300+ neko text faces with ears, whiskers, paws, and the ω mouth, from sleepy kittens to grumpy cats for chat.",
    intro:
      "Neko faces from calm cats to excited ones - one tap to copy. Every face here has cat ears, whiskers, or that little ω mouth, so you do not have to dig through human faces to find one. Tap any face and it is on your clipboard.",
    group: "browse",
    category: "cat",
    faceGroups: [
      { id: "sleepy", heading: "Sleeping cat kaomoji", glyphs: ["zzZ", "zZ", "-ω-", "－ω－", "ᴗ", "˘ω˘", "(¦3", "ぐー"] },
      { id: "love", heading: "Cat kaomoji with hearts", glyphs: ["♡", "♥", "❤"] },
      { id: "grumpy", heading: "Grumpy & angry cat kaomoji", glyphs: ["｀ω´", "益", "╬", "`ω´", "ↀ", "💢"] },
      { id: "sad", heading: "Sad & crying cat kaomoji", glyphs: [";ω;", "；ω；", "╥", "T ω T", "TωT", "ಥ", ";", "；"] },
      { id: "happy", heading: "Happy cat kaomoji", glyphs: ["^ω^", "＾ω＾", "≧ω≦", "◕ω◕", "•ω•"] },
      { id: "paws", heading: "Cat paw kaomoji ฅ", glyphs: ["ฅ", "🐾"] },
    ],
    howTo: [
      "Look for the ear style and expression that fits: calm whiskers, startled eyes, or playful poses.",
      "Tap Copy to grab the neko face, including any ear or paw characters.",
      "Paste into your message; cat faces work as standalone reactions or alongside pet-related jokes.",
    ],
    definition:
      "Cat kaomoji (neko faces) use ear marks, whisker lines, and feline eye shapes to read as a cat at a glance. The classic =^･ω･^= keeps its ears in the = marks; variants shift the mood from calm to startled to sleepy without losing the whisker detail.",
    learnMore:
      "Neko is the Japanese word for cat, and neko kaomoji have been a fixture of Japanese internet culture since the early 2000s. They appear in usernames, reaction posts, and playful messages where a face with ears says more than a plain smile. Most ear and whisker characters are standard Unicode that paste cleanly on all modern devices.\n\nCat faces are built from three signals: ears, a cat mouth, and paws. Ears come from ^ marks, as in (=^･ω･^=), or from ᐢ and ₍ ₎ in newer styles like ₍ᐢ•ﻌ•ᐢ₎. ω is the classic cat mouth, ﻌ gives a tiny nose, and ฅ beside the face is a raised paw, so ฅ^•ﻌ•^ฅ is a cat reaching out. You can turn almost any face into a cat by adding ears or a paw. Cat lovers use them for pet photos and captions, but they are also a common way to say 'nya', ask for attention, or make a request sound cute rather than demanding.\n\n## Cat kaomoji anatomy: (=^･ω･^=) vs ^._.^\n\nIn (=^･ω･^=), the = signs on each side work like whiskers. The ^ marks are pointed ears, each ･ is a small round eye, and ω is the classic cat mouth. Swap parts and the mood changes: (=｀ω´=) turns grumpy, and (-ω-) zzZ falls asleep.\n\n^._.^ is the stripped-down cat. It keeps the ears and adds two dot eyes around an underscore nose. It has no brackets or whiskers, so it suits usernames and short replies. Pick (=^･ω･^=) for a full, expressive cat, and ^._.^ for a small, quiet sign-off.\n\n## iPhone and Android font notes\n\nThe ･ eye is a halfwidth katakana middle dot. iPhone and Android both include it, but some Android fonts draw it smaller or higher. If the eyes look odd, switch to • eyes, as in (=^•ω•^=). The ω mouth is the Greek omega and rarely breaks. Thin ears like ᐢ and paws like ฅ come from less common blocks, so older phones may draw them thin or as a box. A face built from ^, =, and ω is the safest fallback.\n\n## Cat kaomoji on Discord, Instagram, Roblox, and WhatsApp\n\nDiscord shows cat kaomoji as plain text in messages, nicknames, and server names. Instagram accepts them in bios and captions, but long faces with paws can wrap, so ^._.^ fits better there. Roblox limits some text fields, so short faces like ^ω^ are safer. WhatsApp shows cat faces as normal text in chats and status updates.\n\n## Cat kaomoji chat examples\n\n- \"Look who fell asleep on my keyboard (=^･ω･^=) zzZ\"\n- \"Can we get snacks after class? ฅ^•ﻌ•^ฅ\"\n- \"I'm not mad, just a little grumpy today (=｀ω´=)\"\n- \"Thanks for sending me the notes ^._.^\"\n- \"New profile pic, meet my cat ₍ᐢ•ﻌ•ᐢ₎\"\n\n## Which cat kaomoji fits your message\n\n| Situation | Try this cat | Why it works |\n| --- | --- | --- |\n| Saying hi to a friend | (=^･ω･^=) | Classic and easy to read |\n| A short bio or username | ^._.^ | Small and fits narrow spaces |\n| Asking for something nicely | ฅ^•ﻌ•^ฅ | Raised paws make it cute |\n| Playful sulking | (=｀ω´=) | Angry brows show mock annoyance |\n| Good night message | (-ω-) zzZ | Closed eyes read as sleep |\n\nFor animal faces without whiskers, see [bunny kaomoji](/bunny-kaomoji/). For cat pictures instead of text faces, open [cat emoji](/cat-emoji/).",
    faqs: [
      {
        question: "What are cat kaomoji (neko / catmoji)?",
        answer: "Cat kaomoji are text faces with whiskers, ears, or feline eyes. The ω mouth and ^ ^ ears in (=^･ω･^=) are the usual giveaway.",
      },
      {
        question: "Are cat faces only for pet talk?",
        answer: "No. People also use them for playful moods, soft reactions, or usernames. Choose calm cats for gentle replies and excited ones for hype.",
      },
      {
        question: "Where should I go for non-cat cute faces?",
        answer: "Open cute kaomoji for blush and soft smiles without whiskers, or happy kaomoji for cheers and waves.",
      },
      {
        question: "Is this where cat kaomoji copy and paste lives?",
        answer: "Yes. Neko and catmoji faces copy here with one tap. The general Kaomoji Copy and Paste page is for mixed popular faces when you do not need whiskers only.",
      },
    ],
    related: ["/animal-kaomoji", "/cute-kaomoji", "/bunny-kaomoji", "/dog-kaomoji", "/bear-kaomoji", "/kaomoji-copy-paste", "/cat-emoji"],
  },
  {
    path: "/sad-kaomoji",
    label: "Sad",
    heading: "Sad Kaomoji",
    titleSegment: "Sad Kaomoji & Sad Emoticon (╥﹏╥) to Copy",
    description:
      "Sad kaomoji (╥﹏╥) and sad emoticon text faces to copy and paste: quiet downcast eyes, pouts, and soft frowns. For streaming tears, open crying kaomoji.",
    intro:
      "Quiet downcast eyes and soft frowns when you want a sad kaomoji or sad emoticon without heavy tears. For sobbing and tear streaks, open crying kaomoji instead.",
    group: "browse",
    category: "sad",
    faceGroups: [
      { id: "downcast", heading: "Downcast & disappointed", glyphs: ["´_ゝ", "´-ω-", "_ _", "︿", "´･_･"] },
      { id: "lonely", heading: "Lonely & gloomy kaomoji", glyphs: ["...", "…", "・_・", "´・ω・`"] },
      { id: "teary", heading: "Teary sad kaomoji", glyphs: ["╥", ";_;", "；＿；", "╯︵╰", "T"] },
      { id: "hurt", heading: "Hurt & pouty sad kaomoji", glyphs: ["︿", "•́ ︿ •̀", "´•̥", "ᗒ"] },
    ],
    howTo: [
      "Choose the depth of the mood: a mild downcast look or a heavier frown.",
      "Tap Copy before switching apps; the full character string, including eye marks, goes to your clipboard.",
      "Paste as a standalone signal or before a short sentence about how you feel.",
    ],
    definition:
      "Sad kaomoji carry downcast eyes and soft frowns that show low mood without tears. Use them for quiet disappointment or a gentle 'I'm not okay' signal in chat.",
    learnMore:
      "The downward gaze and slumped mouth are the signature. Tears belong on the crying page. Sad stays drier and more introspective. They work when you want the other person to notice without dramatizing.\n\nReading the eyes of a sad face: flat dashes and dropped lines such as ´_ゝ or -_- suggest tired disappointment, while small dots like ・_・ read as lonely or quietly hurt. The mouth matters too. A wavy ︿ or ﹏ reads as a wobble that is close to tears, and a plain underscore stays neutral and resigned. Brackets change the weight: soft round parentheses keep the face gentle, while bare faces with no brackets feel more blunt and flat. If you want a sad face that still invites a reply, pick one with soft rounded eyes; if you want to signal that you need space, a flat dash face says that without extra words.\n\nSad faces also work as a softener when you share bad news that is not a crisis, such as a cancelled plan, a missed bus, or a game loss. Placing the face after the sentence lets the words carry the facts and the face carry the feeling, which is easier to read than a face alone. In group chats, one sad face is usually enough; stacking several can read as sarcasm rather than sincere disappointment.",
    faqs: [
      {
        question: "Which sad kaomoji work best for a cancelled plan?",
        answer: "Mild downcast faces like (´・ω・`) or (・_・;) fit small letdowns such as a cancelled meetup. They show you are disappointed without making the other person feel guilty. Save heavier frowns like (︶︹︺) for news that genuinely hurts.",
      },
      {
        question: "When should I use sad instead of crying kaomoji?",
        answer: "Use sad for quiet downcast eyes and soft frowns. Open crying kaomoji when you want tears, sobs, or weeping streaks.",
      },
      {
        question: "Can sad faces feel too heavy in casual chat?",
        answer: "They can in upbeat threads. Prefer a mild downcast face for light disappointment, and save deeper frowns for friends who expect that tone.",
      },
      {
        question: "Do sad kaomoji copy the same as other moods?",
        answer: "Yes. Tap Copy once and paste into chat. Spacing and symbols stay intact as plain text on most modern phones and desktops.",
      },
      {
        question: "What are some examples of sad kaomoji?",
        answer: "Common ones include (╥﹏╥), (；ω；), and (´；ω；`). The downward eyes and soft mouth carry the low-mood signal without tear marks. Those belong on the crying page.",
      },
    ],
    related: ["/crying-kaomoji", "/sick-kaomoji", "/happy-kaomoji", "/cute-kaomoji", "/angry-kaomoji", "/crying-emoji"],
  },
  {
    path: "/crying-kaomoji",
    label: "Crying",
    heading: "Crying Kaomoji",
    titleSegment: "Crying Kaomoji & Emoticon (ಥ﹏ಥ) to Copy",
    description:
      "Crying emoticon (ಥ﹏ಥ) and crying kaomoji to copy and paste: 280+ streaming tears, sobbing, and teary-eyed text faces for Discord, WhatsApp, and chat.",
    intro:
      "Crying kaomoji and crying emoticon faces with tears, sobs, and weeping eyes for when a quiet frown is not enough. Tap to copy. Quiet downcast faces stay on sad kaomoji.",
    group: "browse",
    category: "crying",
    faceGroups: [
      { id: "sobbing", heading: "Sobbing kaomoji", glyphs: ["Д", "｡ﾟ", "ﾟ｡", "ᗣ", "〒"] },
      { id: "tears", heading: "Streaming tears", glyphs: ["╥", "T_T", "T▽T", "TωT", "ToT"] },
      { id: "teary", heading: "Teary-eyed kaomoji", glyphs: ["˘̩", "̥", ";ω;", "；ω；", "ᵕ̣̣"] },
      { id: "happy-tears", heading: "Happy tears & crying laughing", glyphs: ["ಥ‿ಥ", "ಥ ‿ ಥ", "ｳﾚｼｲ", "嬉", "感動"] },
    ],
    howTo: [
      "Pick the cry intensity: a quiet single-tear face or a full sobbing spiral.",
      "Tap Copy to grab the whole character string including tear marks.",
      "Paste into chat; add a word or two if the face needs context to land right.",
    ],
    definition:
      "Crying kaomoji feature visible tear marks and sobbing expressions, the full-emotion end of the sad scale. They cover everything from a single quiet tear to an uncontrolled meltdown face.",
    learnMore:
      "Tear glyphs like ;_; and T_T are the classic shorthand. Most paste fine on all devices; a few rare tear marks may show as boxes on older systems. If that happens, pick a simpler crying face from the same grid.\n\nTears in text faces come from a few glyph families. Vertical marks like ╥ and T look like streams running down, semicolons as in ;_; look like single drops, and wide wavy mouths such as ﹏ or ︵ add a sob. Combining streaming eyes with an open mouth makes the loudest cry, while a single drop reads closer to being moved or touched. Many people also use crying faces for happy tears, for example when a friend shares good news, so context and the words around the face matter.\n\nCrying faces are common in fandom and gaming chat as an exaggerated reaction to a sad scene or a lost match, where nobody takes them literally. In more serious conversations, a single crying face after a short honest sentence reads better than a string of faces, which can look like a joke.",
    faqs: [
      {
        question: "Can a crying kaomoji mean happy tears?",
        answer: "Yes. Faces with tears plus a smile or sparkle, such as (ᗒᗨᗕ) or (´；ω；`) next to kind words, often mean someone is touched or overjoyed. Add a short line like that made my day so the meaning is clear.",
      },
      {
        question: "Is kaomoji cry the same as crying kaomoji?",
        answer: "Yes. Kaomoji cry, cry kaomoji, and crying kaomoji all mean tearful text faces like (ಥ﹏ಥ) and (╥_╥), collected on this page.",
      },
      {
        question: "What belongs on crying kaomoji?",
        answer: "Cry, tear, and sobbing faces. For quiet, downcast faces without tears, try sad kaomoji instead.",
      },
      {
        question: "Are cry searches meant for this page?",
        answer: "Yes. Cry and sob aliases share this page. If you only need a soft frown, switch to sad kaomoji instead.",
      },
      {
        question: "Will tear symbols show on every device?",
        answer: "Most common tear marks paste fine. If a rare symbol boxes out, grab a simpler crying face from the same grid.",
      },
      {
        question: "Can I use a crying kaomoji for laughing-so-hard-I-cried?",
        answer: "You can, and many people do. For faces made specifically for laughing so hard you cry, the giggling and laughing kaomoji page has the crying-with-laughter set; this page stays focused on real tears and sobbing.",
      },
    ],
    related: ["/sad-kaomoji", "/giggling-kaomoji", "/happy-kaomoji", "/cute-kaomoji", "/crying-emoji"],
  },
  {
    path: "/angry-kaomoji",
    label: "Angry",
    heading: "Angry Kaomoji",
    titleSegment: "Angry & Mad Kaomoji (╬ಠ益ಠ) Copy and Paste",
    description:
      "Angry kaomoji (╬ಠ益ಠ) copy and paste: scowls, growls, and mad faces. Includes rage and glare faces, with separate pages for table flip, fight, and pout.",
    intro:
      "Angry and mad kaomoji with scowls, growls, and glares when chat needs heat. Tap Copy once and paste anywhere. The most-used faces are at the top.\n\nWant something more specific? Table flip, fight, and pout each have their own page. Rage and glare faces are mixed in here, and the search box finds them fast. Every kaomoji angry face here copies as plain text, so it looks the same in Discord, texts, or comments.",
    group: "browse",
    tags: ["angry"],
    faceGroups: [
      { id: "rage", heading: "Rage kaomoji", glyphs: ["╬", "益", "💢", "怒", "ꐦ"] },
      { id: "glare", heading: "Glaring kaomoji", glyphs: ["ಠ", "￣ヘ￣", "¬_¬", "◣_◢", "눈"] },
      { id: "fight", heading: "Ready to fight", glyphs: ["ง", "ᕦ", "ᕤ", "凸"] },
      { id: "shout", heading: "Shouting kaomoji", glyphs: ["Д", "ﾟДﾟ", "ﾛ", "ロ"] },
    ],
    howTo: [
      "Start small: a mild scowl usually says enough, and the giant rage faces work best as a joke.",
      "Tap Copy once - the face goes to your clipboard with any spacing intact.",
      "Want a more specific mood? Open table flip, fight, or pout. Rage and glare faces are on this page, and search finds them fast.",
    ],
    definition:
      "These faces go from mild irritation to over-the-top meltdowns. Match the chat: a small scowl usually says enough, and the loudest face is rarely the right one.",
    learnMore:
      "Angry kaomoji concentrate the visual cues of frustration into a small character set. A sharp glare, such as ᵒ益ᵒ or ╬ಠ益ಠ, is built from a high-contrast pair of symbols that the eye reads as scowl before the viewer processes any individual character. The intensity scales from mild side-eye to full-volume rage by swapping one or two marks in the face, making these some of the most expressive kaomoji per character.\n\nAnger in kaomoji is built from sharp angles. Slanted eyebrows made with ＼ ／ or ` ´ push the eyes into a glare, while clenched fists drawn as ง or 凸 add aggression. A small vein mark, often shown as # or ≡, signals irritation boiling over. Fewer cues keep the face comic and grumpy; more cues read as genuine fury.",
    faqs: [
      {
        question: "Can an angry kaomoji be used jokingly?",
        answer:
          "Often, yes. A pouty or grumpy face pairs well with a playful complaint among friends. In tense conversations, though, it can escalate things, so a calm sentence may be wiser.",
      },
      {
        question: "When should I use an angry kaomoji?",
        answer: "Use one when you want mad, annoyed, or furious tone without typing a long rant. Mild glares fit soft pushback; table flips and rage faces fit jokes about being “done.”",
      },
      {
        question: "Why split angry into table flip, fight, rage, pout, and glare?",
        answer: "Each one says something different. A desk flip is a gag, a fight face is sparring energy, rage is high volume, pout is sulky, and glare is quiet judgment.",
      },
      {
        question: "Will angry kaomoji look the same on every phone?",
        answer: "Most will, because they are plain characters. A few rare symbols may fall back to boxes on very old devices. If that happens, pick a simpler face from the same mood grid.",
      },
      {
        question: "Can angry faces come across as too harsh?",
        answer: "Yes in serious conversations. For light teasing, prefer pout or a mild mad face; save full rage and flips for friends who share that humor.",
      },
      {
        question: "Do annoyed kaomoji count as angry?",
        answer:
          "Yes. Annoyed faces are the mild end of anger, with flat ಠ_ಠ stares or a ╬ vein mark, and they sit in this collection. For a sulky, puffed-cheek mood, try the pout page.",
      },
    ],
    related: [
      "/table-flip-kaomoji",
      "/fight-kaomoji",
      "/pout-kaomoji",
      "/kaomoji-generator",
      "/sad-kaomoji",
      "/happy-kaomoji",
    ],
  },
  {
    path: "/table-flip-kaomoji",
    label: "Table flip",
    heading: "Table Flip Kaomoji",
    titleSegment: "Table Flip Kaomoji & Emoticon (╯°□°)╯︵ ┻━┻",
    description:
      "Table flip emoticon (╯°□°)╯︵ ┻━┻ and kaomoji to copy and paste: 65+ desk-flip reactions and put-it-back faces ┬─┬ノ( º _ ºノ) for chat, Discord, and comments.",
    intro:
      "Flip-the-table faces and the classic table flip emoticon (╯°□°)╯︵ ┻━┻ in one tap. Every face here is a version of the desk-flip gag: one arm up, table in the air.\n\nGrab a flip when words are not enough. For punches, open fight kaomoji; for soft sulks, try pout. Plain scowls, growls, and glares are on the angry kaomoji page. Whether you search table flip kaomoji or kaomoji table flip, the ┻━┻ faces are all here.",
    group: "browse",
    tags: ["tableflip", "table flip"],
    parentPath: "/angry-kaomoji",
    howTo: [
      "Pick how hard you want to flip: a quick one-handed flip or both arms sending the table flying.",
      "Copy the flip that matches your intensity, then paste into chat or a caption.",
      "For punches, try fight kaomoji instead; for a quiet sulk, try pout.",
    ],
    definition:
      "Table flip kaomoji capture the desk-flip gag in text: a figure raising arms and sending a table airborne. The pose is comic, not threatening. It signals \"I am done\" or \"this is unbelievable\" in a way that defuses tension with humor.",
    learnMore:
      "The ┻━┻ table is one of the most recognized pieces of kaomoji typography outside Japan. It spread through 4chan and Reddit in the late 2000s and became a fixture of gaming culture, where flipping a virtual table was the natural response to a bad match or a frustrating loss. The (╯°□°)╯︵ prefix adds the actor, making it a complete scene in one line.\n\nVariations tell a story. A table being set back down, ┬─┬ノ( º _ ºノ), is the calm reply to someone else's flip, a way to say \"let's put that back.\" Double flips with both arms raised read as maximum exasperation, and a flip with a tiny face or a sweat mark feels more tired than angry. In a group chat, a flip followed by a put-back reply makes a quick, friendly back-and-forth.\n\n## Where the table flip came from\n\nThe raised arms ╯ and ╰ appear in older Japanese kaomoji for cheering and waving. Adding a table turned the gesture into a comic tantrum, and it spread through forums and gaming chats.\n\nRead (╯°□°)╯︵ ┻━┻ left to right. The ╯ on the far left is the back arm, lifted up. The °□° face has wide eyes and a square open mouth, like a shout. The second ╯ is the front arm, pushing the table. The ︵ is the arc of the flip, and ┻━┻ is the table turned upside down, with its legs pointing up.\n\n## How to pair a flip with \"put the table back\"\n\nThe reply ┬─┬ノ( º _ ºノ) shows a calm person setting the table upright again. The ┬─┬ is the table on its legs, ノ is the reaching arm, and º _ º is a flat, patient face. Send it after someone flips a table to calm the mood or to joke that order is back. It also works as a reply to your own flip, as if you cooled down.\n\n| Situation | Send this | What it says |\n| --- | --- | --- |\n| A game loss with friends | (╯°□°)╯︵ ┻━┻ | Playful rage, not real anger |\n| Replying to a friend's flip | ┬─┬ノ( º _ ºノ) | Calm down, let's reset |\n| Maximum frustration | (ノಠ益ಠ)ノ彡┻━┻ | Both arms, table thrown hard |\n| Tired of the same problem | (ノToT)ノ︵ ┻━┻ | Weary, fed-up flip |\n| Flipping and fixing it yourself | (╯°□°)╯︵ ┻━┻ ... ┬─┬ノ( º _ ºノ) | Rant first, then calm down |\n\n## Table flip etiquette on Discord, Reddit, WhatsApp, and Roblox\n\nOn Discord, keep table flips for friends and casual gaming channels, not support tickets. On Reddit, people use them to react to absurd news or bad takes. WhatsApp family groups may not know the joke, so a softer face is safer. Roblox chat filters can block long symbol strings, so test the flip once.\n\n## Table flip chat examples\n\n- \"My internet dropped right before the final round (╯°□°)╯︵ ┻━┻\"\n- \"Relax, it's only a game ┬─┬ノ( º _ ºノ)\"\n- \"The printer jammed again, for the third time today (ノಠ益ಠ)ノ彡┻━┻\"\n- \"Fine, I'll redo the whole slide deck (╯°□°)╯︵ ┻━┻\"\n- \"Okay, deep breath, putting the table back ┬─┬ノ( º _ ºノ)\"",
    faqs: [
      {
        question: "What does ┬─┬ノ( º _ ºノ) mean?",
        answer: "It is the \"unflip\": someone calmly setting the table back on its legs. People send it in reply to a table flip to cool things down or to joke that order has been restored.",
      },
      {
        question: "What is a table flip kaomoji?",
        answer: "A classic desk-flip reaction face for when words are not enough. It says \"I give up\" or \"this is ridiculous\" in a funny, over-the-top way rather than real anger.",
      },
      {
        question: "Should I send a table flip or a regular angry face?",
        answer: "Open table flip when you want the flip gag specifically. Stay on angry kaomoji for the broader scowls and growls, or jump to fight kaomoji for punches.",
      },
      {
        question: "What does (╯°□°)╯︵ ┻━┻ mean?",
        answer: "The ╯ arm raises in frustration, the ︵ arc shows the table flying through the air, and ┻━┻ is the upturned table itself. Together they mime someone flipping their desk mid-rant.",
      },
      {
        question: "Can table flip kaomoji be used as a joke?",
        answer: "Yes, that is the main use. The desk flip reads as comic exaggeration rather than real anger, so it works in friendly chats, gaming servers, and group threads where mild frustration is relatable.",
      },
    ],
    related: [
      "/angry-kaomoji",
      "/fight-kaomoji",
      "/pout-kaomoji",
      "/kaomoji-generator",
    ],
  },
  {
    path: "/fight-kaomoji",
    label: "Fight",
    heading: "Fight Kaomoji",
    titleSegment: "Fight Kaomoji (ง •̀_•́)ง",
    description:
      "Fight kaomoji (ง •̀_•́)ง copy and paste: punching, hitting, and sparring faces with fists up, plus victory poses and duel faces for games and chat.",
    intro:
      "Punching, hitting, and sparring poses for fight-mode chat - tap to copy. These faces are moving: fists up, punches flying, ready to spar.\n\nUse them for playful trash talk, game nights, or \"bring it\" energy. For a flipped table, open table flip kaomoji; for a quiet sulk, try pout. Plain scowls and glares are on the angry kaomoji page.",
    group: "browse",
    tags: ["fight", "punch", "hit"],
    parentPath: "/angry-kaomoji",
    howTo: [
      "Pick the move: fists up and ready, a punch landing, or a full flurry of hits.",
      "Tap Copy so the fists and motion lines come along with the face.",
      "Send it as a friendly challenge before a game, or when someone says your favorite show is bad.",
    ],
    definition:
      "Fight kaomoji put a figure in motion: fists raised, a punch landing, or a sparring stance. They say \"bring it\" or \"I'm ready,\" which is a long way from sitting there quietly fuming.",
    learnMore:
      "Fight kaomoji lean on characters like ง, ᕦ, and ᕙ to build the raised-fist silhouette in plain text. These are among the most physically active kaomoji. Where most faces express a static emotion, a fight pose implies the next action. The forward body lean and raised arms read as challenge even without knowing the specific Unicode values involved, making them instantly legible as action and not just mood.\n\nReading a fight face: the arms do most of the talking. ง( •̀_•́ )ง is the classic boxer's guard, fists up and waiting; ᕦ(ò_óˇ)ᕤ flexes both biceps to show strength rather than attack. Faces with a trailing ε or ═ add a speed line, so the punch is already in motion. Choose a guard pose for \"come at me,\" a flex for \"I've got this,\" and a swinging punch for a mock knockout after a friendly roast.\n\n## Why fight kaomoji raise their fists\n\nThe raised-fist look comes from a few characters that happen to look like bent arms.\n\nง is the Thai letter ngo ngu (U+0E07). Its hooked shape looks like a clenched fist or a flexed forearm, which is why (ง'̀-'́)ง reads as a boxer with both fists up.\nᕙ and ᕗ are Canadian Aboriginal syllabics characters. They look like muscular arms and appear in flexing poses such as ᕙ(\\`ヮ´)ᕗ.\nᕦ and ᕤ play a similar role, often in ᕦ(ò_óˇ)ᕤ.\nε= or ミ marks behind a figure add speed, so the punch looks like it is already flying.\n\nThe eyes add attitude. Slanted eyes look determined. Wide eyes look fired up. A grin turns the fight into a joke.\n\n## Fight kaomoji in chat\n\nFight faces work best as playful challenges or motivation:\n\nBefore a game: \"rematch? I'm ready this time (ง'̀-'́)ง\"\nCheering yourself on: \"exam tomorrow, let's do this ᕦ(ò_óˇ)ᕤ\"\nFriendly roast: \"you said my playlist was bad? fight me (ง •̀_•́)ง\"\nTeam hype: \"final round, everyone focus ᕙ(⇀‸↼‶)ᕗ\"\n\nAdd words that make the joke clear. Without context, a fist pose can look more serious than you mean.\n\n## Rendering notes for Thai and syllabics arms\n\nThai ง is the character most likely to cause trouble. Some fonts outside Thailand, and some game fonts, do not include it. When it is missing, the fists become boxes and the pose falls apart.\n\nCanadian syllabics arms are also missing from a few older fonts. If a fight face fails, pick a pose with simpler arms, or use a face built from parentheses and slashes. For frustration without punches, see [angry kaomoji](/angry-kaomoji/). For the desk-flipping gag, go to [table flip kaomoji](/table-flip-kaomoji/). A sulky [pout kaomoji](/pout-kaomoji/) fits when you are annoyed but not ready to spar. To build your own stance, try the [kaomoji generator](/kaomoji-generator/).",
    faqs: [
      {
        question: "Can fight kaomoji mean motivation instead of conflict?",
        answer: "Often, yes. A flexing ᕦ(ò_óˇ)ᕤ is widely used for \"let's do this\" before an exam, a workout, or a hard task. The context around it decides whether it reads as a challenge or a pep talk.",
      },
      {
        question: "What makes fight kaomoji different from angry?",
        answer: "Fight faces lean into punches, hits, and sparring poses. An angry face is just mad; a fight face is doing something about it.",
      },
      {
        question: "When should I skip fight and open table flip instead?",
        answer: "Choose table flip for the desk-flip gag. Choose fight when you want motion and impact rather than a flipped table.",
      },
      {
        question: "Are fight kaomoji okay in casual chat?",
        answer: "In friendly or gaming contexts, yes. Punching and sparring faces land as playful challenge energy. In unfamiliar or formal threads, a softer angry face is less likely to be misread.",
      },
      {
        question: "What do fight kaomoji typically look like?",
        answer: "Common patterns include raised fists, forward-leaning stances, and sharp eyes. Arms built from characters like ง and ᕦ give the impression of muscle flexing or swinging for impact.",
      },
    ],
    related: [
      "/angry-kaomoji",
      "/table-flip-kaomoji",
      "/pout-kaomoji",
      "/kaomoji-generator",
    ],
  },
  {
    path: "/pout-kaomoji",
    label: "Pout",
    heading: "Pout Kaomoji",
    titleSegment: "Pout Kaomoji (￣ヘ￣)",
    description:
      "Pout kaomoji (￣ヘ￣) copy and paste: hmph, sulk, and mildly annoyed faces. Soft pushback when full rage would be too much.",
    intro:
      "Hmph, sulk, and mildly annoyed faces for soft pushback - tap to copy. Pouts, hmphs, and annoyed looks are all here together.\n\nChoose a pout when the attitude should stay light, like when a friend steals your fries. For real anger, hard scowls, and glares, go to angry kaomoji.",
    group: "browse",
    tags: ["pout", "hmph", "annoyed"],
    parentPath: "/angry-kaomoji",
    howTo: [
      "Look for puffed cheeks, crossed arms, or a side-eye.",
      "Tap Copy when you want attitude without real anger.",
      "Send it when someone eats the last slice, spoils the ending, or forgets to text back.",
    ],
    definition:
      "Pout kaomoji are sulky: crossed arms, tight mouths, or a side-eye that says \"I'm unimpressed\" without raising its voice. Think attitude with the volume turned down.",
    learnMore:
      "Pout kaomoji fill the emotional gap between happy and angry that most emoticon sets leave empty. The sulky face is petulant, not explosive. It signals displeasure at low volume so the receiver knows the sender is not genuinely upset. In Japanese internet culture the pout pose became a staple of playful banter, where showing attitude without heat is often the funnier and more socially precise move.\n\nPouting faces show mild annoyance rather than real anger. The key parts are puffed cheeks, often drawn with ε or 3, a pushed-out mouth like ３ or ‸, and eyes that look away or narrow. Cheek marks such as # or ╬ push the face closer to angry, so leave them out if you want the mood to stay playful. Pouts are popular for teasing, for complaining that a friend forgot to reply, or for pretending to sulk about a small loss, where the joke is that the hurt is not serious.",
    faqs: [
      {
        question: "Will a pout kaomoji upset someone who does not know me well?",
        answer: "It can. Without context, a pout may read as real irritation. With new contacts, add a light line such as just teasing, or pick a happy face instead.",
      },
      {
        question: "How is a pout kaomoji different from an angry one?",
        answer: "A pout like (｀ε´) or (・ε・) is a playful sulk with puffed cheeks. Angry faces add vein marks, clenched teeth, or flipped tables. Use pout when you want to tease, and angry when you mean real frustration.",
      },
      {
        question: "What is a pout kaomoji for?",
        answer: "Hmph, sulk, and mildly annoyed faces for soft pushback. Use pout when attitude should stay light and full rage would be too much.",
      },
      {
        question: "How is pout different from rage on this site?",
        answer: "A pout is sulky and soft, more \"hmph\" than \"I'm furious.\" Hard scowls, rage, and glares are on the angry page.",
      },
      {
        question: "When does a pout fit better than a scowl?",
        answer: "When you want attitude without heat. A pout signals mild displeasure or playful sulking; a scowl suggests real frustration. Pout lands lighter in friend chats and casual threads.",
      },
      {
        question: "Are pout kaomoji good for teasing or mock-annoyance?",
        answer: "Yes. The sulky face is a natural fit for playful arguments, pretend offense, or the classic \"I can't believe you\" reaction between friends who both know it's a joke.",
      },
    ],
    related: [
      "/angry-kaomoji",
      "/table-flip-kaomoji",
      "/fight-kaomoji",
      "/kaomoji-generator",
    ],
  },
  {
    path: "/kaomoji-copy-paste",
    label: "Copy and paste",
    heading: "Kaomoji Copy and Paste",
    titleSegment: "Kaomoji Copy and Paste (◕‿◕) 270+ Faces",
    description:
      "Kaomoji copy and paste: the most-used faces like ¯\\_(ツ)_/¯, (◕‿◕✿), and (╯°□°)╯︵ ┻━┻ on one fast page. One tap to copy, no account, phone or desktop.",
    intro:
      "Kaomoji copy and paste when you want a face fast: popular picks first, one tap to clipboard. If you would rather browse by mood (cute, happy, cat, star, and more), start on the home page.",
    group: "browse",
    howTo: [
      "Scan the list. Popular faces appear first, ranked by how often they are copied.",
      "Tap Copy once; the face string, including any spacing, goes to your clipboard.",
      "Paste into Discord, WhatsApp, Instagram, or any message field. No app or account needed.",
    ],
    definition:
      "This page is built for speed: the most popular faces up front, so you can grab one and paste it without browsing.",
    learnMore:
      "Use it when you already know you need a face fast. To browse by feeling instead, start from the home page or a mood page. One tap copies the string to your clipboard with spacing intact.",
    faqs: [
      {
        question: "How is Kaomoji Copy and Paste different from the home page?",
        answer: "The home page is for browsing, with mood tiles and popular faces. This page skips the browsing and puts the most-used faces right at the top.",
      },
      {
        question: "Do I need an account to copy faces?",
        answer: "No. Paste Kaomoji is free to use in the browser. Tap Copy once, then paste into your chat or caption. There is no signup wall on this library.",
      },
      {
        question: "Will copied kaomoji keep their spacing?",
        answer: "Yes for one-line faces. The copy action sends the exact characters shown, including spaces. Multiline stacks need a paste target that keeps line breaks.",
      },
      {
        question: "Can I copy kaomoji on both phone and desktop?",
        answer: "Yes. On desktop, tap Copy then Ctrl+V or Cmd+V. On phones, tap Copy, switch apps, then long-press and choose Paste. Keep the face in your clipboard until you paste.",
      },
      {
        question: "Why does a copied kaomoji sometimes look different after I paste it?",
        answer: "The face is the same text, but the app you paste into may use a different font. Rare symbols can look thinner, wider, or show as a box. If that happens, pick a face made from simpler characters.",
      },
      {
        question: "What about kaomojis copy and paste?",
        answer: "Same thing. Kaomojis is just the plural people often use. Use this grid for a fast mix, or open a mood page when you want only cute, happy, cat, or another theme.",
      },
      {
        question: "Where is cute kaomoji copy and paste?",
        answer: "Open the Cute Kaomoji page for kawaii and blush faces with the same one-tap copy. This page stays the general grab list when you do not need a specific mood filter.",
      },
    ],
    related: ["/cute-kaomoji", "/happy-kaomoji", "/japanese-emoticons", "/text-faces"],
  },
  {
    path: "/japanese-emoticons",
    label: "Japanese",
    heading: "Japanese Emoticons",
    titleSegment: "Japanese Emoticons & Kaomoji (^_^)",
    description:
      "Japanese emoticons (Japanese emoji text faces) to copy and paste: thousands of upright kaomoji like (^_^), (＾▽＾), and (´・ω・`) built from punctuation and kana.",
    intro:
      "Classic Japanese emoticon construction (cute Japanese emoticons included) from punctuation, kana, and symbols - ready to copy. These are the faces that started it all in Japan. ASCII shrugs and Lenny faces are on the text faces page.",
    group: "browse",
    category: "japanese",
    howTo: [
      "Look for the eye style that fits your mood: round, crescent, kana-accented, or bracket-framed.",
      "Tap Copy to grab the full character string including any kana, brackets, or arm characters.",
      "Paste into your message; if a rare glyph shows as a box, pick a simpler face from the same grid.",
    ],
    definition:
      "Japanese emoticons (kaomoji) are usually read upright, with eyes doing most of the emotional work. This page focuses on that classic construction rather than Western sideways smiles or single emoji pictographs.",
    learnMore:
      "Punctuation, kana, and symbols combine into faces that stay editable text. If a rare glyph shows as a box, your device font is missing that code point. Try a simpler face from the same grid; stacked multi-line art also appears on mood pages such as cute when it fits the category.\n\nJapanese emoticons differ from Western ones mainly in orientation. Instead of turning your head sideways to read :-), you see the face upright, with emotion focused in the eyes. Full-width characters, katakana, and symbols from Japanese keyboard sets give designers a wide range of shapes, which is why these faces can show subtle moods like embarrassment or quiet relief that sideways smileys struggle to express.",
    faqs: [
      {
        question: "Do I need a Japanese keyboard to type these emoticons?",
        answer:
          "No. Copying from this page is enough, since the characters are standard Unicode. A Japanese input method can help if you want to build your own faces from scratch.",
      },
      {
        question: "Can I type Japanese emoticons on my keyboard?",
        answer: "Some, like (^_^), use plain keyboard emoticons characters. Faces with kana or rare symbols are easier to copy here; Windows also has a kaomoji panel under Win + .",
      },
      {
        question: "What are Japanese emoticons?",
        answer: "Japanese emoticons are text faces built from punctuation and symbols, typically read the right way up. They are the same family many people call kaomoji, distinct from sideways Western smiles like :-).",
      },
      {
        question: "How should I read a Japanese emoticon?",
        answer: "Read it upright, the way you read a short line of chat. Eyes sit in the middle; arms or cheeks often sit on the sides. You do not need to tilt your head the way classic Western emoticons ask you to.",
      },
      {
        question: "Why do some Japanese faces need special fonts?",
        answer: "Some faces use less-common Unicode symbols. If your phone or browser font lacks those glyphs, you may see empty boxes. Pick a face built from more common punctuation, or paste into an app with broader Unicode coverage.",
      },
      {
        question: "Is this page the same as text faces?",
        answer: "No. This page sticks to classic Japanese-style faces. Shrug, Lenny, and other Western-style text faces are on the text faces page.",
      },
    ],
    related: ["/text-faces", "/cute-kaomoji", "/kaomoji-copy-paste"],
  },
  {
    path: "/text-faces",
    label: "Text faces",
    heading: "Text Faces",
    titleSegment: "Text Faces Copy and Paste ಠ_ಠ Unicode Faces",
    description:
      "Text faces to copy and paste for texting: smiley face text, cute faces, and Unicode classics like ಠ_ಠ that go beyond Japanese kaomoji.",
    intro:
      "Unicode and ASCII faces for texting, such as smiley face text, cute text faces, and disapproval ಠ_ಠ, with one-tap copy. Looking for one famous face? The shrug ¯\\_(ツ)_/¯ and the Lenny face ( ͡° ͜ʖ ͡°) each have a dedicated page with every variation.",
    group: "browse",
    category: "text-faces",
    howTo: [
      "Scan for the Western-style expression you want: shrug, Lenny, disapproval, or a compact ASCII face.",
      "Tap Copy once to get the exact character string on your clipboard.",
      "Paste into chat or a bio; these faces use common characters that paste cleanly on all devices.",
    ],
    definition:
      "Text faces here mean Western-leaning ASCII and unicode expressions (shrug, Lenny, disapproval, and similar sideways or compact smiles), not classic upright japanese kaomoji built from kana.",
    learnMore:
      "The shrug face became a Western internet landmark in the 2010s through wide sharing on Reddit and Twitter. Unlike traditional kaomoji, which read upright and use Japanese punctuation, most text faces here are rotated 90 degrees or built from common keyboard characters on Western layouts. The ツ character at the center of the shrug is borrowed from Japanese katakana, making it a natural meeting point of both traditions.\n\nText faces cover every style built from typed characters, from simple sideways smileys to detailed upright kaomoji and Lenny-style faces. Their main advantage over picture emoji is consistency: a typed face keeps its shape across apps instead of being redrawn by each platform. That makes them handy in usernames, code comments, plain-text email, and anywhere images are not allowed.\n\n## Anatomy of the best-known text faces\n\nText faces borrow characters from many scripts, and each famous face has a recognizable core.\n\nಠ_ಠ is the disapproval stare. Both eyes are ಠ, the Kannada letter ttha (U+0CA0), and the underscore is a flat, unimpressed mouth. Doubling the eye makes the glare feel steady and judgmental.\n( ͡° ͜ʖ ͡°) is the Lenny face. The ͡ marks are combining double inverted breves (U+0361) laid over the degree signs, which gives the eyes their raised, suggestive look. The ʖ is a Latin letter that acts as the tongue or smirk.\n¯\\_(ツ)_/¯ is the shrug. The macrons ¯ are the palms, the backslash and underscore form the arms, and ツ is katakana tsu used as a smile.\nಠ╭╮ಠ puts raised brow shapes between the eyes for a skeptical look.\n\n## Text faces in everyday messages\n\nThese faces fit plain conversation because they are short and familiar:\n\nDisapproval at a bad joke: \"you really said that in the group chat ಠ_ಠ\"\nPlayful teasing: \"I saw you eat the last slice ( ͡° ͜ʖ ͡°)\"\nGiving up on a plan: \"the tickets sold out ¯\\_(ツ)_/¯\"\nDeadpan reply: \"sure, and I run a bakery on the moon :|\"\n\nSideways faces like :) and :( still work, especially in SMS. They are quick to type, but upright faces carry more detail in the eyes.\n\n## Typing and rendering notes\n\nMost text faces use common punctuation, so they paste cleanly in SMS, WhatsApp, Discord, and email. The weak spots are specific characters. Kannada ಠ can be missing on older devices, and combining marks like ͡ can sit slightly off on some fonts. The shrug's backslash can disappear in Markdown apps.\n\nIf a face looks wrong, choose a simpler version with the same mood. A plain -_- works when ಠ_ಠ shows boxes. For keyboard shortcuts and built-in pickers, read [how to type kaomoji](/guides/how-to-type-kaomoji/). Upright Japanese faces built from kana are on [Japanese emoticons](/japanese-emoticons/). Western smileys and typed classics are collected on [emoticons](/emoticons/), and the full shrug family is on [shrug kaomoji](/shrug-kaomoji/).",
    faqs: [
      {
        question: "Will text faces look the same on every device?",
        answer:
          "Mostly, yes, because they use ordinary Unicode characters. Rare symbols may show as empty boxes on older systems, so simpler faces are the safer choice when you are unsure what the reader uses.",
      },
      {
        question: "Can I use these faces in texting and text messages?",
        answer: "Yes. These text message faces are plain characters, so they paste into SMS, iMessage, WhatsApp, and Discord. For smiley face text or cute text faces, tap Copy and paste. No emoji keyboard needed.",
      },
      {
        question: "What counts as a text face here?",
        answer: "ASCII and unicode expressions such as shrug, Lenny, and disapproval. They are character faces, but this page leans Western-style catalogs rather than classic Japanese kaomoji construction.",
      },
      {
        question: "Where are the Lenny face and the shrug?",
        answer: "Both have dedicated pages with every variation: Lenny Face for ( ͡° ͜ʖ ͡°) and Shrug Kaomoji for ¯\\_(ツ)_/¯. A few also appear in this grid because they are text faces.",
      },
      {
        question: "When should I open Japanese emoticons instead?",
        answer: "Open Japanese emoticons when you want kana-and-punctuation kaomoji read upright. Stay here for shrug, Lenny, disapproval, and similar ASCII-leaning faces.",
      },
      {
        question: "How do I copy the shrug face ¯\\_(ツ)_/¯?",
        answer: "Tap Copy next to any shrug face on this page. The backslash in ¯\\_(ツ)_/¯ can break when typed manually, but grabbing it from this grid keeps every character intact.",
      },
    ],
    related: ["/lenny-face", "/shrug-kaomoji", "/emoticons", "/japanese-emoticons", "/kaomoji-copy-paste"],
  },
  {
    path: "/kaomoji-generator",
    label: "Generator",
    heading: "Kaomoji Generator",
    titleSegment: "Kaomoji Generator: Make a Face (´∀｀)",
    description:
      "Free kaomoji generator: pick eyes, mouth, and arms, preview your custom face live, then copy it. Or browse mood categories for ready-made kaomoji lists.",
    intro:
      "How to make kaomoji: make or remix a custom face in your browser: pick arms, eyes, mouth, and optional extras, preview live, then copy. This page is for building and remixing faces, not browsing a ready-made grid. When you want curated lists instead of a builder, use the category links in the header.",
    group: "browse",
    howTo: [
      "Pick left arm, eyes, mouth, and right arm from the curated sets.",
      "Add an optional extra if you want ears, blush, or sweat marks.",
      "Copy the preview, or hit Randomize for a quick surprise face.",
    ],
    definition:
      "Pick parts or start from a preset, and you end up with a face nobody else sent today. If you make one you love, save it in your notes app so it is ready next time.",
    learnMore:
      "Kaomoji are built from three zones: the outer bracket pair sets the face shape, the eye characters carry the dominant mood, and the mouth in the center lands the expression. Arms and extras outside the brackets are optional but change the reading dramatically: the same neutral face becomes excited, bowing, or dancing with one appended character. Understanding these zones makes it faster to remix any existing face into something new.\n\nA good way to start is to pick the mood first, then the eyes. Eyes carry most of the expression, so choose those before adding a mouth, arms, or extras. Brackets such as ( ), ʕ ʔ, or ᕦ ᕤ change the overall shape, and small details like blush marks or a sparkle can shift the same face from neutral to cute. Keep generated faces short if you plan to use them in usernames or bios, since long strings may be trimmed.\n\n## How the kaomoji generator combines each part\n\nThe kaomoji generator builds a face in layers. It starts with a core of left eye, mouth, and right eye, then wraps that core in round brackets. After that it adds a left arm before the opening bracket, a right arm after the closing bracket, and one optional extra at the very end. So the default picks, left arm ╰, eyes ◕ and ◕, mouth ‿, and right arm ╯, come out as ╰(◕‿◕)╯.\n\nLeft eye and right eye: the eyes carry most of the mood. Round ◕ eyes look friendly, ¬ eyes look sly, ಠ eyes look unimpressed, T eyes look teary, and ★ eyes look excited.\nMouth: ‿ is a gentle smile, ω is a cat-like grin, □ is an open shout, Д is shock, 益 is anger, and ︵ is a frown.\nArms: ╰ and ╯ raise both hands, ᕙ and ᕗ flex, ヽ and ﾉ wave, and づ reaches out for a hug.\nExtra: ✧ adds a sparkle, 汗 adds a sweat drop, ✿ adds a flower, and ´ or ｀ adds a blush or stress mark. There is no separate cheeks row.\n\n## Tips for keeping custom kaomoji readable on phones\n\nPhone screens are narrow, and chat bubbles wrap long lines. A custom face of about 6 to 14 characters usually stays on one line. Long faces with many arms, tails, and extras can break across two lines, and the face stops looking like a face.\n\nKeep the two eyes balanced. Matching eyes, or a deliberate pair like ≧ and ≦, read clearly. Two unrelated eyes can look like a glitch.\nUse one extra at most for chat. A single ✧ or 汗 adds flavor. Several marks around one face make it harder to read at a glance.\nGo easy on rare combining marks. Stacked accents above or below a letter can overlap on some phones, especially inside small text.\n\n## Where custom faces show up cleanly\n\nMost custom faces paste cleanly into Discord, WhatsApp, Instagram bios, iMessage, and Android messages. These apps use modern system fonts that cover common symbols such as ◕, ‿, ω, ╯, and ✧.\n\nProblems usually come from less common characters. Kannada ಠ, Thai ง, and some phonetic letters are missing from older fonts or from custom fonts inside games. When a font has no drawing for a character, it shows an empty box, often called tofu. Roblox is stricter than most apps, because its chat filter can also replace unusual symbol runs with ###. For that platform, short keyboard faces work better, and the [Roblox kaomoji](/roblox-kaomoji/) page lists ones that rarely get filtered.\n\nIf a part turns into a box, change only that part. Replace ಠ with •, or ง with a simpler arm, and copy again. The guide to [kaomoji fonts and display problems](/guides/kaomoji-font-and-display/) explains why boxes appear and which character sets are safest.\n\n## Saving, editing, and organizing your favorite faces\n\nThe builder does not have its own save button, so you keep favorites yourself. Every face you copy on this site lands in the Recently copied strip in your browser.\n\nFor faces you want to keep, paste them into a notes app. A simple list works well:\n\nChat reactions: ╰(◕‿◕)╯, (╯°□°)╯︵ ┻━┻\nBio decorations: (◕‿◕)✧, (•ω•)✿\nReplies for friends: (¬‿¬), (ಠ益ಠ)\n\nTo edit a saved face, paste it into a text field and change one character at a time. You can also rebuild it in the generator by choosing the same eyes, mouth, and arms. If you want to understand why certain parts fit certain moods, the guide on [how to make kaomoji](/guides/how-to-make-kaomoji/) walks through the choices step by step. For soft ready-made faces, browse [cute kaomoji](/cute-kaomoji/). When you would rather pick a ready-made classic, [text faces](/text-faces/) has Western-style favorites like ಠ_ಠ and the shrug.",
    faqs: [
      {
        question: "Can I use kaomoji I make here anywhere?",
        answer: "Yes. Generated faces are ordinary Unicode text, so you can paste them into chats, bios, and posts. If a part shows as an empty box on another device, swap it for a more common character.",
      },
      {
        question: "What does the kaomoji generator do?",
        answer: "It helps you build or remix a text face from parts (eyes, mouth, arms) or presets so you can make something that is not only from a static list.",
      },
      {
        question: "Is a generated face different from browsing categories?",
        answer: "Categories are ready-made grids for fast paste. The generator is for custom combinations when no listed face matches the exact vibe you want.",
      },
      {
        question: "Can I save faces I make?",
        answer: "Copy them into a notes app or pin them in your chat’s favorites if the app supports it. Treat the clipboard as temporary unless you store the string yourself.",
      },
      {
        question: "Will every generated combination look good?",
        answer: "Not always. Odd eye and mouth pairs can look broken. Tweak one part at a time, then copy when the face reads clearly at a glance.",
      },
      {
        question: "How do I make a kaomoji?",
        answer: "Pick eyes and a mouth that read clearly together, then add arms, blush, or sweat if you want motion. Use the builder above to preview live and copy, or browse mood categories when a ready-made face is enough.",
      },
      {
        question: "How do I type a kaomoji on my keyboard?",
        answer: "Type punctuation and symbols in order. Parentheses, carets, and unicode marks are common. Copying from a grid is faster when a face uses rare characters your layout hides. On mobile, copy here then paste into chat.",
      },
    ],
    related: ["/angry-kaomoji", "/cute-kaomoji", "/text-faces"],
  },

  {
    path: "/heart-kaomoji",
    label: "Heart",
    heading: "Heart Kaomoji",
    titleSegment: "Heart Kaomoji (♡‿♡) Copy and Paste Faces",
    description:
      "Heart kaomoji to copy and paste, like (◍•ᴗ•◍)❤, for crushes, partners, and warm thank-yous. Small hearts for friends, full heart eyes for someone special.",
    intro:
      "These faces are about affection, not just cuteness. Grab one with hearts woven in when you mean love, a crush, or a warm thank-you. For adorable without the romance, try cute kaomoji; for a bashful blush, try shy kaomoji. Every kaomoji heart face here, from one tiny ♡ to hearts kaomoji with several, copies as plain text.",
    group: "browse",
    tags: ["heart", "love", "kiss", "hug"],
    faceGroups: [
      { id: "eyes", heading: "Heart-eyes kaomoji", glyphs: ["♡ω♡", "♥ω♥", "♡∀♡", "♡▽♡", "♥‿♥", "♡ᴗ♡", "♥_♥"] },
      { id: "sending", heading: "Sending a heart", glyphs: ["っ♡", "っ♥", "♡⃛", "♡ﾟ", "⌒♡", "～♡", "~♡"] },
      { id: "hands", heading: "Heart hands & holding hearts", glyphs: ["♡づ", "(♡", "♡)", "ʚ♡ɞ", "🫶"] },
      { id: "big", heading: "Big heart kaomoji ♥", glyphs: ["♥", "❤", "💕", "💗", "💞"] },
    ],
    howTo: [
      "Choose how much heart you mean: a small ♡ for a thank-you, or full heart eyes for someone special.",
      "Tap Copy. Heart symbols copy with the face, so nothing goes missing.",
      "Paste into your chat, then add your own words around it if you need context.",
    ],
    definition:
      "Affection shows up as hearts woven into poses, not only a single heart glyph. Choose lighter mixes for friends and fuller swoons when the relationship already supports that tone.",
    learnMore:
      "The ♡ heart glyph in kaomoji is borrowed from its original use as a decorative typography mark in Japanese print and then in digital culture. When placed in the eyes it shifts the entire reading of a face from neutral to devoted. Japanese internet culture developed dozens of heart-eye configurations, each placing ♡ at a slightly different position or paired with different mouth marks to calibrate the exact warmth level conveyed.\n\nHearts change meaning with placement. A ♡ held between the arms reads as offering affection, hearts used as eyes suggest a crush or admiration, and a trail of small hearts floating away hints at swooning. The outline ♡ tends to look softer and friendlier, while the filled ♥ reads as stronger and more romantic, so choose the glyph that matches your relationship.",
    faqs: [
      {
        question: "Is a heart kaomoji always romantic?",
        answer:
          "No. Many people use soft heart faces to thank friends or show appreciation. Context and the surrounding words decide whether it reads as friendly warmth or romance.",
      },
      {
        question: "What are heart kaomoji for?",
        answer:
          "They add affection, crush energy, or warm thanks without sending a sticker pack. Use them for love notes, friend appreciation, or soft reactions.",
      },
      {
        question: "What are love kaomoji?",
        answer:
          "Love kaomoji are affection-first text faces, often with hearts in the eyes, cheeks, or pose. This page groups them with heart kaomoji so you can copy romantic or warm faces without mixing them into a general happy grid.",
      },
      {
        question: "Heart kaomoji vs the ❤️ emoji?",
        answer:
          "The emoji is one picture glyph. Heart kaomoji weave hearts into a full face or pose, so the reaction feels more expressive and still copies as text.",
      },
      {
        question: "Can these read as too romantic?",
        answer:
          "Some can. For friendship, choose lighter blush-and-heart mixes; save full swoon faces for partners or clearly playful threads.",
      },
      {
        question: "Which heart kaomoji is best for a crush?",
        answer:
          "Something soft that does not shout, like (〃▽〃)♡ or (◍•ᴗ•◍)❤. A blush says \"I like you\" without the full heart-eyes swoon, which is easier to send early on.",
      },
    ],
    related: ["/shy-kaomoji", "/cute-kaomoji", "/happy-kaomoji", "/hug-kaomoji", "/kiss-kaomoji", "/heart-emoji"],
  },
  {
    path: "/shy-kaomoji",
    label: "Shy",
    heading: "Shy Kaomoji",
    titleSegment: "Shy Kaomoji (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
    description:
      "Shy and blushing kaomoji (⁄ ⁄•⁄ω⁄•⁄ ⁄) to copy and paste: blush, bashful, and flustered faces for when a big smile feels too bold.",
    intro:
      "Shy faces are for hesitation and blush, not loud cute energy. Use this grid after compliments, nervous hellos, or gentle \"I'm flustered\" beats, and look for blush marks like 〃 or ⁄ ⁄ when you want red cheeks. For warm, adorable faces try cute; for open affection, try heart. These are the quiet, bashful ones: the kaomoji shy people reach for when a compliment lands.",
    group: "browse",
    tags: ["shy", "blush", "embarrassed"],
    howTo: [
      "Pick a face with blush, peeking eyes, or a tiny mouth that feels nervous, not shouty.",
      "Tap Copy. Blush marks are separate characters, so copying keeps them in place.",
      "Paste into the chat; if the face looks empty, try a simpler shy face from the same grid.",
    ],
    definition:
      "Expect bashful cues like sweat, peeking eyes, and small mouths. They signal nerves or blush more than pure happiness.",
    learnMore:
      "Shy kaomoji often feature the >//< squint, which compresses the eyes into a horizontal line and signals tension rather than happiness. The sweat drop mark, borrowed from manga where it appears outside a character's head to show embarrassment, crossed into kaomoji in the early 2000s. It adds context that a closed eye alone cannot: the difference between sleepy contentment and nervous self-consciousness in a single small mark.\n\nShy faces are built from blush marks and turned-away eyes. Slashes like ⁄⁄ or // on the cheeks show blushing, while eyes looking down or to the side, such as (⁄ ⁄•⁄ω⁄•⁄ ⁄), show that the face cannot quite meet your gaze. Hands raised to cover the face, often drawn with brackets or ノ, add a sense of hiding. Small mouths keep the mood quiet. These parts let shy faces show embarrassment, bashfulness, or flustered thanks without saying it directly.\n\nA shy face is a natural reply to a compliment, a sweet message, or being caught out in a small mistake. It softens the moment and shows you noticed the kind words. In public comments, a mild blush face reads as modest; in private messages, a face hiding behind its hands can read as flirty, so pick the level that suits who you are talking to.",
    faqs: [
      {
        question: "Can I use a shy kaomoji to say sorry for a small mistake?",
        answer: "Yes. A blushing face like (〃＞＿＜;〃) after a short apology softens it and shows mild embarrassment. For a bigger mistake, a sincere sentence matters more than the face.",
      },
      {
        question: "What kaomoji should I send after getting a compliment?",
        answer: "A blushing face like (⁄ ⁄>⁄ ▽ ⁄<⁄ ⁄) or (〃▽〃) works well. It shows you are pleased and a little embarrassed. Add a short thank you so the reply does not read as dodging the compliment.",
      },
      {
        question: "When does a shy kaomoji fit better than a smile?",
        answer:
          "When you want soft, awkward, or bashful energy: after a compliment, a nervous hello, or a \"thanks, I'm blushing\" beat.",
      },
      {
        question: "What usually marks a shy face?",
        answer:
          "Covered eyes, sweat drops, tiny mouths, sideways glances, or blush markers. The mood is quiet, not loud celebration.",
      },
      {
        question: "Are shy faces only for romance?",
        answer:
          "No. They also work for social nerves, polite embarrassment, or gentle refusals that should not sound cold.",
      },
      {
        question: "How is shy different from cute on this site?",
        answer:
          "Cute aims for adorable warmth. Shy aims for hesitation and blush. They overlap, but a shy face is bashful first and pretty second.",
      },
      {
        question: "Where are embarrassed kaomoji?",
        answer:
          "On this page. Embarrassed faces share the blush marks, covered eyes, and small mouths of shy faces, so they are tagged and collected together here.",
      },
    ],
    related: ["/heart-kaomoji", "/cute-kaomoji", "/happy-kaomoji", "/nervous-kaomoji"],
  },
  {
    path: "/bunny-kaomoji",
    label: "Bunny",
    heading: "Bunny Kaomoji",
    titleSegment: "Bunny Kaomoji (•ㅅ•) Copy and Paste Rabbit",
    description:
      "Bunny kaomoji to copy and paste: long-eared rabbit text faces for soft replies, Easter messages, and anyone who loves rabbits. Works in any chat or bio.",
    intro:
      "Bunny and rabbit text faces, all with long ears. Use them for soft, springy, animal-cute energy, Easter messages, or anyone who just really likes rabbits. Bears and dogs have their own pages. Every kaomoji bunny face here copies with its ears lined up.",
    group: "browse",
    tags: ["bunny", "rabbit"],
    howTo: [
      "Pick a bunny face with the ear style you like.",
      "Tap Copy. Bunny ears are built from slashes and brackets, so copying keeps them lined up.",
      "Paste into chat and add a short line if the face alone needs context.",
    ],
    definition:
      "Long ears are the giveaway, usually with soft eyes and small, gentle poses. Pick one when you want something animal-cute rather than a human smile.",
    learnMore:
      "Bunny kaomoji follow the same character logic as cat kaomoji but position the ear marks differently. Where cat ears sit inside the face brackets, rabbit ears are taller and built from characters that extend vertically above the head. The softness of the bunny face also draws from kawaii character design, where round soft features signal harmlessness and warmth, a combination that makes rabbit faces naturally suitable for affectionate chat moments.\n\nBunny faces stand out because of their ears. Upright ears are often drawn with parentheses or slashes above or beside the face, as in the stacked (\\_/) style on multiline art, or with characters like ∩ and ⊂ on single lines. The face itself usually has a small nose made from ・ or x and round eyes such as ･ or ●. Multiline bunnies are the most recognizable, but they need a field that keeps line breaks; single-line bunnies such as ᕱ⑅ᕱ are safer for usernames and short replies.\n\nBunny kaomoji work well for spring posts, Easter greetings, pet updates, and soft cute replies where a cat or bear face would feel too familiar. Many people also use a bunny as a signature mark at the end of messages. If you do that, pick one compact single-line bunny and use it consistently, so friends recognize it as yours rather than as part of the sentence.\n\nWhen a multiline bunny breaks apart after pasting, the app probably trimmed spaces or merged lines. Paste it into a notes app first to check, and try a version with fewer leading spaces, since some apps remove spaces at the start of a line.",
    faqs: [
      {
        question: "Why does my multiline bunny kaomoji fall apart when I paste it?",
        answer: "Many chat apps trim leading spaces or join lines, which shifts the ears away from the face. Use a single-line bunny for those apps, or paste into a field that keeps line breaks, such as a notes app or a long bio.",
      },
      {
        question: "What counts as a bunny kaomoji?",
        answer:
          "Faces that read as a rabbit: ear marks, round soft eyes, or classic bunny mouth shapes built from text characters.",
      },
      {
        question: "Are rabbit and bunny kaomoji different?",
        answer:
          "No. People use both words for the same long-eared faces, so they are all on this page together.",
      },
      {
        question: "How is bunny different from cute kaomoji?",
        answer:
          "Cute is mostly human soft smiles. Bunny is animal-shaped, with ears and rabbit cues as the main point.",
      },
      {
        question: "Will bunny faces paste on mobile?",
        answer:
          "Yes for most apps. If a rare symbol shows as a box, pick a simpler bunny from the same grid.",
      },
    ],
    related: ["/animal-kaomoji", 
      "/dog-kaomoji",
      "/bear-kaomoji",
      "/cat-kaomoji",
      "/cute-kaomoji",
    ],
  },
  {
    path: "/dog-kaomoji",
    label: "Dog",
    heading: "Dog Kaomoji",
    titleSegment: "Dog Kaomoji (U・x・U)",
    description:
      "Dog kaomoji and puppy-style text faces ready to copy. Browse loyal, playful pup looks and paste them into any chat.",
    intro:
      "Dog and puppy text faces, with floppy ears and happy snouts. Grab a pup when you want pet energy, a good-boy compliment, or a reaction to someone's dog photo. Bears and bunnies have their own pages.",
    group: "browse",
    tags: ["dog", "puppy"],
    howTo: [
      "Look for floppy ears or a little snout.",
      "Tap Copy. The ears are part of the face, so copy the whole thing.",
      "Paste it under a dog photo, in a pet-sitting update, or as a reply to \"who's a good boy?\"",
    ],
    definition:
      "Look for floppy ears, little snouts, and wagging poses. These are for dog lovers, pet photos, and anyone who deserves a good-boy compliment.",
    learnMore:
      "Dog kaomoji borrow the U and w characters for their rounded snout shapes, using the natural curve of those glyphs to suggest a muzzle without explicit nose marks. The loyalty association of dogs in Japanese popular culture made them a natural fit for affectionate or playful text expressions. Dog faces pair naturally with heart and happy content because the animal mood skews warmly positive and the visual cues read as friendly on sight.\n\nMost dog faces are built around a few recognizable parts: floppy ears made from characters like U or ∪ on either side of the face, a small ᴥ or ω snout, and sometimes a wagging tail drawn with ~ or ฅ paws. Ears are the quickest tell; once you spot them, the face reads as a dog rather than a generic cute animal. Pick a face with paws up for begging or excitement, and a calm snout-only face for a simple friendly reaction.\n\n## Ears, snouts, and paws in dog kaomoji\n\nDog kaomoji are recognized by their ears first.\n\nU on both sides, as in U・x・U or U^ｪ^U, looks like floppy ears hanging beside the head. ∪ can play the same role.\nฅ is the Thai letter kho khai (U+0E05). It looks like a small paw with toes, so faces ending in ฅ feel like a dog lifting a paw.\nᴥ is the rounded snout shared with bears. ω makes a softer, smaller muzzle.\nA trailing ~ can suggest a wagging tail.\n\nThe classic U ´ᴥ\\` U puts a small snout between floppy ears. Change the eyes to ^ and the dog looks happy. Droopy eyes make a sad puppy.\n\n## Dog kaomoji in messages\n\nDog faces suit pet photos, playful loyalty, and cheerful hellos:\n\nReplying to a dog photo: \"who's a good boy? U ´ᴥ\\` U\"\nAsking for a walk: \"walkies? ฅ^•ﻌ•^ฅ\"\nHappy greeting: \"you're home! U^ｪ^U\"\nBegging for a treat: \"one more snack please ∪･ω･∪\"\n\nIn Chinese chats, a dog face can also mark a joke, the 狗头 habit. In English chats, readers usually just see a cute pup.\n\n## Rendering notes for dog glyphs\n\nU, ∪, ω, and ᴥ are common and usually render well. ฅ is less reliable because it comes from the Thai block. If a paw turns into a box, choose a dog with U ears and no ฅ.\n\nTest a dog face before putting it in a username, since some apps reject unusual characters. Playful pups also pair well with [cute kaomoji](/cute-kaomoji/). For round-eared animal faces, see [bear kaomoji](/bear-kaomoji/). Pointed-ear faces live on [cat kaomoji](/cat-kaomoji/), and long-eared ones on [bunny kaomoji](/bunny-kaomoji/).",
    faqs: [
      {
        question: "How can I tell a dog kaomoji from a cat or bear face?",
        answer: "Look at the ears and snout. Dogs usually have drooping ears on the sides, like U・ᴥ・U. Cats tend to have pointed ears on top (ΦωΦ or =^･ω･^=), and bears often use round ʕ ʔ brackets.",
      },
      {
        question: "What makes a dog kaomoji different from a cute face?",
        answer:
          "Dog faces use pet cues like ears, snouts, or paw-like arms. Cute faces are usually human soft expressions without a clear animal shape.",
      },
      {
        question: "Are there puppy kaomoji too?",
        answer:
          "Yes, they are on this page with the grown-up dogs. Puppy faces usually look smaller and rounder, with big eyes.",
      },
      {
        question: "Are dog kaomoji only for pet talk?",
        answer:
          "No. People also send them for loyalty jokes, \"good boy\" teasing, or playful check-ins.",
      },
      {
        question: "Can I use these in usernames?",
        answer:
          "Often, if the platform allows special characters. Test paste once before saving a bio or display name.",
      },
      {
        question: "What is the 狗头 dog head kaomoji?",
        answer:
          "狗头 (gǒu tóu, \"dog head\") is a Chinese internet habit of adding a dog face to show a remark is a joke or sarcasm. Any dog face here, such as (U・x・U), can play that role.",
      },
    ],
    related: ["/animal-kaomoji", 
      "/bunny-kaomoji",
      "/bear-kaomoji",
      "/cat-kaomoji",
      "/cute-kaomoji",
    ],
  },
  {
    path: "/shocked-kaomoji",
    label: "Shocked",
    heading: "Shocked Kaomoji",
    titleSegment: "Shocked Kaomoji (°□°)",
    description:
      "Shocked kaomoji for wide-eyed surprise and sudden reactions. Copy stunned text faces and paste them when words feel too slow.",
    intro:
      "Shock and stun reactions: wide eyes, open mouths, and \"wait, what\" energy. Surprised faces are here too, so any shock kaomoji you need is one tap away. Confused is for puzzled tilts; smug is knowing; cute and happy are warmer moods, not gasp faces.",
    group: "browse",
    tags: ["shocked", "surprised"],
    howTo: [
      "Choose a face whose eyes and mouth look stunned, not merely confused.",
      "Tap Copy. The bigger gasps use rare characters, so copying is safer than typing them.",
      "Paste into the chat right when the reaction lands.",
    ],
    definition:
      "Wide eyes and open mouths do the work here. Match the size of the face to the news, from a small blink to a full cartoon gasp.",
    learnMore:
      "Shock kaomoji typically exaggerate the mouth opening, a wide O shape that signals a sudden intake of breath. The eye-widening cue borrows from manga panel conventions, where pupils shrink or eyes go circular to signal a jolt. Short one-line shocked faces read faster than complex multi-character ones in a busy chat thread.\n\nThe eyes carry most of the shock. Round eyes like ° or ⊙ show a sudden gasp, and the mouth adds intensity: a small o is quiet surprise, while □ or 口 is a full open-mouthed scream. Hands on the cheeks, written with characters like ノ or ﾉ, turn it into a dramatic reaction. Scale the face to the news: a small gasp for a plot twist in a show, a big scream for a real bombshell from a friend.\n\nShock is easiest to show with an open mouth, typically ロ, □, or Д, combined with wide circular eyes like ⊙ or ○. Hands thrown up beside the face or exclamation marks add to the jolt. A dropped jaw stretched across several characters exaggerates the surprise for comedy. Pick a restrained version for mild news and a dramatic one for genuine plot twists.",
    faqs: [
      {
        question: "What does the Д mouth mean in shocked faces?",
        answer:
          "Д is a Cyrillic letter whose shape looks like a wide, gaping mouth. It shows strong surprise or frustration and appears in many dramatic reaction faces.",
      },
      {
        question: "Which shocked kaomoji works for good news?",
        answer: "Pick a gasp with sparkles or open hands, which reads as delighted surprise. Faces with sweat marks or trembling lines lean more toward alarm, so save them for bad or awkward news.",
      },
      {
        question: "When should I send a shocked kaomoji?",
        answer:
          "Use one for sudden news, plot twists, or playful overreactions when a plain \"wow\" feels flat.",
      },
      {
        question: "What is the difference between shocked and surprised kaomoji?",
        answer:
          "Surprised is the lighter version: raised eyebrows and a small o mouth. Shocked goes bigger, with wide eyes, open mouths, and sometimes hands on the face. Both are on this page.",
      },
      {
        question: "How is shocked different from confused?",
        answer:
          "Shocked is a jolt. Confused is uncertainty or a head-tilt \"I don't get it\" feel without the gasp.",
      },
      {
        question: "Do big shocked faces break in SMS?",
        answer:
          "Usually not. If spacing looks odd, pick a shorter one-line shocked face from the grid.",
      },
      {
        question: "Is a shock kaomoji the same as a shocked kaomoji?",
        answer:
          "Yes. Shock, shocked, and surprised searches all land here. Wide eyes like (°□°) and open mouths like Д are the shared signal.",
      },
    ],
    related: ["/confused-kaomoji", "/scared-kaomoji", "/smug-kaomoji", "/sad-kaomoji", "/crying-kaomoji"],
  },
  {
    path: "/smug-kaomoji",
    label: "Smug",
    heading: "Smug Kaomoji",
    titleSegment: "Smug Kaomoji (￣ω￣)",
    description:
      "Smug kaomoji for knowing smiles and playful swagger. Copy confident text faces when you want a teasing \"told you so\" vibe.",
    intro:
      "Smug is confidence with a wink: closed or half-lidded eyes, satisfied mouths, and light teasing energy. It is not happy cheer, not cute softness, and not shy blush. Use this grid when you want swagger without tipping into angry or mean.",
    group: "browse",
    tags: ["smug"],
    howTo: [
      "Pick a face that looks satisfied or teasing, not loudly joyful.",
      "Tap Copy so the smirk and every side mark paste intact.",
      "Paste and add a short line if the tease needs a softener.",
    ],
    definition:
      "Knowing smiles and a bit of swagger. Use them when you were right all along, or when you want to tease someone without being mean.",
    learnMore:
      "Smug kaomoji emerged from the reaction-face tradition of Japanese forums where a single expressive character could end a debate better than a paragraph. The narrow lidded eye, often a dash or a squint, signals self-satisfaction in a way that round open eyes never could. Reading the room matters: a smug face lands as teasing between friends and lands sharp in unfamiliar threads.\n\nSmug faces are built from half-closed eyes and a small sideways smile. ￣ー￣ uses flat bars as lidded eyes, ¬‿¬ uses side-eye marks, and adding ┐ ┌ arms as in ┐(￣ー￣)┌ turns smugness into a 'told you so' shrug. Good moments for a smug face: winning a friendly bet, guessing a plot twist, beating a friend's game score, or being right about the restaurant. Pair it with a short line like 'called it' so the meaning is clear. Avoid smug faces after a real argument or when someone has made a mistake at work, where they feel like gloating rather than teasing.\n\nSmugness depends on asymmetry and narrowed eyes. Glyphs like ¬ ¬ or a sideways glance made with ¯ create that self-satisfied squint, and a small upturned mouth such as ‿ finishes the look. Some versions add a hand on the chin or sunglasses for extra swagger. Because the expression teases, it lands best with friends who already know your sense of humor.",
    faqs: [
      {
        question: "How do I keep a smug face from sounding arrogant?",
        answer:
          "Use it after a light joke or a harmless win, and keep the surrounding text playful. In disagreements or with people you barely know, it can feel dismissive, so save it for friendly banter.",
      },
      {
        question: "What does a smug kaomoji signal?",
        answer:
          "Playful superiority or \"I knew it\" energy. In friendly chats it reads as teasing; in tense threads it can feel sharp, so match the room.",
      },
      {
        question: "Smug vs happy kaomoji?",
        answer:
          "Happy is open and bright. Smug is cooler and self-satisfied, often with narrower eyes or a smirk shape.",
      },
      {
        question: "Can smug faces seem rude?",
        answer:
          "They can. Soften with words, or switch to cute/happy if the chat is sensitive.",
      },
      {
        question: "Are these good for memes and replies?",
        answer:
          "Yes. Short smug faces work well as one-tap reactions under a winning take or lucky outcome.",
      },
    ],
    related: ["/confused-kaomoji", "/happy-kaomoji", "/sleepy-kaomoji", "/shy-kaomoji", "/wink-kaomoji", "/lenny-face"],
  },
  {
    path: "/sleepy-kaomoji",
    label: "Sleepy",
    heading: "Sleepy Kaomoji",
    titleSegment: "Sleepy & Tired Kaomoji (￣ρ￣) to Copy",
    description:
      "Sleepy and tired kaomoji (￣ρ￣) to copy and paste: 240+ drowsy eyes, yawns, and exhausted text faces for late-night chats when you are running on empty.",
    intro:
      "Sleepy and tired kaomoji for drowsy eyes, yawns, and half-asleep replies. This is low-energy mood, not sad, not shy blush, and not cute bounce. Reach for it when you mean \"I'm fading,\" not \"I'm adorable.\"",
    group: "browse",
    tags: ["sleepy", "tired"],
    howTo: [
      "Choose a face with closed or heavy eyes, z's, or a yawn mouth.",
      "Tap Copy, including any zzz or 💤 after the face.",
      "Paste into your goodnight or \"brb sleeping\" message.",
    ],
    definition:
      "Heavy lids, yawns, and little zzz's. Send them at bedtime, after a long day, or when you are about to fall asleep mid-conversation.",
    learnMore:
      "Sleepy kaomoji use a simple visual trick: the eyes close from a wide-open position to a droop or a flat line, signaling fatigue through reduced alertness. Z characters reinforce the yawn signal in English-language chat. Drooped mouths and narrowed eyes carry the same meaning in the original Japanese faces where Z marks were less common.\n\nSleepy faces fit plenty of real moments: saying goodnight, admitting to a 3 a.m. study session, signing off after a long shift, or replying to an early-morning message. A soft (－_－) zzZ says you are drifting off, and a yawning face suits a meeting that ran too long. Japanese sleepy faces often add ｽﾔｧ (suyaa), the sound of peaceful sleep, or ﾈﾑｲ (nemui), meaning sleepy. For goodnight messages to family or a partner, pair a sleepy face with 🌙 or 💤 so the message reads as warm rather than bored.\n\nSleepiness is drawn mostly through the eyes. Flat lines like － － or ＿ ＿ show heavy lids, while a trailing ｚＺ or zzz tells the reader the character has already nodded off. A small open mouth hints at a yawn. Picking between half-awake and fully asleep matters: the first works as a tired \"still here,\" and the second says you are signing off for the night.",
    faqs: [
      {
        question: "Which sleepy face is best for saying good night?",
        answer:
          "Choose one with zZ marks or a pillow cue, since it clearly means you are going to bed. A half-lidded face without those marks reads more like you are tired but still chatting.",
      },
      {
        question: "Is there a difference between sleepy and tired kaomoji?",
        answer:
          "A little. Sleepy faces are drifting off, often with closed eyes and a zzz. Tired faces are still awake but drained. People use the words interchangeably, so both are on this page.",
      },
      {
        question: "Can I use sleepy faces for boredom?",
        answer:
          "Sometimes, if the face reads checked-out. For true boredom without sleep cues, a milder neutral or confused face may fit better.",
      },
      {
        question: "Will zzz characters paste everywhere?",
        answer:
          "Most chats keep them. If z's vanish, pick a sleepy face that uses only eyes and mouth.",
      },
      {
        question: "How is sleepy different from shy?",
        answer:
          "Shy is bashful and blushy. Sleepy is exhausted or dozy, with no need for social nerves.",
      },
    ],
    related: [
      "/confused-kaomoji",
      "/sad-kaomoji",
      "/shy-kaomoji",
      "/smug-kaomoji",
    ],
  },
  {
    path: "/confused-kaomoji",
    label: "Confused",
    heading: "Confused Kaomoji",
    titleSegment: "Confused Kaomoji (・・？)",
    description:
      "Confused kaomoji for puzzled looks and \"huh?\" moments. Copy tilted text faces when you need a soft question without a long reply.",
    intro:
      "Confused faces are all about uncertainty: tilted heads, question marks, and blank stares that mean \"I don't follow.\" It is not shock (that is the shocked page), not smug knowing, and not shy blush. Use it for clarifying beats and gentle bewilderment.",
    group: "browse",
    tags: ["confused"],
    howTo: [
      "Pick a face that looks puzzled rather than scared or angry.",
      "Tap Copy. The question marks and tilted brackets are part of the face.",
      "Paste as a standalone reaction or before your clarifying question.",
    ],
    definition:
      "Puzzled eyes, head tilts, and question marks. They say \"wait, what do you mean?\" rather than a shocked gasp.",
    learnMore:
      "Confusion in kaomoji is often signaled by a tilted head (achieved by leaning the whole face with character spacing) or a question mark placed outside the brackets. The head-tilt cue is intuitive cross-culturally because the physical gesture of tilting one's head when puzzled appears across many human cultures and translates directly into text.\n\nDifferent confused faces suit different moments. A face with a single trailing ? works as a light \"huh?\" after a vague message. Faces with a sweat mark mix confusion with awkwardness, which helps when you missed something you probably should have caught. Blank dot-eyed stares, like (・・?), suit deadpan humor when someone says something strange on purpose.\n\nLook closely at the mouth when choosing a puzzled face. A flat line such as ー or a small ω keeps the expression calm, while an open ロ edges toward alarm. Eyes matter too: matching dots read as blank, but one raised brow drawn with ¬ or a lopsided pair of glyphs suggests skeptical squinting. Mixing those parts lets you dial confusion from mild curiosity to full bafflement without adding a single word.",
    faqs: [
      {
        question: "Why do some confused faces put the question mark inside the brackets?",
        answer:
          "Placing ? inside the face makes it feel like a thought bubble the character is holding, which reads softer and more inward. A question mark trailing outside the brackets feels more like a spoken \"huh?\" aimed at the other person.",
      },
      {
        question: "Can a confused kaomoji come across as rude?",
        answer: "Rarely, but a blank stare after a sincere explanation can feel dismissive. When someone is trying to help, pair the face with a short line about what you did not follow so it reads as curiosity, not mockery.",
      },
      {
        question: "When is confused better than shocked?",
        answer:
          "When you are unsure or lost, not startled. Shocked is a jolt; confused is \"please explain.\"",
      },
      {
        question: "Do confused kaomoji work in work chats?",
        answer:
          "Mild ones can, as a polite \"I'm not following.\" Skip overly dramatic spirals in formal threads.",
      },
      {
        question: "Can these replace asking a question?",
        answer:
          "They help as a tone marker, but a short written question still clears things up faster when stakes are high.",
      },
      {
        question: "Confused vs smug?",
        answer:
          "Confused admits you do not know. Smug signals you do, with a tease.",
      },
    ],
    related: ["/shocked-kaomoji", "/smug-kaomoji", "/sleepy-kaomoji", "/sad-kaomoji", "/thinking-kaomoji"],
  },
  {
    path: "/bear-kaomoji",
    label: "Bear",
    heading: "Bear Kaomoji",
    titleSegment: "Bear Kaomoji & Emoticon ʕ•ᴥ•ʔ to Copy",
    description:
      "Bear emoticon ʕ•ᴥ•ʔ and bear kaomoji to copy and paste: 150+ round-eared text bears, from classic ʕ•ᴥ•ʔ to sleepy ʕ-ᴥ-ʔ and grumpy bears for chat and bios.",
    intro:
      "The classic ʕ•ᴥ•ʔ bear emoticon is one of the most recognizable kaomoji online. Rounded bracket ears and the centered ᴥ snout make every bear kaomoji here easy to spot, from sleepy droops to grumpy bears. Cat and dog have their own pages; soft human smiles belong on cute.",
    group: "browse",
    tags: ["bear"],
    faceGroups: [
      { id: "hug", heading: "Hugging bear kaomoji", glyphs: ["っ", "づ", "⊂", "つ"] },
      { id: "love", heading: "Bear kaomoji with hearts", glyphs: ["♡", "♥", "❤"] },
      { id: "wave", heading: "Waving bear kaomoji", glyphs: ["ﾉ", "ノ", "/", "ﾞ"] },
      { id: "sad", heading: "Sad bear kaomoji", glyphs: [";", "╥", "ᐡ•̥", "´_", "T"] },
      { id: "classic", heading: "Classic teddy bear ʕ•ᴥ•ʔ", glyphs: ["ʕ•ᴥ•ʔ", "ʕ •ᴥ•ʔ", "ʕ·ᴥ·ʔ", "ᵔᴥᵔ"] },
    ],
    howTo: [
      "Choose your bear: the classic neutral ʕ•ᴥ•ʔ, a scowl for mock-grumpy moments, or a sleepy ʕ-ᴥ-ʔ droop.",
      "Tap Copy. The bracket ears and ᴥ snout are multi-character, so copy them as a unit.",
      "Paste into chat; add a word after a space if you want the bear to \"say\" something.",
    ],
    definition:
      "Bear kaomoji are built around the ʕ  ʔ bracket ears and the ᴥ snout character, a combination specific to bear faces. Sleepy variants droop the eyes to ʕ-ᴥ-ʔ; angry ones sharpen the features. All read as bear, not a generic cute human smile.",
    learnMore:
      "The ʕ character was not designed as a bear ear, but its curved bracket shape reads exactly as one. The ᴥ character was similarly repurposed to function as a distinctive animal snout. Their combination became one of the most copied kaomoji on English-language platforms, spreading from early Japanese image boards to Tumblr and Reddit in the late 2000s, a rare example of a kaomoji that gained more traction outside Japan than within it.\n\n## How a bear kaomoji is built\n\nA bear kaomoji has two signature parts. The ears are ʕ and ʔ, two phonetic letters from the IPA block: ʕ is U+0295 and ʔ is U+0294. They curve inward like round ears on each side of the head. Between the eyes sits ᴥ, U+1D25, a small rounded snout. Take away the ᴥ and the face could be any animal. Put it back and it reads as a bear straight away.\n\nThe eyes set the mood around that snout. Dot eyes in ʕ•ᴥ•ʔ look calm and curious. Closed eyes in ʕ-ᴥ-ʔ look sleepy. Angled brows make a grumpy bear, and teary eyes make a sad one. Arms come from outside the ears: ʕっ•ᴥ•ʔっ reaches out for a hug, and a raised ノ gives a waving bear.\n\n## Bear kaomoji in real messages\n\nThe bear who is just happy to be here ʕ•ᴥ•ʔ: \"guess who finished the whole pizza ʕ•ᴥ•ʔ\"\nA bear hug after bad news ʕっ•ᴥ•ʔっ: \"rough day? sending a bear hug ʕっ•ᴥ•ʔっ\"\nA sleepy bear at midnight ʕ-ᴥ-ʔ: \"ok I'm done, going to hibernate ʕ-ᴥ-ʔ\"\nA proud bear after a small win: \"passed my driving test!! ʕ•̀ᴥ•́ʔっ\"\n\nShort captions work well too. For a cuddly greeting to a partner or close friend, pair a hugging bear with a line from [hug kaomoji](/hug-kaomoji/).\n\n## How bear glyphs render on different devices\n\nThe ʕ, ʔ, and ᴥ characters are part of standard Unicode, and current iPhone, Android, Windows, and Mac fonts include them. Older Android phones and some game fonts are less reliable. When a glyph is missing, the ears or snout turn into an empty box and the bear loses its shape.\n\nIf that happens, check the ears first. A box where ʕ should be is the most common failure. Pick a simpler bear from the grid, or send the face to yourself before using it in a bio. The guide to [kaomoji fonts and display](/guides/kaomoji-font-and-display/) explains which characters fail most often.\n\nBears sit next to other animals on this site. Floppy-eared pups live on [dog kaomoji](/dog-kaomoji/), and the full animal lineup is on [animal kaomoji](/animal-kaomoji/).",
    faqs: [
      {
        question: "What is the most famous bear kaomoji?",
        answer:
          "ʕ•ᴥ•ʔ is the classic. The rounded bracket ears and centered ᴥ snout are the universal shorthand for bear in text culture. It has been in use since the early 2000s on Japanese internet forums.",
      },
      {
        question: "What does ʕ•ᴥ•ʔ mean?",
        answer:
          "The outer ʕ ʔ brackets form the rounded bear ears. The centered ᴥ character is a snout mark used specifically for dogs and bears in kaomoji. The dot eyes • on each side give the face its soft, neutral expression.",
      },
      {
        question: "How is bear different from bunny or dog?",
        answer:
          "Bunny faces use pointed above-head ear marks. Dog faces use floppy lines. Bear faces use ʕ ʔ side brackets and the ᴥ snout. The silhouette is different enough that they are never confused.",
      },
      {
        question: "Can bear kaomoji paste on all devices?",
        answer:
          "Yes. The ʕ ʔ brackets and ᴥ snout are standard Unicode supported on iOS, Android, and most chat apps. If a variant with rare characters shows a box, pick one of the simpler bears in the grid.",
      },
    ],
    related: ["/animal-kaomoji", 
      "/bunny-kaomoji",
      "/dog-kaomoji",
      "/cat-kaomoji",
      "/cute-kaomoji",
    ],
  },
  {
    path: "/hug-kaomoji",
    label: "Hug",
    heading: "Hug Kaomoji",
    titleSegment: "Hug Kaomoji & Hug Emoticon (づ｡◕‿‿◕｡)づ",
    description:
      "Hug emoticon (づ｡◕‿‿◕｡)づ and hug kaomoji to copy and paste: 190+ open-arm hugs, gentle pats, and big squeezes for comfort, welcomes, and warm replies.",
    intro:
      "Warm embrace poses and the classic (づ｡◕‿‿◕｡)づ hug emoticon for when words are not enough. Tap to copy any hug kaomoji for comfort, celebration, and big welcomes.",
    group: "browse",
    tags: ["hug"],
    howTo: [
      "Pick a hug face that matches the intensity: gentle pat or full bear hug.",
      "Tap Copy so the arms and all stay intact on your clipboard.",
      "Paste into your message as a warm standalone gesture.",
    ],
    definition:
      "Hug kaomoji are all arms: つ and づ reach out from the sides of the face to wrap around someone. They feel warmer than a heart because they are actually doing something.",
    learnMore:
      "Hug kaomoji use the づ and ⊂ characters as outstretched arms, a natural fit because both characters already curve in the direction of reaching forward. The gesture covers a range of emotional registers from a comforting shoulder-squeeze to a full enthusiastic embrace. Posting a hug face is one of the few kaomoji gestures that sends a clear physical action to the reader rather than simply expressing an emotion.\n\nA hug face is defined by its arms. Characters like っ, ⊂, ⊃, and ヽ curve around the face or reach toward the right side, as if pulling someone in. Arms reaching to the right, such as (っ´▽`)っ, read as offering a hug to the person you are messaging, while arms wrapped on both sides, like ⊂(・ω・*⊂), read as a hug already happening. Adding a heart or sparkle after the arms makes the hug feel celebratory; a plain face with arms feels more like quiet comfort. That small difference helps you choose between cheering someone on and simply being there for them.",
    faqs: [
      {
        question: "Can I send a hug kaomoji to someone far away?",
        answer: "Yes. Long-distance hugs are one of the most common uses. A face with arms reaching right, like (っ´▽`)っ, reads as sending the hug across the chat to them.",
      },
      {
        question: "Which hug kaomoji is best for comforting someone?",
        answer: "Pick a soft face with gentle eyes and arms, such as (っ´ω`)っ or (づ｡◕‿‿◕｡)づ, without extra sparkles. It reads as calm support. Pair it with one short sentence, like a note that you are around if they want to talk.",
      },
      {
        question: "When should I send a hug kaomoji?",
        answer: "For comfort after bad news, celebration hugs, hello after a long time, or any moment where a written hug would make someone smile.",
      },
      {
        question: "Is hug different from heart kaomoji?",
        answer: "Heart kaomoji broadly covers affection. Hug kaomoji specifically feature the embrace pose, with arms reaching out, as the central expression.",
      },
      {
        question: "Are hugging kaomoji good for friend chats?",
        answer: "Yes. Hug faces read warmly and platonically in most contexts, making them great for close friends and family chats.",
      },
      {
        question: "Will hug faces paste in WhatsApp?",
        answer: "Yes. Most hug kaomoji use standard Unicode characters that paste fine in WhatsApp, Telegram, and other major chat apps.",
      },
    ],
    related: ["/heart-kaomoji", "/love-kaomoji", "/shy-kaomoji", "/bowing-kaomoji"],
  },
  {
    path: "/waving-kaomoji",
    label: "Waving",
    heading: "Waving Kaomoji",
    titleSegment: "Waving Kaomoji ﾟ(｡◕‿◕｡)ﾟ",
    description:
      "Waving kaomoji copy and paste: hello, goodbye, and waving text faces. One-tap copy for a friendly wave in any chat.",
    intro:
      "Friendly waves for hellos, goodbyes, and casual check-ins. Tap to copy. Waving kaomoji are the text-face equivalent of a cheerful wave across the room; every kaomoji waving face here copies as plain text.",
    group: "browse",
    tags: ["waving", "wave"],
    howTo: [
      "Pick a wave face that fits the moment: casual hello, cheerful goodbye, or enthusiastic cheer.",
      "Tap Copy to grab the face with its arm characters intact.",
      "Paste into your opening or closing message for a friendly, visible wave.",
    ],
    definition:
      "Waving kaomoji have an arm up, usually ノ or ﾉ, for hello, goodbye, or \"over here!\" They range from a small polite wave to a big two-armed goodbye.",
    learnMore:
      "Waving kaomoji are culturally versatile because the wave gesture reads the same way in almost every language: it is a hello, a goodbye, or a friendly acknowledgment. The ﾉ character became the most widely used wave arm in kaomoji because its diagonal line naturally suggests a raised hand. A simple face with a single ﾉ needs no decoding because the gesture is self-explanatory across cultural contexts without any Japanese internet knowledge.\n\nThe arm placement shows the direction of the wave. A raised arm on the right, such as (^_^)/, is a typical hello, and an arm on the left, \\(^_^), reads the same way when the face sits at the start of a line. Faces with both arms up look more like cheering than a wave. For a goodbye, try a wave with closed or teary eyes; for a quick check-in, a small single-arm wave keeps it light.\n\n## The arms that make a waving kaomoji\n\nA wave is mostly about the arm. The most common waving arm is ﾉ, the halfwidth katakana no (U+FF89). Its short diagonal stroke looks like a raised forearm. The fullwidth ノ (U+30CE) is a longer version of the same stroke. On the other side, ヽ (U+30FD) and the backslash \\\\ lean the opposite way.\n\nヾ is a katakana iteration mark with a small dash, and that dash reads as motion, like a hand mid-wave. Faces such as ヾ(＾∇＾) feel more energetic than a still ノ. Small marks like ﾟ beside the head can look like a sparkle or a sweat drop, depending on the face.\n\n## Hello and goodbye waves in chat\n\nA wave works best at the start or end of a message:\n\nStarting a chat after a while: \"(・ω・)ﾉ hey, are you free this weekend?\"\nGreeting a group: \"morning everyone ヾ(•ω•\\`)o\"\nSaying goodbye for the night: \"heading to bed, see you tomorrow (^_^)/~~\"\nWelcoming a new member: \"welcome to the server! (｡◕‿◕｡)ﾉ*:･ﾟ\"\n\nPut the wave before a hello and after a goodbye. That order matches how people gesture in person, and it keeps the message easy to scan.\n\n## Platform notes for waving arms\n\nThe katakana arms ﾉ, ノ, ヽ, and ヾ are standard Japanese characters. Modern phones and computers include them, so waves usually render well on iOS, Android, Windows, and Mac. Problems are rare, but a custom font in a game or an older device can miss halfwidth katakana.\n\nBackslash arms need care in Discord, Slack, and Reddit, because Markdown treats \\\\ as an escape character. If the arm vanishes, use a katakana arm instead, or wrap the face in backticks. A wave with a thumbs up also works as a warm welcome, and [thumbs up kaomoji](/thumbs-up-kaomoji/) has those poses. For other cheerful greetings, browse [happy kaomoji](/happy-kaomoji/), and for upbeat hellos try [excited kaomoji](/excited-kaomoji/). If you want to build your own waving pose, the [kaomoji generator](/kaomoji-generator/) lets you pick the arms yourself.",
    faqs: [
      {
        question: "Can I use a waving kaomoji to start a conversation?",
        answer: "Yes. A small wave before your first message, like (・ω・)ﾉ hi!, makes an opening line feel friendly and less abrupt, especially when messaging someone after a long gap.",
      },
      {
        question: "When should I use a waving kaomoji?",
        answer: "For greetings, farewells, or casual check-ins when a written hello feels flat. A wave face makes the warmth visible.",
      },
      {
        question: "Is waving the same as happy kaomoji?",
        answer: "Happy covers cheers and positive energy broadly. Waving is specific to the greeting or farewell pose: arms up, friendly motion toward someone.",
      },
      {
        question: "Can waving kaomoji work as a goodbye?",
        answer: "Yes. Hello and goodbye waves share this page since the arm pose reads the same way in either direction.",
      },
      {
        question: "Do wave arms copy correctly?",
        answer: "Most wave poses use standard characters that paste fine. If arms drop a character, pick a simpler waving face from the grid.",
      },
    ],
    related: ["/happy-kaomoji", "/excited-kaomoji", "/smile-kaomoji", "/thumbs-up-kaomoji", "/giggling-kaomoji"],
  },
  {
    path: "/thinking-kaomoji",
    label: "Thinking",
    heading: "Thinking Kaomoji",
    titleSegment: "Thinking Kaomoji (◔_◔)",
    description:
      "Thinking kaomoji to copy and paste: hand-on-chin, eyes-up, and \"hmm\" faces for working out a question, making plans, or stalling before you reply.",
    intro:
      "Pondering faces and deep-thought expressions for when you need to show the gears turning. Tap to copy. Thinking kaomoji cover curiosity, contemplation, and the universal \"hmm\".",
    group: "browse",
    tags: ["thinking"],
    howTo: [
      "Pick a face that reads pensive or curious, not blank or confused.",
      "Tap Copy. Hand-on-chin faces use a small arm character, so copy the face whole.",
      "Send it when you need a minute, like when someone asks where you want to eat.",
    ],
    definition:
      "Thinking kaomoji look up, look sideways, or rest a hand on the chin. Use them when you are still working something out, or to show you are taking a question seriously.",
    learnMore:
      "Thinking kaomoji borrowed the hand-to-chin gesture from Japanese manga, where a tilted head and upward glance signal a character deep in thought. The pose translates well to text because a slightly asymmetric eye, one larger or more open than the other, creates the impression of looking off to one side. Even a two-character difference in the eyes shifts the face from blank to pensive, making the mood readable at a glance.\n\nEye direction is the main signal. Eyes glancing up or to the side, such as (¬‿¬) or ( ˘･з･), suggest someone recalling or weighing options; a hand under the chin, often built with ┐ or ε, mirrors the classic thinker's pose. A sweat drop changes it to \"I'm thinking, but this is hard.\" Send a thinking face when you need a moment before answering, so the other person knows a real reply is on the way.\n\n## How thinking kaomoji show the gears turning\n\nThinking faces use small shifts in the eyes and a hand near the chin.\n\n¬‿¬ uses ¬, the not sign (U+00AC), as a flat, half-lidded eye. With a calm ‿ mouth, it looks like someone weighing an idea with a raised brow.\n( ˘･з･) uses ･, the halfwidth katakana middle dot, for small eyes, and з, a Cyrillic letter, as a pursed, thoughtful mouth. It reads as quiet pondering.\n(◔_◔) uses ◔, a circle with the upper right filled, so the eyes seem to glance upward.\n(・_・)ノ and similar faces add ヾ or a small hand shape near the cheek to suggest a hand on the chin.\n\nA question mark, a dot trail, or a sweat drop can change the tone. A sweat drop turns calm thinking into \"this is harder than I expected.\"\n\n## Thinking kaomoji in real conversations\n\nUse a thinking face when you want to show that a reply is coming:\n\nBuying time before a decision: \"hmm, pizza or sushi? (¬‿¬)\"\nConsidering a friend's idea: \"that could work, let me check the dates ( ˘･з･)\"\nPlayful doubt: \"you finished the whole series in one night? (◔_◔)\"\nThinking out loud in a work chat: \"reviewing the draft now, back soon (・_・)\"\n\nKeep it light in serious threads. A thinking face can look sarcastic if the message is already tense.\n\n## Rendering notes for thinking faces\n\nMost thinking glyphs are common. The not sign ¬, middle dot ･, and ◔ appear in standard fonts. The Cyrillic з is widely supported too. Rare decorative marks around the face are more likely to fail.\n\nIf a thinking face shows a box, switch to (・_・) or (◔_◔). For puzzled faces where the person does not understand, see [confused kaomoji](/confused-kaomoji/). If the pause comes from worry rather than thought, [nervous kaomoji](/nervous-kaomoji/) fits better. For planning a reply with care, a calm face from [smile kaomoji](/smile-kaomoji/) can follow once you decide. You can also remix eyes and mouths in the [kaomoji generator](/kaomoji-generator/).",
    faqs: [
      {
        question: "Can a thinking kaomoji show doubt or skepticism?",
        answer: "Yes. A thinking face with narrowed eyes or a side glance often reads as \"hmm, I'm not so sure,\" which is a gentle way to question a claim without sounding confrontational.",
      },
      {
        question: "When should I use a thinking kaomoji?",
        answer: "When you are genuinely processing something, stalling playfully, or signaling \"let me think about this\" in chat. It softens a pause in conversation.",
      },
      {
        question: "How is thinking different from confused kaomoji?",
        answer: "Thinking signals active deliberation: the gears are turning. Confused signals \"I don't understand\": the gears are stuck.",
      },
      {
        question: "Are thinking faces good for work chats?",
        answer: "Yes. A mild thinking face is a neutral, professional way to signal you are considering a response rather than ignoring a message.",
      },
      {
        question: "Will thinking kaomoji paste on all devices?",
        answer: "Most thinking poses use common Unicode characters. Pick simpler faces if a rare glyph shows as a box.",
      },
    ],
    related: ["/confused-kaomoji", "/nervous-kaomoji", "/smug-kaomoji", "/shy-kaomoji"],
  },
  {
    path: "/dance-kaomoji",
    label: "Dance",
    heading: "Dance & Music Kaomoji",
    titleSegment: "Dance & Music Kaomoji ♪(┌・。・)┌",
    description:
      "Dance and music kaomoji to copy and paste: grooving ♪(┌・。・)┌, spinning, and ♫ musical note faces for good news, playlists, or a song you cannot stop playing.",
    intro:
      "Grooving, spinning, singing into a mic, and ♪ music note faces for good news, a playlist share, or the song you have had on repeat all week. Dancing kaomoji included. Tap any face to copy it.",
    group: "browse",
    tags: ["dance", "music"],
    faceGroups: [
      { id: "music", heading: "Music note kaomoji ♪ ♫", glyphs: ["♪", "♫", "♬", "♩", "🎶"] },
      { id: "singing", heading: "Singing & karaoke mic kaomoji ρ(^o^)♪", glyphs: ["θ～", "θ~", "～θ", "ρ(", "ρ（"] },
      { id: "groove", heading: "Left & right groove", glyphs: ["┌(", "┐(", "┏(", "┗(", "~("] },
      { id: "cool", heading: "Cool sunglasses dancer", glyphs: ["⌐■", "▀̿"] },
    ],
    howTo: [
      "Pick a small shuffle, a musical ♪ face, or a full party move.",
      "Tap Copy. Try sending two or three in a row so they look like they are dancing.",
      "Paste as your reaction to good news, a party invite, or a song you love.",
    ],
    definition:
      "Dance and music kaomoji are faces caught mid-move, with arms swapping sides and ♪ or ♫ notes floating around them. Send a few in a row and they almost look animated.",
    learnMore:
      "Dance kaomoji capture motion through asymmetric arm placement and musical note characters like ♪ placed outside the face frame. The ♪ glyph is an unusually efficient shorthand. It signals music and movement in a single character, turning a static face into one that clearly reads as grooving. Adding a second ♫ mark intensifies the musical energy further.\n\nDance faces are built from moving arms on both sides: ┏(＾0＾)┛ and ┗(＾0＾)┓ are the same dancer mid-move, and sending them one after another looks like a little routine. ヾ(⌐■_■)ノ♪ adds sunglasses for a cooler dancer, while ~(˘▾˘~) and (~˘▾˘)~ sway side to side. Use them for good news, weekend plans, payday, a favorite song coming on, or the end of exams. Pair them with 🎶 or 🪩 for a party mood. Because dance faces are energetic, they fit friends and group chats better than formal messages.\n\nDancing faces suggest motion with arm positions and repeated marks. Swapping between ┌ and ┐ or alternating ノ and ヽ implies a rhythm, while ♪ and ♫ notes set the beat. Some creators send two or three frames in a row so the character appears to move. These faces suit celebrations, good news, and moments when a plain smile feels too still.",
    faqs: [
      {
        question: "How can I make a dancing kaomoji look animated?",
        answer:
          "Send two versions with mirrored arms in quick succession, or place them side by side on one line. The shift between poses gives a simple illusion of movement.",
      },
      {
        question: "When should I use a dance or music kaomoji?",
        answer: "For celebration, party invites, sharing a playlist, when a favorite song hits, or any moment where the mood calls for movement.",
      },
      {
        question: "What is the music kaomoji with ♪ notes?",
        answer: "Faces like ♪(┌・。・)┌, ヾ(⌐■_■)ノ♪, and (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧♪ pair a happy or dancing pose with Unicode eighth notes (♪, ♫) to show singing, listening to music, or grooving.",
      },
      {
        question: "Are dance and excited kaomoji different?",
        answer: "Similar energy, but dance focuses on the movement pose: spinning and grooving. Excited is broader high-energy enthusiasm without the dance-specific motion.",
      },
      {
        question: "Can I use dance faces in group chats?",
        answer: "Yes. Dance and party reactions are universally understood and usually land well in celebration threads.",
      },
      {
        question: "Is dancing kaomoji the same as dance kaomoji?",
        answer:
          "Yes. Dancing kaomoji and dance kaomoji mean the same moving, musical faces, so both searches are covered by this page.",
      },
    ],
    related: ["/excited-kaomoji", "/happy-kaomoji", "/running-kaomoji", "/giggling-kaomoji"],
  },
  {
    path: "/fish-kaomoji",
    label: "Fish",
    heading: "Fish Kaomoji",
    titleSegment: "Fish Kaomoji ><(((°>",
    description:
      "Fish kaomoji ><(((°> to copy and paste: little text fish, fish faces, and ocean scenes for fishing jokes, aquarium trips, and random replies.",
    intro:
      "Fishy faces and aquatic text art for fishing jokes, aquarium fans, and anyone who loves a good ><(((°>, tap to copy. Fish kaomoji are a niche favorite in kaomoji culture.",
    group: "browse",
    tags: ["fish"],
    howTo: [
      "Pick a classic ><(((°> fish, a fish face, or a whole little school.",
      "Tap Copy. The brackets and arrows have to stay in order, so copying beats typing.",
      "Paste it for fishing trips, aquarium photos, or a reply that makes no sense on purpose.",
    ],
    definition:
      "The classic text fish is ><(((°>: the brackets are its body and the > at the front is its nose. There are fish faces and little schools of fish too, for when a reply should be a bit random.",
    learnMore:
      "The ><(((°> fish shape is one of the earliest kaomoji to spread widely in Western internet culture, appearing on IRC and early forums in the 1990s before most Western users had encountered Japanese-style text faces. Its purely pictographic nature (it represents an object, not a mood) makes it accessible without any knowledge of kaomoji grammar.\n\nMost fish text art is built sideways. The classic ><(((('> uses angle brackets for the tail and body, parentheses for scales, and a quote mark for the eye, and it swims from left to right. Reversing the characters, as in <'))))><, turns it to swim the other way. Shorter versions like ><> fit tight usernames, while longer ones with more parentheses look like a bigger fish. You can also pair a fish with a kaomoji face to show someone fishing, eating, or surprised by a catch, which makes fish art handy for trip updates and food chats.\n\n## How a text fish is drawn\n\nMost fish kaomoji are drawn sideways, so you read them from tail to nose or nose to tail.\n\nIn ><(((°>, the >< at the left is the tail. The parentheses ((( are the body and scales. The ° is the eye, and the final > is the pointed nose. Add more parentheses and the fish gets longer.\n><(((('> uses a quote mark as the eye instead of a degree sign.\nζﾟ)))彡 swims the other way. The 彡 on the right is a set of short strokes that looks like a tail fin or motion lines, and ﾟ is a small eye.\n><> is the shortest fish, just a tail, body, and nose, handy for tight spaces.\n\nFish do not use facial expressions the way cat or bear faces do. The shape itself is the joke.\n\n## Fish kaomoji in messages\n\nFish art works for fishing trips, aquariums, food, and random replies:\n\nFishing update: \"caught three today ><(((°> ><((('>\"\nAquarium visit: \"the jellyfish tank was my favorite (°)#))<<\"\nDinner plans: \"sushi night? ><(((°>\"\nA random reply: \"no thoughts, just swimming ζﾟ)))彡\"\n\nTo make a school, place two or three fish in a row with spaces between them. Keep the line short so it does not wrap on a phone.\n\n## Rendering notes for fish characters\n\nThe classic fish uses angle brackets, parentheses, and a degree sign or quote. These are common keyboard characters, so ><(((°> renders almost everywhere, including older phones.\n\nDecorated fish can use ﾟ, ζ, or 彡. These are usually fine on modern devices, but unusual fish art with rare symbols can show boxes. If that happens, fall back to ><(((°>.\n\nFish pair well with other animals. See the full lineup on [animal kaomoji](/animal-kaomoji/), or browse [food kaomoji](/food-kaomoji/) for meals and snacks. Sea and snow scenes sometimes share a caption with [winter kaomoji](/winter-kaomoji/). For decorative lines that frame a caption, try [border kaomoji](/border-kaomoji/).",
    faqs: [
      {
        question: "Can I add a face to a fish kaomoji?",
        answer: "Yes. Pair a fishing figure with a fish, such as a happy face followed by a short line and ><>, to show a catch. Keep it on one line so chat apps do not split it.",
      },
      {
        question: "How do I make a fish kaomoji swim the other way?",
        answer: "Reverse the order of the characters and flip each bracket, so ><((('> becomes <')))><. Keep the eye mark at the head end. The same trick works for longer fish; just mirror every piece in order.",
      },
      {
        question: "What are fish kaomoji?",
        answer: "Text faces shaped like fish, built from arrow and bracket characters. The classic ><(((°> is the most recognized, but there are many creative variants.",
      },
      {
        question: "When do people use fish kaomoji?",
        answer: "For fishing jokes, ocean or aquarium references, playful random reactions, or simply because they enjoy the novelty of a text fish.",
      },
      {
        question: "Are fish kaomoji hard to paste?",
        answer: "No. They use common keyboard characters that paste fine on all devices. Some extended fish art uses rare glyphs that may show as boxes on older systems.",
      },
      {
        question: "How is fish kaomoji different from other animal pages?",
        answer: "Fish kaomoji focus on the aquatic shape, with arrows and brackets forming a fish body. Animal pages like cat, dog, and bunny use facial expression cues instead.",
      },
    ],
    related: ["/animal-kaomoji", "/cat-kaomoji", "/dog-kaomoji", "/bunny-kaomoji", "/bear-kaomoji"],
  },
  {
    path: "/birthday-kaomoji",
    label: "Birthday",
    heading: "Birthday Kaomoji",
    titleSegment: "Birthday Kaomoji ☆彡(ﾉ^^)ﾉ",
    description:
      "Birthday kaomoji to copy and paste: cheering faces with cakes, balloons, and party poppers for birthday texts, group cards, and late wishes.",
    intro:
      "Party faces, cake poses, and celebratory cheers for birthdays. One tap to copy. Birthday kaomoji are the text-face way to celebrate someone without hunting for the right emoji combo.",
    group: "browse",
    tags: ["birthday"],
    howTo: [
      "Pick a cheering face, a cake face, or one holding balloons.",
      "Tap Copy. Cake and balloon emoji copy along with the face.",
      "Paste it at the end of your birthday message, after the part where you say something nice.",
    ],
    definition:
      "Birthday kaomoji pair cheering faces with cakes, candles, balloons, and party poppers. One at the end of a birthday text makes it feel more like a card.",
    learnMore:
      "Birthday kaomoji borrow celebratory elements from the sparkle and star pages (the ★ and ☆ characters) and combine them with cheering poses to signal a special occasion. They occupy the overlap between festive decoration and expressive reaction, making them work equally well as a standalone birthday greeting or as a flourish alongside a written message.\n\nA good birthday message pairs one face with one personal line. 'Happy birthday! Hope this year is your best yet ＼(＾▽＾)／🎂' feels warmer than a face on its own, and putting the face at the end keeps the message easy to read. Cake 🎂, balloons 🎈, party poppers 🎉, and gifts 🎁 are the emoji that make a face read as a birthday at a glance. For a belated wish, a sheepish face with a sweat drop, such as (^_^;)🎂, admits you are late with a smile. For group cards and office chats, choose simple cheering faces that everyone can read.\n\nBirthday faces often borrow props from a party table. A cake can be drawn with stacked brackets and a candle line such as ｉ, confetti appears as scattered ・ﾟ or ☆ marks, and raised arms ＼ ／ act like a cheer. Short greetings feel warmer when the face sits right after the person's name, because the celebration then looks aimed at them rather than tacked onto a generic message.",
    faqs: [
      {
        question: "Can I send a birthday kaomoji in a group chat for someone else?",
        answer:
          "Yes. Mention the person by name first, then paste the face so everyone knows who the cheer is for. Long multi-line cakes may wrap badly on phones, so a one-line face is safer in busy threads.",
      },
      {
        question: "What makes a kaomoji a birthday kaomoji?",
        answer: "Birthday faces lean into celebration energy: party poses, festive glyphs, and cheering stances that signal a special occasion.",
      },
      {
        question: "Can I use birthday kaomoji with text?",
        answer: "Yes, they work best with a short birthday message. Paste the face before or after your wishes to add expressive flair.",
      },
      {
        question: "Will birthday kaomoji paste in Instagram captions?",
        answer: "Usually yes. Instagram supports most Unicode characters, so birthday kaomoji paste fine in captions and comments.",
      },
      {
        question: "Is there a Christmas or Halloween kaomoji page too?",
        answer: "Yes. Christmas Kaomoji and Halloween Kaomoji each have their own pages with seasonal text faces.",
      },
    ],
    related: ["/excited-kaomoji", "/happy-kaomoji", "/sparkle-kaomoji", "/star-kaomoji", "/dance-kaomoji", "/halloween-kaomoji", "/christmas-kaomoji"],
  },
  {
    path: "/christmas-kaomoji",
    label: "Christmas",
    heading: "Christmas Kaomoji",
    titleSegment: "Christmas Kaomoji ☆*:.｡.o(≧▽≦)o.｡.:*☆",
    description:
      "Christmas kaomoji copy and paste 🎄 190+ festive faces: Santa 🎅(＾▽＾)🎁, snowmen ⛄(◕‿◕)⛄, reindeer Ψ(・ᴥ・)Ψ, gifts, and Merry Christmas greetings.",
    intro:
      "Santa, snowmen, reindeer, gifts, and Merry Christmas greetings: 190+ festive text faces for holiday cards, group chats, and December captions. Tap Copy and paste anywhere.",
    group: "browse",
    tags: ["christmas"],
    faceGroups: [
      { id: "santa", heading: "Santa kaomoji 🎅", glyphs: ["🎅", "🤶", "サンタ", "ｻﾝﾀ"] },
      { id: "tree", heading: "Christmas tree kaomoji 🎄", glyphs: ["🎄", "🌲"] },
      { id: "snow", heading: "Snowman & snow kaomoji ⛄", glyphs: ["⛄", "☃", "❄", "❅", "❆"] },
      { id: "gift", heading: "Gift kaomoji 🎁", glyphs: ["🎁", "由", "プレゼント", "ﾌﾟﾚｾﾞﾝﾄ"] },
      { id: "reindeer", heading: "Reindeer kaomoji 🦌", glyphs: ["🦌", "🛷", "Ψ", "Ѱ"] },
      { id: "greeting", heading: "Merry Christmas kaomoji ✨", glyphs: ["Merry", "メリー", "ﾒﾘｰ", "Happy Holidays", "X'mas"] },
    ],
    howTo: [
      "Jump to a type, such as Santa, tree, snowman, gifts, reindeer, or Merry Christmas greetings, or scroll the full list.",
      "Tap Copy. Emoji like 🎄 and 🎅 copy together with the text face.",
      "Paste into a holiday card, family group chat, Secret Santa thread, or December post.",
    ],
    definition:
      "Christmas kaomoji are Japanese-style text faces dressed for the holidays: Santa hats, snowmen, reindeer antlers, gifts, and festive greetings built from Unicode characters and seasonal emoji.",
    learnMore:
      "Christmas in Japan is a cheerful, romantic holiday rather than a religious one, and its kaomoji show that spirit: Santa poses, gift-carrying faces, and sparkly メリークリスマス (Merry Christmas) banners. The Japanese words you will see often are サンタ (Santa), プレゼント (present), and メリークリスマス (Merry Christmas), sometimes in half-width katakana like ﾒﾘｰｸﾘｽﾏｽ.\n\nHow festive faces are built: Ψ or Ѱ above a face become reindeer antlers, as in Ψ(・ᴥ・)Ψ. 由 looks like a wrapped present with a ribbon, so ｡∠(*^∇ﾟ)ﾉ⌒由 is someone tossing a gift. ∠ before a face is a Santa hat tilted to one side, and ☆ or ✧ add twinkling lights.\n\nPair faces with holiday emoji for instant context: 🎄 tree, 🎅 Santa, 🤶 Mrs. Claus, ⛄ snowman, ❄️ snowflake, 🎁 gift, 🦌 reindeer, 🔔 bells, 🍪 cookies, and 🧦 stockings. For emoji-only sets, see our holiday emoji combos.\n\nWhere to use them: holiday cards and e-cards, Secret Santa chats, family group texts, Instagram captions, and work holiday messages. Snowmen and gift faces are safe for any audience; romantic faces suit partners.\n\n## Christmas greeting templates for family, coworkers, and Instagram\n\nA good Christmas message is short, warm, and easy to read on a phone. Start with the greeting, add one friendly line, and end with a festive face. Family messages can be playful. Coworker messages should stay polite and skip jokes that only close friends get. Instagram captions can be a little more decorative, with stars or trees around the face.\n\n| Audience | Template | Face style |\n| --- | --- | --- |\n| Family group chat | \"Merry Christmas, everyone! See you at dinner 🎄(◕ᴗ◕✿)\" | Warm tree or snowman face |\n| Parents or grandparents | \"Merry Christmas! Thank you for everything this year ⛄(◕‿◕)⛄\" | Simple snowman, no slang |\n| Coworkers | \"Wishing you a restful holiday and a happy New Year 🎅(＾▽＾)🎁\" | Short Santa face, polite tone |\n| Secret Santa | \"Your mystery gift is on the way ｡∠(*^∇ﾟ)ﾉ⌒由\" | Gift-tossing face |\n| Instagram caption | \"Hot cocoa season is here ❄☃❄\" | Short face with snow marks |\n\nFor full holiday wishes you can copy, see our [Christmas messages with kaomoji](/blog/christmas-messages-with-kaomoji/) post.\n\n## Emoji mixing vs text-only Christmas faces\n\nSome Christmas kaomoji mix emoji with text, like 🎅(＾▽＾)🎁. Others stay text-only, like Ψ(・ᴥ・)Ψ or ☆･ﾟ:*【ﾒﾘｰｸﾘｽﾏｽ】*:ﾟ･☆. Emoji add instant color, but each platform draws them differently. Apple, Google, and Samsung Santa emoji do not look the same. Text-only faces keep the same shape everywhere, which helps when you want a neat, matching look in a bio or signature.\n\n## Christmas kaomoji on Discord, Instagram, Roblox, and WhatsApp\n\nDiscord shows both emoji and text faces, and emoji appear in color. Instagram captions handle emoji well, so 🎄 pairs nicely with a text face. Roblox chat may filter long symbol strings, so short greetings are safer. WhatsApp shows emoji in color and text faces as plain characters, so mixed faces like 🎅(＾▽＾)🎁 look festive there.\n\n## Christmas kaomoji chat examples\n\n- \"Merry Christmas! Hope Santa is good to you 🎅(＾▽＾)🎁\"\n- \"Snow day tomorrow? Let's build a snowman ⛄(◕‿◕)⛄\"\n- \"Thanks for a great year, team. Enjoy the break ☆*:.｡.o(≧▽≦)o.｡.:*☆\"\n- \"Guess who your Secret Santa is ｡∠(*^∇ﾟ)ﾉ⌒由\"\n- \"Happy holidays from our reindeer crew Ψ(・ᴥ・)Ψ🛷\"",
    faqs: [
      {
        question: "How do I copy and paste Christmas kaomoji?",
        answer: "Press Copy beside the festive face you like and paste it into your card, chat, or post. Any tree or gift emoji inside it travels along.",
      },
      {
        question: "What is the reindeer kaomoji?",
        answer: "Ψ(・ᴥ・)Ψ is a popular reindeer: the Ψ characters are antlers and ᴥ is the snout. Add 🛷 for a sleigh.",
      },
      {
        question: "How do you write Merry Christmas in kaomoji?",
        answer: "Try (*^▽^)/★*☆♪ Merry Christmas or ☆･ﾟ:*【ﾒﾘｰｸﾘｽﾏｽ】*:ﾟ･☆, which spells Merry Christmas in Japanese katakana.",
      },
      {
        question: "Do Christmas kaomoji work for other winter holidays?",
        answer: "Snowman, snowflake, and gift faces work for any winter celebration. Use Happy Holidays greetings for mixed audiences.",
      },
      {
        question: "Will festive glyphs paste correctly?",
        answer: "Almost always. Current iOS, Android, Windows, and macOS fonts cover them. If a rare symbol shows as a box, choose a simpler face from the same group.",
      },
    ],
    related: ["/new-year-kaomoji", "/winter-kaomoji", "/thanksgiving-kaomoji", "/halloween-kaomoji", "/birthday-kaomoji", "/emoji-combos"],
  },
  {
    path: "/new-year-kaomoji",
    label: "New Year",
    heading: "New Year Kaomoji",
    titleSegment: "New Year Kaomoji 🎆 Happy New Year Faces",
    description:
      "New Year kaomoji copy and paste 🎆 180+ faces: fireworks ＼(＾▽＾)／🎆, champagne toasts 🥂, countdowns, resolutions, and Japanese あけおめ greetings.",
    intro:
      "Fireworks, champagne toasts, midnight countdowns, and Happy New Year greetings: 180+ text faces for December 31 group chats, midnight texts, and New Year captions. Tap Copy and paste anywhere.",
    group: "browse",
    tags: ["new year"],
    faceGroups: [
      { id: "fireworks", heading: "Fireworks kaomoji 🎆", glyphs: ["🎆", "🎇", "✺"] },
      { id: "cheers", heading: "Champagne & cheers kaomoji 🥂", glyphs: ["🥂", "🍾"] },
      { id: "party", heading: "Countdown & party kaomoji 🎉", glyphs: ["🎉", "🎊", "🥳", "🕛", "3…2…1"] },
      { id: "japanese", heading: "Japanese New Year kaomoji 🎍", glyphs: ["🎍", "あけ", "ｱｹ", "お正月", "謹賀", "今年も", "⛩", "🌅"] },
    ],
    howTo: [
      "Jump to a type, such as fireworks, champagne, countdown, or Japanese greetings, or scroll the full list.",
      "Tap Copy. Emoji like 🎆 and 🥂 copy together with the face.",
      "Paste into a midnight text, a New Year's Eve group chat, or your first post of the year.",
    ],
    definition:
      "New Year kaomoji are Japanese-style text faces for celebrating the turn of the year: fireworks, champagne toasts, countdown cheers, and greetings like Happy New Year or あけおめ, built from Unicode characters and festive emoji.",
    learnMore:
      "New Year (お正月, oshōgatsu) is the biggest holiday of the year in Japan, so Japanese text culture has a rich set of greetings for it. あけましておめでとう (akemashite omedetou) means Happy New Year and is shortened online to あけおめ (akeome). 今年もよろしく (kotoshi mo yoroshiku) means \"please be good to me this year too\" and is often sent right after midnight. 謹賀新年 (kinga shinnen) is the formal New Year greeting you see on cards.\n\nHow festive faces are built: 🎆 and 🎇 on either side of a face become fireworks, raised arms like ＼(＾▽＾)／ show cheering, and 🥂 between two faces turns them into a toast. ✧ and ☆ add sparkle, while ⊃━☆ﾟ.*･｡ﾟ is a magic wand for New Year wishes.\n\nPair faces with New Year emoji for instant context: 🎆 fireworks, 🎇 sparkler, 🥂 clinking glasses, 🍾 champagne, 🎉 party popper, 🎊 confetti ball, 🕛 midnight, and 🎍 kadomatsu, the bamboo decoration placed at Japanese doorways.\n\nWhere to use them: midnight texts to friends and family, New Year's Eve group chats, countdown posts, Instagram and TikTok captions, and work messages wishing colleagues a good year. Fireworks and confetti faces suit any audience; the midnight kiss face suits partners.",
    faqs: [
      {
        question: "How do I copy and paste New Year kaomoji?",
        answer: "Copy a countdown or cheering face, then paste it into your midnight message. Fireworks and champagne emoji copy with the face.",
      },
      {
        question: "What does あけおめ mean?",
        answer: "あけおめ (akeome) is the casual short form of あけましておめでとう, Happy New Year in Japanese. Friends send it in chats right after midnight.",
      },
      {
        question: "What is a good Happy New Year kaomoji?",
        answer: "🎆＼(＾▽＾)／🎆 Happy New Year! is a cheerful classic. For a toast, try (*^▽^)/🥂\\(^▽^*), two faces clinking glasses.",
      },
      {
        question: "Can I use these faces for Lunar New Year?",
        answer: "Fireworks, confetti, and greeting faces work for any New Year celebration. The 🎍 and あけおめ faces are specific to the Japanese New Year on January 1.",
      },
      {
        question: "Will fireworks emoji paste correctly?",
        answer: "On current devices, yes. If a rare symbol shows as a box, pick a simpler face from the same group.",
      },
    ],
    related: ["/christmas-kaomoji", "/winter-kaomoji", "/birthday-kaomoji", "/excited-kaomoji", "/dance-kaomoji", "/sparkle-kaomoji"],
  },
  {
    path: "/winter-kaomoji",
    label: "Winter",
    heading: "Winter Kaomoji",
    titleSegment: "Winter Kaomoji ❄ Snow & Cozy Faces to Copy",
    description:
      "Winter kaomoji copy and paste ❄ 110+ faces: snowflakes, snowmen ☃️(＾▽＾)☃️, shivering (((;ꏿ_ꏿ;))), hot cocoa ☕, scarves, skiing, and cozy kotatsu days.",
    intro:
      "Snowfall, shivers, hot cocoa, scarves, and snow days: 110+ text faces for cold mornings, cozy nights in, and every winter chat. Tap Copy and paste anywhere.",
    group: "browse",
    tags: ["winter"],
    faceGroups: [
      { id: "snow", heading: "Snow & snowflake kaomoji ❄", glyphs: ["❄", "❅", "❆", "🌨", "☃", "⛄", "⚪"] },
      { id: "cold", heading: "Cold & shivering kaomoji 🥶", glyphs: ["((((", "(((", "ｻﾑｲ", "寒", "Brr", "brr", "🧊"] },
      { id: "cozy", heading: "Cozy winter kaomoji ☕", glyphs: ["☕", "🧣", "🧤", "🫖", "🔥", "🍊", "🛌"] },
      { id: "sports", heading: "Winter sports kaomoji ⛷️", glyphs: ["⛷", "🏂", "⛸"] },
    ],
    howTo: [
      "Jump to a type, such as snow, shivering, cozy, or winter sports, or scroll the full list.",
      "Tap Copy. Snowflakes, scarves, and cocoa emoji copy together with the face.",
      "Paste into a snow-day text, a cozy night-in post, or a chat about the cold.",
    ],
    definition:
      "Winter kaomoji are Japanese-style text faces for the cold season: falling snow, shivering bodies, warm drinks, scarves, and winter sports, made from Unicode characters and wintry emoji. Unlike Christmas faces, they fit the whole season from December to March.",
    learnMore:
      "In Japanese chat, 寒い (samui) means cold, and you will often see it in half-width katakana as ｻﾑｲ next to a trembling face. Shivering is drawn with stacked brackets: the more ((( ))) around a face, the harder it shakes, as in (((;ꏿ_ꏿ;))). A kotatsu, the heated table Japanese families gather under in winter, often appears with 🍊 mandarin oranges, the classic kotatsu snack.\n\nHow wintry faces are built: ❄, ❅, and ❆ are three snowflake styles that can rain around a face, ⚪ is a snowball in flight, and ☃️ or ⛄ turn a face into a snowman buddy. Warm faces use soft closed eyes like (˘︶˘) next to ☕ or 🫖 to show comfort.\n\nPair faces with winter emoji for instant context: ❄️ snowflake, 🌨️ snow cloud, ☃️ snowman, 🧣 scarf, 🧤 gloves, ☕ hot drink, 🔥 fireplace, ⛷️ skier, 🏂 snowboarder, ⛸️ ice skate, and 🐧 penguin.\n\nWhere to use them: snow-day texts, school-closure group chats, cozy night-in captions, ski-trip posts, and messages telling friends to stay warm. For holiday-specific faces, see Christmas and New Year kaomoji.",
    faqs: [
      {
        question: "How do I copy and paste winter kaomoji?",
        answer: "Hit Copy on a bundled-up or snowy face and paste it wherever you type, on desktop or phone. Snowflakes and emoji copy with the face.",
      },
      {
        question: "What is the shivering kaomoji?",
        answer: "(((;ꏿ_ꏿ;))) is a popular shiver: the stacked brackets are the shaking. Add ❄ or ｻﾑｲ (samui, cold) to make the meaning clear.",
      },
      {
        question: "What is the difference between winter and Christmas kaomoji?",
        answer: "Christmas faces feature Santa, trees, and gifts for December 25. Winter faces cover snow, cold, and cozy moments all season long, so they still fit in January and February.",
      },
      {
        question: "What does ｻﾑｲ mean in kaomoji?",
        answer: "ｻﾑｲ is 寒い (samui), Japanese for cold, written in half-width katakana. It is often added after a trembling face.",
      },
      {
        question: "Will snowflake symbols paste correctly?",
        answer: "Yes. ❄, ❅, and ❆ are standard Unicode and work in nearly every app. If a rare symbol shows as a box, choose a simpler face.",
      },
    ],
    related: ["/christmas-kaomoji", "/new-year-kaomoji", "/sleepy-kaomoji", "/sick-kaomoji", "/bear-kaomoji", "/food-kaomoji"],
  },
  {
    path: "/valentine-kaomoji",
    label: "Valentine's Day",
    heading: "Valentine's Day Kaomoji",
    titleSegment: "Valentine's Day Kaomoji 💘 Cute Love Faces",
    description:
      "Valentine's Day kaomoji copy and paste 💘 110+ faces: love letters 💌, chocolates 🍫, roses, Cupid's arrows, kisses, and shy confessions for February 14.",
    intro:
      "Love letters, chocolates, roses, Cupid, and shy confessions: 110+ text faces for Valentine's Day messages, cards, and captions. Tap Copy and paste anywhere.",
    group: "browse",
    tags: ["valentine"],
    faceGroups: [
      { id: "chocolate", heading: "Chocolate & gift kaomoji 🍫", glyphs: ["🍫", "💝", "🎁", "チョコ", "ﾁｮｺ"] },
      { id: "cupid", heading: "Cupid & love letter kaomoji 💘", glyphs: ["💘", "💌", "🏹"] },
      { id: "kiss", heading: "Valentine kiss kaomoji 💋", glyphs: ["з", "ε", "³", "💋"] },
    ],
    howTo: [
      "Jump to a type, such as chocolate, Cupid, or kisses, or scroll the full list.",
      "Tap Copy. Hearts and emoji copy together with the face.",
      "Paste into a Valentine's card, a text to your partner or crush, or a Galentine's group chat.",
    ],
    definition:
      "Valentine's Day kaomoji are Japanese-style text faces for February 14: blushing faces, love letters, chocolates, roses, and Cupid's arrows, built from Unicode characters, hearts, and romantic emoji.",
    learnMore:
      "In Japan, Valentine's Day is about chocolate. Traditionally women give chocolate on February 14, either 本命チョコ (honmei choco, for a true love) or 義理チョコ (giri choco, polite chocolate for coworkers and friends), and men return the favor a month later on White Day, March 14. That is why so many Japanese Valentine kaomoji hold out 🍫 or say チョコ.\n\nHow romantic faces are built: ♡ and ❤ placed beside or inside a face show affection, 灬 under the eyes is a deep blush, and з or ε as a mouth is a puckered kiss, as in ( ˘ ³˘)♥. Two faces pressed together like (っ˘з(˘⌣˘ ) make a smooch, and ─=≡Σ in front of a face is a speed trail, perfect for Cupid's arrow.\n\nPair faces with Valentine emoji for instant context: 💘 heart with arrow, 💌 love letter, 💝 heart gift, 🍫 chocolate, 🌹 rose, 💐 bouquet, 💋 kiss mark, and 💑 couple.\n\nWhere to use them: texts to a partner, playful notes to a crush, Valentine's cards, Galentine's chats with friends, and February captions. Chocolate and flower faces suit anyone; kiss faces are best kept for partners.\n\n## Valentine kaomoji by tone: crush, partner, friends, and family\n\nThe right Valentine face depends on who reads it. A shy blush suits a crush. A kiss or a big heart suits a partner. Friends enjoy chocolate, flowers, and Galentine's greetings. Parents and relatives like warm hearts without kisses. Match the tone first, then pick the face.\n\n| Who gets it | Tone | Good pick | Avoid |\n| --- | --- | --- | --- |\n| Crush | Shy, light, a little nervous | Blushing face with a small ♡ | Kiss faces or 💑 |\n| Partner | Warm, romantic, playful | Kiss ( ˘ ³˘)♥ or (っ˘з(˘⌣˘ ) | Cold or joking faces |\n| Friends | Fun, friendly, grateful | 🎀(｡･ω･｡)ﾉ♡ Happy Galentine's | Romantic kiss faces |\n| Family | Warm and simple | 🍫(◕‿◕) with a heart | Flirty faces |\n\n## Valentine message combos\n\nA face works best with a short line of text. Put the words first and the kaomoji at the end, so the message reads clearly even if the face wraps. Pair a chocolate face with an offer to share sweets. Pair a letter face like 💌 with a longer note. Keep one face per message. Two or three faces in a row can look busy on a phone screen.\n\nFor ready-to-send wording for partners, crushes, and friends, read our [Valentine's Day messages with kaomoji](/blog/valentines-day-messages-with-kaomoji/) post.\n\n## Valentine kaomoji on Discord, Instagram, Roblox, and WhatsApp\n\nDiscord shows hearts and blush marks as plain text, so (◍•ᴗ•◍)❤ keeps its shape in servers and DMs. Instagram captions show emoji like 💘 in color, while text hearts like ♡ take the caption color. Mixing both is fine, but one style usually looks cleaner. Roblox chat can filter some strings, so simple faces with ♡ are safer than long combos. WhatsApp shows Valentine kaomoji as text in chats, and emoji hearts appear in color on both iPhone and Android.\n\n## Valentine kaomoji chat examples\n\n- \"Happy Valentine's Day! I saved you the last chocolate 🍫(◕‿◕)♡\"\n- \"I've wanted to tell you this for a while... will you be my valentine? (⁄ ⁄•⁄ω⁄•⁄ ⁄)♡\"\n- \"Date night tonight? I'll pick the movie ( ˘ ³˘)♥\"\n- \"Happy Galentine's to my favorite people 🎀(｡･ω･｡)ﾉ♡\"\n- \"Love you, Mom and Dad! Thanks for everything ❤(｡◕‿◕｡)❤\"",
    faqs: [
      {
        question: "How do I copy and paste Valentine's Day kaomoji?",
        answer: "Choose a loving face, tap Copy, and paste it into a text, note, or card for your partner. Hearts and emoji copy with the face.",
      },
      {
        question: "What is a cute Valentine kaomoji for my partner?",
        answer: "(◍•ᴗ•◍)❤ Be my valentine is sweet and simple. For something cheekier, send (っ˘з(˘⌣˘ ) Smooch.",
      },
      {
        question: "Why do Japanese Valentine kaomoji have chocolate?",
        answer: "In Japan, giving chocolate is the main Valentine's tradition, so 🍫 and チョコ (choco) appear in many faces.",
      },
      {
        question: "Are there Valentine faces for friends?",
        answer: "Yes. Chocolate, flower, and Galentine's faces like 🎀(｡･ω･｡)ﾉ♡ Happy Galentine's are friendly rather than romantic.",
      },
      {
        question: "How are Valentine kaomoji different from love kaomoji?",
        answer: "Love kaomoji cover affection any day of the year. Valentine's faces add February 14 touches like chocolate, Cupid, and love letters.",
      },
    ],
    related: ["/love-kaomoji", "/heart-kaomoji", "/kiss-kaomoji", "/hug-kaomoji", "/shy-kaomoji", "/flower-kaomoji"],
  },
  {
    path: "/thanksgiving-kaomoji",
    label: "Thanksgiving",
    heading: "Thanksgiving Kaomoji",
    titleSegment: "Thanksgiving Kaomoji 🦃 Turkey & Fall Faces",
    description:
      "Thanksgiving kaomoji copy and paste 🦃 turkey 🦃(◕ᴗ◕)🦃, pumpkin pie 🥧(๑´ڡ`๑), fall leaves, thankful, and food-coma faces for holiday texts and captions.",
    intro:
      "Turkeys, pumpkin pie, fall leaves, and thankful faces for Thanksgiving Day texts, family group chats, and November captions. Tap Copy and paste anywhere.",
    group: "browse",
    tags: ["thanksgiving"],
    faceGroups: [
      { id: "turkey", heading: "Turkey kaomoji 🦃", glyphs: ["🦃", "🍗"] },
      { id: "pie", heading: "Pie & dinner kaomoji 🥧", glyphs: ["🥧", "🌽", "🍠", "🥖", "🍽", "🍷"] },
      { id: "fall", heading: "Fall leaf kaomoji 🍂", glyphs: ["🍂", "🍁"] },
      { id: "thankful", heading: "Thankful kaomoji 🙏", glyphs: ["thank", "Thank", "grateful", "🙏"] },
    ],
    howTo: [
      "Pick a type: turkey, pie and dinner, fall leaves, or thankful faces.",
      "Tap Copy to grab the face with its emoji.",
      "Paste into a Thanksgiving greeting, family chat, or a gratitude post.",
    ],
    definition:
      "Thanksgiving kaomoji are text faces themed around the US and Canadian harvest holiday: turkeys, pumpkin pie, corn, fall leaves, family dinners, and grateful faces.",
    learnMore:
      "Thanksgiving falls on the fourth Thursday of November in the United States and the second Monday of October in Canada. Its kaomoji mix classic Japanese text faces with harvest emoji: 🦃 turkey, 🥧 pie, 🌽 corn, 🍂 and 🍁 leaves, and 🍗 drumsticks.\n\nThe food faces borrow from Japanese eating kaomoji. ڡ is a tongue licking the lips (yummy), ﹃ is drool (craving), and ﾓｸﾞﾓｸﾞ (mogu mogu) is the sound of chewing. A sleepy (｡-_-｡)zzZ next to a turkey is the universal post-dinner food coma.\n\nThankful faces such as (人´∀`) use 人, which looks like two hands pressed together, to show gratitude. They work beyond the holiday too, for thank-you notes and appreciation posts.\n\nThanksgiving text art leans on food and gathering rather than a single face. Turkey shapes, plates, and pie are often drawn with brackets and symbols, while faces with full cheeks or closed happy eyes suggest a big meal. Pairing a happy face with a short line of thanks fits family group chats, and a sleepy face works for the after-dinner nap joke. Because holiday threads move fast, compact single-line faces tend to work better than tall multiline turkeys, which can be cut off on phone previews.",
    faqs: [
      {
        question: "What kaomoji can I send in a Thanksgiving family chat?",
        answer: "A warm happy face with a thank-you line, such as (＾▽＾) thankful for you all, works for most families. Food faces fit dinner photos, and a sleepy face suits the post-meal jokes later in the evening.",
      },
      {
        question: "What is a turkey kaomoji?",
        answer: "There is no single classic one, so most people pair a face with the turkey emoji, like 🦃(◕ᴗ◕)🦃 or 🦃 gobble gobble (≧▽≦).",
      },
      {
        question: "How do I show I'm thankful with a kaomoji?",
        answer: "Use a face with 人 (pressed hands), such as (人´∀`)🙏 thankful, or a soft smile with a heart like (◍•ᴗ•◍)❤ thank you.",
      },
      {
        question: "When is Thanksgiving?",
        answer: "In the United States it is the fourth Thursday of November. In Canada it is the second Monday of October.",
      },
      {
        question: "Can I use these for fall in general?",
        answer: "Yes. Leaf, pie, and cozy faces fit any autumn post, from apple picking to sweater weather.",
      },
    ],
    related: ["/christmas-kaomoji", "/halloween-kaomoji", "/food-kaomoji", "/bowing-kaomoji", "/emoji-combos"],
  },
  {
    path: "/halloween-kaomoji",
    label: "Halloween",
    heading: "Halloween Kaomoji",
    titleSegment: "Halloween Kaomoji 👻(◕ᴗ◕) 370+ Spooky Faces",
    description:
      "Halloween kaomoji copy and paste 🎃 370+ spooky faces: Happy Halloween greetings, ghosts 👻(◕ᴗ◕), pumpkins, bats ⎛⎝(•ⱅ•)⎠⎞, zombies [¬º-°]¬, and witches.",
    intro:
      "Happy Halloween greetings, trick-or-treat faces, ghosts, pumpkins, bats, skulls, zombies, vampires, and witches: 370+ spooky and cute Halloween text faces. Tap Copy and paste them into texts, Discord, Instagram captions, or trick-or-treat plans.",
    group: "browse",
    tags: ["halloween"],
    faceGroups: [
      { id: "greeting", heading: "Happy Halloween & trick-or-treat kaomoji 🎃", glyphs: ["Halloween", "ﾊﾛｳｨﾝ", "ハロウィン", "Trick or treat", "trick or treat", "Treats", "BOO", "boo~", "spooky"] },
      { id: "ghost", heading: "Ghost kaomoji 👻", glyphs: ["👻", "ｵﾊﾞｹ", "ᯅ", "お化け"] },
      { id: "pumpkin", heading: "Pumpkin kaomoji 🎃", glyphs: ["🎃"] },
      { id: "bat", heading: "Bat kaomoji 🦇", glyphs: ["🦇", "⎛⎝"] },
      { id: "zombie", heading: "Zombie kaomoji 🧟", glyphs: ["🧟", "[¬º", "{¬º", "ཀ"] },
      { id: "devil", heading: "Devil kaomoji Ψ", glyphs: ["Ψ", "ψ", "😈"] },
      { id: "skull", heading: "Skull & dead kaomoji 💀", glyphs: ["💀", "☠", "✖", "×_×", "⚰"] },
      { id: "vampire-witch", heading: "Vampire & witch kaomoji 🧛", glyphs: ["🧛", "🩸", "🧙", "🔮", "━☆"] },
      { id: "spider-candy", heading: "Black cat, spider & candy kaomoji 🐈‍⬛", glyphs: ["🐈", "🕷", "🕸", "🍬", "🍭", "ᐟ\\", "ↀ"] },
    ],
    howTo: [
      "Need a greeting? Start with the Happy Halloween and trick-or-treat faces. Otherwise pick your spook level: cute ghosts and pumpkins up top, then creepier zombies, devils, and dead-eyed faces further down.",
      "Tap Copy. Emoji such as 🎃 and 👻 copy together with the text face.",
      "Paste into a Halloween greeting, party invite, costume post, or group chat.",
    ],
    definition:
      "Halloween kaomoji are Japanese-style text faces with a spooky twist: ghosts, pumpkins, bats, skulls, zombies, vampires, and little devils built from Unicode characters and seasonal emoji. They range from cute (👻(◕ᴗ◕)👻) to creepy ({¬ºཀ°}¬).",
    learnMore:
      "Halloween kaomoji use the same creepy-cute balance that Japanese pop culture perfected: something eerie delivered inside a soft kaomoji frame, so it stays playful instead of truly frightening. That is why a smiling ghost or a pumpkin-holding bear works in a family group chat while still feeling seasonal.\n\nHow spooky faces are built: Ψ and ψ (the Greek letter psi) become a devil's pitchfork, so Ψ(｀▽´)Ψ reads as a grinning little devil. ཀ, a Tibetan letter, looks like a gaping, drooling mouth, which is perfect for zombies such as {¬ºཀ°}¬. Mismatched eyes like º and ° plus a forward-reaching ¬ arm make the classic zombie shuffle [¬º-°]¬. ⎛⎝ ⎠⎞ draw bat wings around a tiny face, and ✖ or × eyes mean knocked out or dead.\n\nPair faces with emoji for instant Halloween context: 🎃 pumpkin, 👻 ghost, 🦇 bat, 💀 skull, 🕷️ spider, 🕸️ web, 🧛 vampire, 🧟 zombie, 🧙 witch, 🍬 candy, and 🌕 full moon. For emoji-only sets, see our Halloween emoji combos.\n\nWhere to use them: party invites, costume photos, trick-or-treat plans, horror-movie nights, and October bios. Creepier faces suit friends and fandom chats; cute ghosts and pumpkins are safe for family and work channels.",
    faqs: [
      {
        question: "How do I copy and paste Halloween kaomoji?",
        answer: "Tap Copy under any face on this page, then paste it with Ctrl+V, Cmd+V, or a long-press Paste on your phone. Emoji in the face copy along with the text.",
      },
      {
        question: "What are some cute Halloween kaomoji?",
        answer: "Try 👻(◕ᴗ◕)👻 for friendly ghosts, ʕ•ᴥ•ʔ🎃 for a pumpkin bear, 🍬(〃＾▽＾〃)🍭 for trick-or-treat, or /ᐠ｡ꞈ｡ᐟ\\🎃 for a black cat.",
      },
      {
        question: "What is a good Happy Halloween kaomoji?",
        answer: "🎃 Happy Halloween! ヽ(＾▽＾)ﾉ works for anyone. For a cuter text, send 👻(◕ᴗ◕) Happy Halloween (◕ᴗ◕)👻, or Trick or treat! 🍬(〃＾▽＾〃)🎃 for kids and party chats.",
      },
      {
        question: "How do you say Happy Halloween in Japanese kaomoji?",
        answer: "Halloween is ハロウィン (harowin) in Japanese. Try 🎃ハッピーハロウィン(*´▽`*)👻, or the half-width banner ☆ﾟ.*･｡ﾟ【ﾊﾛｳｨﾝ】ﾟ｡･*.ﾟ☆🎃.",
      },
      {
        question: "What is the zombie kaomoji?",
        answer: "[¬º-°]¬ is the classic zombie walk: mismatched eyes and one arm reaching forward. {¬ºཀ°}¬ adds a groaning mouth.",
      },
      {
        question: "What does Ψ mean in a kaomoji?",
        answer: "Ψ is the Greek letter psi. In kaomoji it looks like a pitchfork or horns, so faces like Ψ(｀▽´)Ψ read as a mischievous little devil.",
      },
      {
        question: "Can I use Halloween kaomoji on Instagram and TikTok?",
        answer: "Yes. They are plain text plus standard emoji, so they work in captions, comments, and bios. Preview once, since a few rare glyphs may look different on older phones.",
      },
      {
        question: "Are Halloween kaomoji only for October?",
        answer: "Mostly, but skulls, devils, and zombies also work year-round for horror fans, gaming chats, and dark humor.",
      },
    ],
    related: ["/scared-kaomoji", "/devil-kaomoji", "/emoji-combos", "/cute-symbols", "/thanksgiving-kaomoji", "/christmas-kaomoji"],
  },
  {
    path: "/star-kaomoji",
    label: "Star",
    heading: "Star Kaomoji",
    titleSegment: "Star Kaomoji ★(^_^)★ Copy and Paste Faces",
    description:
      "Star kaomoji ★(^_^)★ to copy and paste: 95+ faces with ★, ☆, and ✦ for wishes, wins, and late-night chats, plus starry accents for bios and usernames.",
    intro:
      "Shining and twinkling star text faces for celestial vibes, good luck wishes, and sparkling reactions. One tap to copy. This collection covers classic ★ faces, stars kaomoji with ✦ and ☆ trails, and soft twinkling poses. Stars pair naturally with sparkle and flower pages for a glowing aesthetic.",
    group: "browse",
    tags: ["star", "twinkle"],
    howTo: [
      "Pick a face with a single ★, or one surrounded by stars.",
      "Tap Copy so every character, including spacing, lands on your clipboard.",
      "Paste it into a chat, a bio, or a username. Stars look good at both ends of a name.",
    ],
    definition:
      "Star kaomoji weave ★ and ✦ glyphs into expressive faces, twinkling poses, and decorative borders. Use them for wishes, achievements, nighttime vibes, or any moment that deserves a little sparkle.",
    learnMore:
      "Star kaomoji occupy a unique position in the kaomoji vocabulary because ★ and ✦ function both as decorative elements and as meaning-carrying symbols. A ★ placed in the eye position turns a neutral face into an achievement face; the same character outside the brackets becomes a sparkling border effect. The dual function makes star characters unusually versatile in kaomoji design.\n\nStar faces use ★, ☆, ✩, and ✮ for different effects. A filled star ★ feels bold and is often used for a highlight or a win, while an outline star ☆ feels lighter and more playful. Stars placed in the eyes, as in (☆▽☆), mean starry-eyed admiration; stars trailing from a hand, as in (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧, mean tossing out sparkle or magic. Stars also work as rating marks, so a face followed by a short star row can show how much you liked something in a review-style reply.",
    faqs: [
      {
        question: "What do star eyes mean in a kaomoji?",
        answer: "Star eyes, such as (☆▽☆) or (★‿★), show admiration or excitement about something impressive, like a new song or a great photo. They are close to sparkle faces but read as more focused on a single thing you love.",
      },
      {
        question: "What are star kaomoji used for?",
        answer: "They add starry sparkle to messages: birthday wishes, good luck, nighttime chats, or any moment that deserves a little celestial flair. Star faces work great in bios and usernames too.",
      },
      {
        question: "Are star kaomoji the same as sparkle kaomoji?",
        answer: "Similar but distinct. Star kaomoji lean on classic ★ and ✦ shapes; sparkle kaomoji use ✨ glitter-style glyphs. Open sparkle kaomoji when you want glitter and shine.",
      },
      {
        question: "Will star symbols paste correctly on all phones?",
        answer: "Most ★ and ✦ characters paste fine on modern iOS and Android. If a rare glyph shows a box, pick a face built from the more common ★ symbol.",
      },
      {
        question: "Can I use star kaomoji in usernames?",
        answer: "Usually yes, if the platform allows special characters. Test paste into a profile field once before saving.",
      },
    ],
    related: ["/sparkle-kaomoji", "/border-kaomoji", "/flower-kaomoji", "/cute-kaomoji", "/heart-kaomoji", "/star-emoji"],
  },
  {
    path: "/giggling-kaomoji",
    label: "Giggling",
    heading: "Giggling & Laughing Kaomoji",
    titleSegment: "Giggling & Laughing Kaomoji (≧▽≦)",
    description:
      "Giggling and laughing kaomoji to copy and paste: quiet giggles, snickers, crying-with-laughter faces, and laughing fits for when lol is not enough.",
    intro:
      "Giggles, chuckles, and burst laughs ready to copy in one tap. Giggling and laughing faces share this page so you get the full spectrum from shy titter to crying-with-laughter cackle.",
    group: "browse",
    tags: ["giggle", "laugh"],
    howTo: [
      "Scan for the laugh intensity you want: quiet giggle, chuckle, or full burst.",
      "Tap Copy to grab the face with its spacing intact.",
      "Paste into chat as a standalone reaction or after a funny line.",
    ],
    definition:
      "These are laughing faces: squinted eyes, open mouths, and hands over the mouth. Use them when something is actually funny, not just polite-funny.",
    learnMore:
      "Giggling kaomoji evolved alongside Japanese onomatopoeia culture, where specific laugh sounds (kuku, fufu, ufufu) were associated with certain levels of amusement. The squinted crescents that form the giggle-eyes in text are a direct visual equivalent of these sounds, a contained, soft laugh that is distinct from the wide-open mouth of a full burst laugh.\n\nWatch the mouth and hands to set the volume. A tiny ω or ‿ mouth keeps the laugh quiet, while a wide ▽ or ∀ mouth is open laughter. A hand over the mouth, often drawn with ｍ or ノ, adds a sneaky or teasing feel, which suits gossip or an inside joke. Faces with tears at the corners are for laughing so hard it hurts, so save them for something genuinely funny.\n\nGiggling sits between a quiet smile and loud laughter. Faces often cover the mouth with a hand, drawn with ノ or ﾉ, or show squeezed eyes like ＞ ＜ that suggest someone trying not to burst out. Small marks such as ｸｽｸｽ or hehe written beside the face reinforce the sound. These suit gentle teasing, shared inside jokes, and mildly embarrassing stories.",
    faqs: [
      {
        question: "How is giggling different from laughing out loud?",
        answer:
          "Giggling is smaller and more private, often with a covered mouth. Laughing faces open wide and suit moments that are genuinely hilarious rather than just amusing.",
      },
      {
        question: "Is a giggle kaomoji better than typing \"lol\"?",
        answer: "It can be more specific. \"lol\" has become so common that it often reads as neutral, while a giggle face shows how hard you are laughing and whether it is a soft chuckle or a real fit.",
      },
      {
        question: "When should I use a giggling kaomoji?",
        answer: "Use one when laughing feels more expressive than typing 'lol'. Giggle faces work for light amusement; burst-laugh faces hit harder for genuinely hilarious moments.",
      },
      {
        question: "What is the difference between giggle and laugh kaomoji?",
        answer: "Giggling is softer, a small, contained laugh. Laughing can be louder or more uncontrolled. This page covers both so you can match the intensity.",
      },
      {
        question: "Are these the same as happy kaomoji?",
        answer: "Close but distinct. Happy faces include cheers and smiles. Giggling faces lean specifically into laughter and amusement energy.",
      },
      {
        question: "Will these paste correctly in Discord?",
        answer: "Yes. Discord renders Unicode characters well, so most laugh and giggle faces paste intact. Avoid very long multiline faces in tight channel threads.",
      },
      {
        question: "Where are the crying-with-laughter kaomoji?",
        answer:
          "Here. The laughing-so-hard-you-cry feeling, the text version of the 😂 emoji, belongs with laughter: pick a squeezed-eye burst like (≧▽≦)ｱﾊﾊ or (ﾉ≧∀≦)ﾉｱﾊﾊ. For real sadness and sobbing, use the crying kaomoji page instead.",
      },
      {
        question: "Is there a funny kaomoji page?",
        answer:
          "Funny reactions live on this page, because most people send a funny kaomoji to show they are laughing. For pranks and mischievous grins, the smug and devil pages fit better.",
      },
    ],
    related: ["/happy-kaomoji", "/crying-kaomoji", "/smile-kaomoji", "/excited-kaomoji", "/sweat-kaomoji", "/cute-kaomoji", "/funny-emoji"],
  },
  {
    path: "/sparkle-kaomoji",
    label: "Sparkle",
    heading: "Sparkle Kaomoji",
    titleSegment: "Sparkle Kaomoji ✨(◕‿◕)✨ Copy and Paste",
    description:
      "Sparkle kaomoji ✨(◕‿◕)✨ to copy and paste: 320+ glittery, glowing, and twinkling text faces with ✧ and ✨ trails for chat, captions, and aesthetic bios.",
    intro:
      "Glitter, twinkle, and dazzle: sparkle kaomoji for moments that need that extra shine. Includes sparkles kaomoji with ✧ and ✨ trails; for a sparkle bow or ribbon look, paste 🎀 after any face here. Copy in one tap and paste into messages, bios, or captions.",
    group: "browse",
    tags: ["sparkle"],
    howTo: [
      "Pick a little shimmer or a full glitter bomb.",
      "Tap Copy. Sparkle trails like ✧ﾟ･ are part of the face, so they come along too.",
      "Paste it into a message, a bio, or a caption that needs a bit of shine.",
    ],
    definition:
      "Sparkle kaomoji wrap faces in glitter and shine glyphs like ✨, ★, and ✦. Use them for celebratory vibes, magical moments, or aesthetic text decoration.",
    learnMore:
      "Sparkle kaomoji became a staple of the aesthetic text trend in the mid-2010s, when ✨ surrounded text gained popularity on Tumblr and later on Twitter. The sparkle frame transforms an ordinary face into something magical or celebratory without changing the expression itself. All the meaning shift comes from the decorative elements placed outside the face brackets.\n\nSparkle faces use small shine glyphs such as ✧, ✦, ﾟ, ･, and ° to add glitter around a face. Placement changes the meaning. Sparkles on both sides of the face feel like a celebration or a reveal, sparkles only near the eyes suggest admiration or starry-eyed wonder, and sparkles trailing from raised arms suggest throwing glitter or casting magic. Because these glyphs are small, they stay readable in bios and captions without taking over the line. If a sparkle shows as an empty box, the font lacks that symbol; swapping ✦ for ☆ or * usually fixes it.",
    faqs: [
      {
        question: "How do I use sparkle kaomoji in a bio without clutter?",
        answer: "Pick one compact face, such as (✿◠‿◠) with a ✧ or two, and place it at the start or end of the bio line. Avoid stacking several sparkle faces, which can push your text onto extra lines on mobile profiles.",
      },
      {
        question: "What are sparkle kaomoji?",
        answer: "Text faces decorated with shine glyphs like ✨ and ✦ that add a glittery or magical feel to messages. Great for celebrations, aesthetic posts, and anything that needs a little extra magic.",
      },
      {
        question: "How is sparkle different from star kaomoji?",
        answer: "Sparkle leans into ✨ glitter-style glyphs and shine effects. Star kaomoji focus on classic ★ star shapes. They overlap but carry different vibes.",
      },
      {
        question: "Can I use sparkle kaomoji for birthdays?",
        answer: "Absolutely. Sparkle and star faces are popular for birthday wishes and celebration messages where a little extra glow fits the moment.",
      },
      {
        question: "Will ✨ paste everywhere?",
        answer: "On most modern apps, yes. If a sparkle face shows a box on an older device, pick a simpler face using more basic glyph sets.",
      },
    ],
    related: ["/aesthetic-kaomoji", "/star-kaomoji", "/flower-kaomoji", "/cute-kaomoji", "/heart-kaomoji", "/star-emoji"],
  },
  {
    path: "/love-kaomoji",
    label: "Love",
    heading: "Love Kaomoji",
    titleSegment: "Love Kaomoji (♡ω♡) Copy and Paste Faces",
    description:
      "Love kaomoji to copy and paste: heart eyes, lovestruck sighs, and cuddly faces for partners and crushes, when a plain ❤️ does not say enough.",
    intro:
      "Lovestruck faces and deep affection poses, more expressive than a single ♡ emoji. Love kaomoji go beyond heart symbols into full \"I adore you\" energy, perfect for crush confessions and warm appreciation. For heart symbols on their own, see heart kaomoji.",
    group: "browse",
    tags: ["love"],
    howTo: [
      "Decide how much you want to say: a soft smile, a blush, or full heart eyes.",
      "Tap Copy once so every heart glyph stays intact.",
      "Paste it into a good-morning text, a love note, or your bio.",
    ],
    definition:
      "Love kaomoji go beyond a simple heart symbol into full expressive poses: heart-eyes, lovestruck sighs, and affection-filled stances.",
    learnMore:
      "Love kaomoji in Japanese text culture carry nuance that often softens in translation: the choice of ♡ versus ♥, heart-in-eyes versus heart-beside-face, and the intensity of the lovestruck expression all have distinct tonal weights in their original context. In English-language chat, choosing a more understated face over the most intense option still reads as deliberate.\n\nLove faces usually signal affection through three parts: heart glyphs (♡, ♥, ❤), blush marks such as ⁄⁄ or *, and soft closed eyes like ˘ or ◡. A face that only adds a heart beside a smile reads as warm and friendly, so it fits friends and family. When the eyes close and blush marks appear, the tone moves closer to romantic or smitten. Faces holding a heart with arms, such as (っ˘з(˘⌣˘ ) ♡, add a sense of giving or embracing. Knowing these parts helps you match the face to the relationship instead of sending something more intense than you meant.",
    faqs: [
      {
        question: "Where should I place a love kaomoji in a message?",
        answer: "Usually at the end, after the kind words, so the text says what you mean and the face adds warmth. Starting with the face works for short replies like good night.",
      },
      {
        question: "Are love kaomoji only for romantic messages?",
        answer: "No. Faces with a single small heart and an open smile read as friendly warmth and suit friends, family, or a thank-you note. Faces with blush marks, closed eyes, or kiss mouths lean romantic, so save those for partners or close jokes.",
      },
      {
        question: "What are love kaomoji for?",
        answer: "For expressing deep affection, romantic feelings, or warm appreciation in chat. They go beyond a plain ❤️ by wrapping the feeling into a whole character pose.",
      },
      {
        question: "How is love kaomoji different from heart kaomoji?",
        answer: "Heart kaomoji broadly covers affection including hearts, kisses, and hugs. Love kaomoji focus specifically on lovestruck, romantic, and deep-affection poses.",
      },
      {
        question: "Are these too romantic for friends?",
        answer: "Some love faces read purely romantic; others work as warm appreciation. Choose softer affection poses for friend appreciation and stronger lovestruck faces for romantic chats.",
      },
      {
        question: "Can I use love kaomoji on Valentine's Day?",
        answer: "Yes, they are perfect for Valentine's messages, love notes, and any moment when you want to go fully romantic.",
      },
    ],
    related: ["/heart-kaomoji", "/kiss-kaomoji", "/shy-kaomoji", "/cute-kaomoji", "/hug-kaomoji", "/heart-emoji"],
  },
  {
    path: "/flower-kaomoji",
    label: "Flower",
    heading: "Flower Kaomoji",
    titleSegment: "Flower Kaomoji (✿◠‿◠)",
    description:
      "Flower kaomoji to copy and paste: sakura and blossom faces like (◕‿◕✿) and (✿◠‿◠), plus ✿ borders for spring messages, bios, and soft captions.",
    intro:
      "Soft flower faces, cherry blossom poses, and floral accents for gentle, pretty messages. Flower and sakura kaomoji use ✿, ❀, and ꕤ glyphs to bring nature and warmth to plain text.",
    group: "browse",
    tags: ["flower", "sakura"],
    howTo: [
      "Pick a face with a single ✿, or one covered in blossoms.",
      "Tap Copy. Flower symbols like ✿ and ❀ copy with the face.",
      "Paste it into a spring message, a caption, or a username.",
    ],
    definition:
      "Flower kaomoji use blossom glyphs like ✿, ❀, and ꕤ woven into text faces and decorative borders. Sakura faces add cherry blossoms, which suit spring messages and anything with a Japanese feel.",
    learnMore:
      "Floral glyphs like ✿ and ❀ entered kaomoji through Japanese mobile culture in the early 2000s, when the limited character sets on flip phones became a creative constraint that drove inventive decoration. Adding a single ✿ to a text face transformed a generic smile into a nature-themed expression. Sakura kaomoji followed the same aesthetic logic, pairing soft cherry-blossom glyphs with gentle eye and mouth marks to evoke the warmth of spring in a single line.\n\nFlower faces add blooms like ✿, ❀, ❁, and ⚘ around or inside a face. A flower on the cheek or ear, as in (✿◠‿◠), reads as gentle and sweet, while a face holding out a flower reads as offering it to someone. Flowers suit thank-you notes, spring posts, birthday wishes, and gentle encouragement. Because some flower symbols are rare, a few may show as empty boxes on older devices; ✿ and ❀ are the most widely supported, so they are the safest choices for messages that need to look right everywhere.",
    faqs: [
      {
        question: "Which flower symbol shows up on most phones?",
        answer: "The ✿ and ❀ blossoms are widely supported on modern iPhone, Android, and desktop fonts. Rarer flowers such as ⚘ may appear as boxes on older devices, so test once by sending to yourself if it matters.",
      },
      {
        question: "What are flower kaomoji used for?",
        answer: "Soft, nature-themed messages: spring greetings, sakura season posts, gentle good mornings, floral aesthetic captions, or any message that should feel warm and fresh.",
      },
      {
        question: "What glyphs appear in flower kaomoji?",
        answer: "Common ones include ✿, ❀, ❁, ꕤ, and various petal-shaped Unicode characters. Sakura kaomoji often layer these for a cherry blossom effect. They all paste as plain text.",
      },
      {
        question: "How is flower different from sparkle?",
        answer: "Flower uses petal and blossom glyphs for a natural, soft aesthetic. Sparkle uses shine and glitter glyphs for a dazzling or magical vibe.",
      },
      {
        question: "Will flower glyphs show on all phones?",
        answer: "Most common flower characters paste well. If a rare petal glyph boxes out, pick a simpler flower face using ✿ or ❀.",
      },
      {
        question: "What is a sakura kaomoji?",
        answer: "Sakura kaomoji are cherry blossom themed text faces, popular during spring in Japan. They share the same soft floral aesthetic as flower kaomoji and are included on this page.",
      },
    ],
    related: ["/sparkle-kaomoji", "/star-kaomoji", "/cute-kaomoji", "/shy-kaomoji", "/love-kaomoji"],
  },
  {
    path: "/kiss-kaomoji",
    label: "Kiss",
    heading: "Kiss Kaomoji",
    titleSegment: "Kiss Kaomoji & Emoticon (ˊᗜˋ*)♡ to Copy",
    description:
      "Kiss emoticon (ˊᗜˋ*)♡ and kiss kaomoji to copy and paste: 370+ blown kisses, sweet pecks, and smooch text faces for goodnight texts, partners, and friends.",
    intro:
      "Blowing kisses, smooch poses, and sweet peck faces. Copy any kiss kaomoji or kiss emoticon in one tap for goodnight messages, love notes, and affectionate friend chats.",
    group: "browse",
    tags: ["kiss"],
    howTo: [
      "Pick a blown kiss for friends, or a real smooch for a partner.",
      "Tap Copy. Hearts and kiss marks come along with the face.",
      "Send it at the end of a goodnight text.",
    ],
    definition:
      "Kiss kaomoji have puckered mouths, blown kisses, and little smooches, often with a ♡ flying off. They say more than a 😘 because you can pick exactly how much you mean it.",
    learnMore:
      "Kiss kaomoji express the gesture rather than the emotion alone, using mouth-shape characters and motion marks to suggest puckering or a blown kiss in progress. The blown-kiss variant, a figure leaning forward with an extended arm, is one of the more expressive kaomoji poses because it implies movement toward the recipient rather than a static expression.\n\nKiss faces rely on the mouth more than the eyes. Shapes like з, 3, ε, and * stand for pursed lips, often with eyes closed as ˘ or ^ to show the moment of the kiss. Adding a heart after the mouth, such as (˘з˘)♡, reads as blowing a kiss across the chat, while two faces leaning together read as a shared kiss. Because the mouth glyph is small, kiss faces can look like a plain smile on some fonts; if the meaning matters, choose a face with a heart beside the mouth so the intent stays clear.",
    faqs: [
      {
        question: "Why does my kiss kaomoji look like a normal smile?",
        answer: "Small mouth glyphs like з or ε can blend in on some fonts. Choose a face with a heart beside the mouth, such as (˘з˘)♡, so the kiss stays obvious.",
      },
      {
        question: "Is a kiss kaomoji okay to send to friends?",
        answer: "A blown kiss like (^з^)-☆ is often used playfully between close friends for thanks or goodbye. If you are unsure how it will land, a love or hug face is a safer warm choice, since kiss faces can read as romantic.",
      },
      {
        question: "When should I use a kiss kaomoji?",
        answer: "For goodnight messages, affectionate hellos, or playful blown-kiss reactions. They work in romantic chats and friendly affection equally well.",
      },
      {
        question: "Is kiss different from heart kaomoji?",
        answer: "Yes. Heart kaomoji broadly covers affection. Kiss kaomoji focus specifically on the kissing expression: puckered mouths and blown-kiss poses.",
      },
      {
        question: "Are kiss faces appropriate in casual chats?",
        answer: "Blown-kiss faces read as friendly and playful with close friends. Save stronger romantic smooch faces for clear romantic contexts.",
      },
      {
        question: "Will kiss kaomoji work in SMS?",
        answer: "Most kiss faces use standard Unicode characters that paste fine in SMS. Very rare symbols may show as boxes on older devices, so pick a simpler face if that happens.",
      },
    ],
    related: ["/heart-kaomoji", "/love-kaomoji", "/shy-kaomoji", "/cute-kaomoji", "/wink-kaomoji"],
  },
  {
    path: "/smile-kaomoji",
    label: "Smile",
    heading: "Smile Kaomoji",
    titleSegment: "Smile Kaomoji (﹡ᵕ꒳ᵕ﹡)",
    description:
      "Smile kaomoji to copy and paste: soft grins and calm, friendly faces like (◕‿◕) for hellos, thank-yous, and messages that just need to sound kind.",
    intro:
      "Warm smiles and gentle grins for everyday friendly messages. One tap to copy. Smile kaomoji cover the broad soft-smile mood, from tiny resting smiles to warm welcoming grins.",
    group: "browse",
    tags: ["smile"],
    howTo: [
      "Pick a small, quiet smile or a wide one.",
      "Tap Copy; the whole smile, cheeks included, goes to your clipboard.",
      "Paste as a soft positive reaction or a friendly standalone message.",
    ],
    definition:
      "Smile kaomoji are calm and friendly: curved mouths, soft eyes, no shouting. They are quieter than happy cheers and much calmer than excited faces.",
    learnMore:
      "Smile kaomoji represent the baseline of the kaomoji vocabulary: the simple curved mouth between eye characters is the starting point from which almost all other expressions diverge. The (◡‿◡) and ( ˙‿˙ ) patterns have been in use since the earliest days of Japanese text culture and remain among the most universally recognized text faces.\n\nSmall changes shift a smile's tone. Closed crescent eyes, as in (◡‿◡), feel content and relaxed; open dot eyes with a wide mouth, like (・▽・), feel brighter and more talkative. Adding blush marks makes a smile shy or affectionate, and a ✿ or ♪ beside it adds a cheerful, decorative touch. If you want the face to support your message rather than take it over, keep it short and simple.\n\nA plain smiling face is the most versatile tone marker in this collection. Curved eyes drawn with ^ ^ show a relaxed grin, while open eyes paired with a ▽ mouth look brighter and more outgoing. Because a smile carries little extra meaning, it fits almost anywhere: confirming a plan, ending a polite request, or keeping a short reply from sounding cold.",
    faqs: [
      {
        question: "Is a smile kaomoji too casual for customer messages?",
        answer:
          "A simple one like (^_^) is usually fine in friendly support or community chats. Avoid sparkly or elaborate faces in formal email, where a warm sentence does the same job.",
      },
      {
        question: "Which smile kaomoji suits a simple thank-you?",
        answer: "A gentle closed-eye smile such as (◡‿◡) or (´▽`) works well. It adds warmth to \"thanks\" without making the message feel overexcited.",
      },
      {
        question: "Are smile kaomoji different from happy kaomoji?",
        answer: "Happy kaomoji include cheers, waves, and upbeat celebrations. Smile kaomoji are quieter, a warm grin without the loud cheer energy.",
      },
      {
        question: "When should I use a smile kaomoji?",
        answer: "For friendly acknowledgments, soft positive reactions, or warming up a neutral message. A smile face adds warmth without escalating the mood.",
      },
      {
        question: "Can I use smile kaomoji in work messages?",
        answer: "Gentle soft smiles are usually acceptable in casual work chats. Stick to simple, clean faces without unusual glyphs in more formal threads.",
      },
      {
        question: "Is there a difference between smiley face and smile kaomoji?",
        answer: "Smiley faces usually means the broad category of happy text faces. On this site, smile kaomoji focuses on the quiet grin and warm expression, not the full happy cheer category.",
      },
      {
        question: "Are smiling kaomoji the same as smile kaomoji?",
        answer:
          "Yes. Smiling kaomoji, smile kaomoji, and kaomoji smiling all point to the same gentle, closed-mouth or soft-grin faces collected here.",
      },
    ],
    related: ["/happy-kaomoji", "/giggling-kaomoji", "/cute-kaomoji", "/excited-kaomoji", "/wink-kaomoji", "/smiley-face-emoji"],
  },
  {
    path: "/excited-kaomoji",
    label: "Excited",
    heading: "Excited Kaomoji",
    titleSegment: "Excited Kaomoji ヽ(✿゚▽゚)ノ",
    description:
      "Excited kaomoji to copy and paste: arms-up, sparkly-eyed faces like ＼(≧▽≦)／ for good news, big announcements, and anything you have been waiting for.",
    intro:
      "Arms-up, wide-eyed, and bursting-with-energy faces for genuine excitement. Tap to copy. Excited kaomoji bring the hype when a simple smile is not enough.",
    group: "browse",
    tags: ["excited"],
    howTo: [
      "Pick the excitement level you need: contained giddiness or full arms-flailing hype.",
      "Tap Copy to grab the face with arms and all.",
      "Paste as your reaction to good news, an announcement, or a hype moment.",
    ],
    definition:
      "Excited kaomoji can barely sit still: arms thrown up, sparkly eyes, and plenty of ✧. Use them when you want to jump up and down a little.",
    learnMore:
      "Excited kaomoji are among the most arm-heavy in the kaomoji vocabulary. The high-energy expression almost always involves raised or spread characters at the edges. This mirrors the physical experience of excitement: arms go up, the body opens outward. Characters like ヽ, ノ, and \\(^o^)/ translate that physical open-armed gesture directly into plain text.\n\nExcitement in a text face comes mostly from motion and brightness. Raised arms built from ヽ and ノ or  o/ show a figure jumping up, sparkle marks like ✧ and ☆ add a glow around the face, and wide open mouths such as ▽ or ∀ read as a shout of joy. The more pieces a face has around the eyes, the louder it feels. That makes excited faces useful for scaling your reaction: a small (≧▽≦) suits good news from a friend, while a face with both arms up and sparkles suits a launch, a win, or a long-awaited announcement.\n\nExcited faces read best at the start or end of a short message rather than in the middle of a long paragraph, where the energy gets lost. They also pair well with exclamation-free sentences: the face supplies the volume, so the words can stay calm and clear. If you are cheering someone else on, put the face after their name so it reads as directed at them.",
    faqs: [
      {
        question: "How do I pick an excited kaomoji that is not too loud?",
        answer: "Choose a face without raised arms or sparkle marks, such as (＾▽＾) or (≧▽≦). Those show happy energy while staying compact. Faces with ヽ arms, ✧ sparkles, and wide mouths are better for big news or celebrations.",
      },
      {
        question: "When should I use an excited kaomoji?",
        answer: "When something genuinely makes you want to jump and cheer: good news, an event you've been waiting for, or any moment where energy should come through in text.",
      },
      {
        question: "Are excited faces the same as happy?",
        answer: "Happy is the broad positive category. Excited is specifically high-energy enthusiasm, more dynamic and intense than a calm smile or a warm cheer.",
      },
      {
        question: "Do excited kaomoji have arms?",
        answer: "Many do. Raised arms and dynamic poses are a hallmark of the excited expression, and those characters paste as plain text on all modern devices.",
      },
      {
        question: "Can I use excited kaomoji in Discord?",
        answer: "Yes. Discord supports Unicode kaomoji well. These faces paste cleanly in messages, servers, and DMs.",
      },
      {
        question: "Where can I find cheering kaomoji?",
        answer:
          "Cheering faces with raised arms, like ＼(^o^)／, are here with the other excited faces. For calmer approval, try thumbs-up kaomoji.",
      },
    ],
    related: ["/happy-kaomoji", "/giggling-kaomoji", "/smile-kaomoji", "/cute-kaomoji", "/dance-kaomoji", "/running-kaomoji"],
  },
  {
    path: "/nervous-kaomoji",
    label: "Nervous",
    heading: "Nervous Kaomoji",
    titleSegment: "Nervous Kaomoji (;´・ω・)",
    description:
      "Nervous kaomoji to copy and paste: sweat-drop faces like (；・∀・) for exams, first dates, awkward texts, and those \"I just hit send\" moments.",
    intro:
      "Worried eyes, trembling hands, and tense, waiting faces for the moments before exam results, a job reply, or a big announcement. Nervous kaomoji run from a small flutter of worry to a full anxiety spiral, and every one copies in one tap. For the light, laugh-it-off kind of awkward, the sweat-drop faces have their own page.",
    group: "browse",
    tags: ["nervous"],
    howTo: [
      "Pick a face that matches your nerves: mild uneasy look or full sweat-drop panic.",
      "Tap Copy. Sweat drops like ; are part of the face, so they come along too.",
      "Paste as your honest reaction to a stressful or uncertain moment.",
    ],
    definition:
      "Nervous kaomoji sweat. Look for ; drops, tight mouths, and eyes darting sideways. They show worry better than typing \"lol I'm fine.\"",
    learnMore:
      "Nervous kaomoji draw worry with motion and posture: trembling lines like ((( ))) around the face, eyes that dart sideways (・・;), and hands pulled close to the chest. In manga, the same cues mark a character who is waiting for something bad to happen rather than reacting to a slip.\n\nPick by intensity. Glancing eyes are mild unease, the kind you send while waiting for a reply. Shaking marks and wide eyes suggest real anxiety before a test or an interview. Choosing a milder face keeps a small worry from sounding more dramatic than it is.\n\n## The marks that make a nervous kaomoji\n\nNervous faces rely on sweat, tense eyes, and shaky lines.\n\n; is the classic sweat drop, borrowed from manga. ； is the fullwidth semicolon (U+FF1B), a bigger version of the same drop. Several drops, as in ;;;;, push the feeling from uneasy to panicked.\n(´･_･\\`) uses backtick and acute accent marks as tense brow or cheek lines, with small ･ eyes and a flat mouth. It looks like someone trying to stay calm.\n(；・∀・) smiles while sweating, which reads as nervous laughter or an awkward save.\n((( ))) lines around a face suggest trembling.\n\nThe mouth matters too. A flat _ mouth looks worried. A wobbly mouth looks unsure. A forced smile with sweat looks like someone hiding nerves.\n\n## Nervous kaomoji for real situations\n\nThese lines show nerves without a long explanation:\n\nWaiting for results: \"results come out at 5... I'm not ready (´･_･\\`)\"\nBefore a first date: \"leaving now, wish me luck (；・∀・)\"\nAfter sending a risky text: \"did I just send that to the wrong chat? ;;;;\"\nAdmitting a small mistake: \"I may have forgotten to attach the file (^_^;)\"\n\nMatch the strength of the face to the moment. One sweat drop fits a small worry. Several drops fit a joke about panic.\n\n## How sweat marks render\n\nThe semicolon sweat drop is plain ASCII, so it shows everywhere. The fullwidth ； is standard on modern phones but can look wider in Japanese fonts. Trembling lines made from parentheses are safe. Rare combining marks around the eyes are the main risk.\n\nIf a nervous face breaks, use a simple (;_;) or (´･_･\\`). For a laugh-it-off slip, the lighter faces on [sweat kaomoji](/sweat-kaomoji/) fit better. For bashful nerves with a blush, try [shy kaomoji](/shy-kaomoji/). For fear rather than worry, see [scared kaomoji](/scared-kaomoji/).",
    faqs: [
      {
        question: "What is the difference between nervous and sweat kaomoji here?",
        answer:
          "Nervous faces show worry about something still ahead: shaking, glancing eyes, hands held close. Faces whose whole point is the ; drop after a small slip live on [sweat kaomoji](/sweat-kaomoji/), so the two lists stay distinct.",
      },
      {
        question: "When should I use a nervous kaomoji?",
        answer: "For waiting on news, admitting a mistake, social awkwardness, or any message where you want to show genuine nervousness without a long explanation.",
      },
      {
        question: "Is nervous different from shy on this site?",
        answer: "Shy is bashful and blushy, with social nerves tied to self-consciousness. Nervous is broader anxiety and unease, without the blush-and-cute framing.",
      },
      {
        question: "Can nervous faces come across as too dramatic?",
        answer: "They can in light chat. Use milder anxious faces for small worries; stronger panic faces only when the drama is intentional or playful.",
      },
      {
        question: "Do sweat-drop characters paste everywhere?",
        answer: "Most sweat marks use standard Unicode and paste fine. If a drop shows a box, pick a nervous face built from more common characters.",
      },
    ],
    related: ["/sweat-kaomoji", "/shy-kaomoji", "/confused-kaomoji", "/sad-kaomoji", "/crying-kaomoji", "/thinking-kaomoji"],
  },
  {
    path: "/sweat-kaomoji",
    label: "Sweat",
    heading: "Sweat Kaomoji",
    titleSegment: "Sweat Kaomoji (^_^;)",
    description:
      "Sweat kaomoji to copy and paste: sweat-drop faces like (^_^;) and (^^;)ｱｾｱｾ for awkward laughs, oops moments, heat, and hard work. 200+ sweating text faces.",
    intro:
      "Sweat kaomoji put a drop of sweat beside the face: the awkward laugh after a typo, the \"ahaha… about that\" reply, or a face melting in summer heat. Every sweating face here carries a visible drop, from a tiny ; to a full 💦 splash, ready to copy in one tap.",
    group: "browse",
    tags: ["sweat"],
    faceGroups: [
      { id: "splash", heading: "Splashing sweat 💦", glyphs: ["💦"] },
      { id: "ase", heading: "Flustered ｱｾｱｾ faces", glyphs: ["ｱｾ", "あせ", "焦"] },
      { id: "drop", heading: "Classic sweat-drop kaomoji (^_^;)", glyphs: [";", "；", "٥"] },
    ],
    howTo: [
      "Decide how big the sweat should be: a single ; for a small slip, ｱｾｱｾ for flustered rushing, or 💦 for heat and hard effort.",
      "Tap Copy. The drop is part of the face string, so it pastes in the right spot.",
      "Send it after an awkward admission, a late reply, or a \"whew, made it\" update.",
    ],
    definition:
      "A sweat kaomoji is a text face with a sweat mark added, usually ; or ； beside the eyes, ٥ on the cheek, or 💦 in the air. The drop changes the tone from plain to awkward, flustered, or overheated without changing the eyes or mouth.",
    learnMore:
      "The sweat drop is one of the oldest conventions borrowed from manga: a single bead at the temple tells the reader a character is caught out, embarrassed, or laughing it off. In text, the semicolon took that job because its shape looks like a falling drop. Put it after a calm face, as in (^_^;), and the smile turns into a polite, slightly strained one.\n\nPlacement matters. A drop on the outside of the bracket, like (^^;), reads as a light \"oops\". Drops inside the face, as in (；・∀・), feel closer and more flustered. The katakana ｱｾｱｾ (ase ase) is the sound of panicked sweating, so faces like (;^_^A ｱｾｱｾ･･･ suit a rushed apology or a deadline sprint. The 💦 splash is the loudest option and also works literally, for hot weather, a workout, or spicy food.\n\nSweat is not the same as fear. Use these faces for awkward, sheepish, or overheated moments. When the feeling is real worry about what happens next, [nervous kaomoji](/nervous-kaomoji/) fit better; for blushing embarrassment, try [shy kaomoji](/shy-kaomoji/).",
    faqs: [
      {
        question: "Is \"kaomoji sweat\" the same as sweat kaomoji?",
        answer:
          "Yes. Both phrases, along with sweating kaomoji, describe text faces with a sweat drop, like (^_^;) or (；´▽`). They are all collected on this page.",
      },
      {
        question: "What does ｱｾｱｾ mean next to a face?",
        answer:
          "ｱｾｱｾ (ase ase) is Japanese for the feeling of sweating in a rush or panic. Adding it to a face says you are flustered, hurrying, or trying to cover a small mistake.",
      },
      {
        question: "How is a sweat kaomoji different from a nervous kaomoji?",
        answer:
          "Sweat faces are mostly about awkwardness: a sheepish laugh, an oops, or literal heat. Nervous faces focus on worry and anxiety about something uncertain. A single drop with a smile is sweat; tense eyes and shaking marks are nervous.",
      },
      {
        question: "Can I use the 💦 sweat faces for hot weather or the gym?",
        answer:
          "Yes. The splash style reads literally as well as emotionally, so it works for a summer heat post, a hard workout, or a very spicy meal.",
      },
      {
        question: "Why do some sweat drops look like a small hand or letter?",
        answer:
          "Faces such as (;^_^A use the letter A as a hand wiping sweat from the forehead. The ٥ mark is an Arabic-script character chosen because it looks like a round drop on the cheek.",
      },
      {
        question: "Where are worried or anxious faces?",
        answer:
          "Real worry has its own collection on the nervous kaomoji page. This page keeps to the awkward, sheepish sweat-drop look, so the two sets do not overlap.",
      },
    ],
    related: ["/nervous-kaomoji", "/shy-kaomoji", "/sorry-kaomoji", "/giggling-kaomoji", "/confused-kaomoji"],
  },
  {
    path: "/aesthetic-kaomoji",
    label: "Aesthetic",
    heading: "Aesthetic Kaomoji",
    titleSegment: "Aesthetic Kaomoji ꒰ ᵕ ᵕ ꒱",
    description:
      "Aesthetic kaomoji to copy and paste: soft ꒰ ꒱ bracket faces, ribbon 🎀 bows, fluffy ( ⸝⸝´꒳`⸝⸝) blushes, and dreamy ✧ text faces for bios, captions, and posts.",
    intro:
      "Aesthetic kaomoji are the soft, decorated side of text faces: rounded ꒰ ꒱ brackets, tiny ⸝⸝ blush marks, ribbon bows, and dreamy sparkles that look good in a bio or caption. Pick a pastel, styled face and tap it to copy.",
    group: "browse",
    tags: ["ribbon", "fluffy", "dreamy"],
    faceGroups: [
      { id: "ribbon", heading: "Ribbon & bow faces 🎀", glyphs: ["🎀", "ೀ", "ʚ", "ɞ", "୨୧", "⑅"] },
      { id: "bracket", heading: "Soft bracket faces ꒰ ꒱", glyphs: ["꒰", "꒱", "໒", "ঌ"] },
      { id: "blush", heading: "Fluffy blush faces ⸝⸝", glyphs: ["⸝⸝", "もふ", "ﾓﾌ", "˶"] },
      { id: "dreamy", heading: "Dreamy sparkle faces ✧", glyphs: ["✧", "✨", "⋆", "˚", "𓂃", "♡"] },
    ],
    howTo: [
      "Pick a style first: ribbon bows, soft ꒰ ꒱ brackets, fluffy blush, or dreamy sparkles.",
      "Tap Copy, then paste it into your bio, caption, or display name and check how it looks there.",
      "Keep one or two aesthetic faces per line; several in a row can crowd a small profile field.",
    ],
    definition:
      "Aesthetic kaomoji are text faces styled for looks as much as feeling. They swap plain round brackets for decorative ones like ꒰ ꒱, add soft cheek marks such as ⸝⸝ or ˶, and finish with bows, hearts, or sparkles. The mood is gentle and calm rather than loud.",
    learnMore:
      "The aesthetic style grew out of soft and pastel social media trends, where people wanted text that matched a curated feed. Instead of building a new face, creators decorated familiar ones. Round brackets became ꒰ ꒱ (characters from the Yi script that look like puffy cheeks), plain blush became tiny ⸝⸝ strokes, and small marks like ⑅ or ೀ became bows tied beside the face.\n\nThree details make a face read as aesthetic. Small, low features, such as ᵕ ᵕ eyes or a ꒳ mouth, keep it quiet. Light framing, like ⋆ or ˚ placed around the face, adds air without clutter. And a single accent, often 🎀 or ♡, gives it a finishing touch. Faces built this way suit profile bios, story captions, and username decoration better than a busy reaction face.\n\nFor broader cute faces with big smiles and hugs, see [cute kaomoji](/cute-kaomoji/). For glitter-heavy faces, try [sparkle kaomoji](/sparkle-kaomoji/), and for lines to frame your bio, use [kaomoji borders](/border-kaomoji/). If you want ready-made pastel bio layouts that pair one face with a divider, the [soft kaomoji copy and paste guide](/guides/kaomoji-soft-copy/) walks through them step by step.",
    faqs: [
      {
        question: "What makes a kaomoji \"aesthetic\" instead of just cute?",
        answer:
          "Cute faces can be loud and bouncy. Aesthetic faces are quieter and more decorated: soft brackets like ꒰ ꒱, tiny blush marks, bows, and sparkles arranged for how they look in a bio or caption.",
      },
      {
        question: "Is kaomoji aesthetic the same as aesthetic kaomoji?",
        answer:
          "Yes. Both searches mean the same soft, styled text faces, and this page collects them in one place.",
      },
      {
        question: "What are the ꒰ ꒱ brackets in aesthetic faces?",
        answer:
          "They are characters from the Yi script. Their rounded, puffy shape looks softer than ( ), so they are a favorite frame for pastel and soft-style kaomoji.",
      },
      {
        question: "Will aesthetic kaomoji show up in my Instagram or TikTok bio?",
        answer:
          "Most do, because they are standard Unicode. A few rare marks can show as boxes on older phones, so paste once and preview your profile before saving.",
      },
      {
        question: "Where can I find a ribbon bow kaomoji?",
        answer:
          "Look in the ribbon section at the top of this page for faces with 🎀, ⑅, or ೀ bows. For bowing as a polite gesture, like m(_ _)m, use the bowing kaomoji page instead.",
      },
    ],
    related: ["/cute-kaomoji", "/sparkle-kaomoji", "/flower-kaomoji", "/uwu-kaomoji", "/border-kaomoji", "/cute-symbols"],
  },
  {
    path: "/animal-kaomoji",
    label: "Animals",
    heading: "Animal Kaomoji",
    titleSegment: "Animal Kaomoji ʕ•ᴥ•ʔ (=^･ω･^=)",
    description:
      "Animal kaomoji to copy and paste: pigs (￣(oo)￣), seals ( ´ω`っ)3, foxes ^･ω･^, plus quick links to cat, dog, bunny, bear, and fish kaomoji collections.",
    intro:
      "Every animal kaomoji family in one place. Jump to a dedicated page for cats, dogs, bunnies, bears, or fish, or scroll down for the animals that do not have their own page yet: pigs, seals, foxes, and mixed critters. Tap any face to copy it.",
    group: "browse",
    tags: ["animal", "pig", "seal", "fox"],
    faceGroups: [
      { id: "pig", heading: "Pig kaomoji 🐽", glyphs: ["🐽", "(oo)", "(00)", "⚇"] },
      { id: "seal", heading: "Seal kaomoji ( ´ω`っ)3", glyphs: ["З", ")3", "3", "ε("] },
      { id: "fox", heading: "Fox kaomoji ^･ω･^", glyphs: ["◝", "^･", "^◕", "^˘", "^-"] },
    ],
    howTo: [
      "Want a cat, dog, bunny, bear, or fish? Use the matching link below for the full collection.",
      "For pigs, seals, and foxes, scroll the sections on this page and tap Copy on the face you like.",
      "Paste it into chat, a pet photo caption, or a username; most animal faces are a single line.",
    ],
    definition:
      "Animal kaomoji are text faces that suggest a specific creature through one or two signature characters: ᴥ for a muzzle, ω for a cat mouth, (oo) for a pig snout, ㅅ for a bunny nose, or ><((( for a fish body. Swap the signature piece and the same eyes become a different animal.",
    learnMore:
      "Most animals in kaomoji are recognized by one detail. Bears use the ʕ ʔ ears and ᴥ snout, as in ʕ•ᴥ•ʔ. Cats use =^ ^= whiskers and an ω mouth. Dogs lean on floppy U ears, as in (U・x・U), while bunnies use ㅅ or ᐢ ᐢ ears. Pigs swap in a snout made from (oo) or 🐽, seals lie on their side with っ )3, and foxes keep pointed ^ ^ ears around a small face.\n\nThe biggest animal families have their own pages so you can browse them fully: [cat kaomoji](/cat-kaomoji/), [dog kaomoji](/dog-kaomoji/), [bunny kaomoji](/bunny-kaomoji/), [bear kaomoji](/bear-kaomoji/), and [fish kaomoji](/fish-kaomoji/). The grid on this page covers the rest, so you are not scrolling past hundreds of cats to find a pig.\n\nBats appear in the library only as Halloween decorations beside human faces, not as their own animal faces, so they live on [Halloween kaomoji](/halloween-kaomoji/).",
    faqs: [
      {
        question: "Which animal kaomoji have their own pages?",
        answer:
          "Cats, dogs, bunnies, bears, and fish each have a dedicated collection, linked from this page. This page shows the animals that do not, including pigs, seals, and foxes.",
      },
      {
        question: "How do I make a pig kaomoji?",
        answer:
          "Put a snout in the middle of the face: (oo), (00), or the 🐽 emoji. For example, (￣(oo)￣) and (◕🐽◕) both read as pigs.",
      },
      {
        question: "What does the ( ´ω`っ)3 seal kaomoji mean?",
        answer:
          "It is a seal lying on its side, with っ as a flipper and 3 or З as the tail. People use it for lazy, relaxed, or flopped-over moods.",
      },
      {
        question: "Are fox kaomoji different from cat kaomoji?",
        answer:
          "They overlap. Fox faces usually skip the = whiskers and keep sharp ^ ^ ears around a small face, like ^･ω･^, so they look a little slyer than a round cat face.",
      },
      {
        question: "Can I use these faces for a pet photo or username?",
        answer:
          "Yes. Most of these faces fit on one short line, so they work well in a pet photo caption, a game username, or a group chat nickname. Preview it once, since a few rare symbols may show as boxes on older phones.",
      },
    ],
    related: ["/cat-kaomoji", "/dog-kaomoji", "/bunny-kaomoji", "/bear-kaomoji", "/fish-kaomoji", "/food-kaomoji", "/cat-emoji"],
  },
  {
    path: "/wink-kaomoji",
    label: "Wink",
    heading: "Wink Kaomoji",
    titleSegment: "Wink Kaomoji & Emoticon (｡•̀ᴗ-)✧ to Copy",
    description:
      "Wink emoticon (｡•̀ᴗ-)✧ and wink kaomoji to copy and paste: 160+ one-eyed text faces for jokes, light teasing, and playful replies in any chat or bio.",
    intro:
      "Playful wink kaomoji and wink emoticon faces for teasing messages, inside jokes, and light replies. Tap to copy. A winking face keeps any reply friendly.",
    group: "browse",
    tags: ["wink"],
    howTo: [
      "Choose a friendly wink for friends and coworkers, and save the flirty ones for someone who will get it.",
      "Tap Copy, then paste it right after the joke.",
      "Use it to show you are kidding, so a tease does not get taken the wrong way.",
    ],
    definition:
      "Wink kaomoji close one eye and keep the other open. They say \"just kidding,\" \"you know what I mean,\" or, with the right person, a little flirt.",
    learnMore:
      "The wink kaomoji achieves its effect through asymmetry: one eye closes while the other stays open, creating an imbalance that the face-reading part of the brain immediately recognizes as intentional. In kaomoji, this is usually achieved by using an open eye character on one side and a dash or arc on the other, a minimal change with a clear meaning shift.\n\nCommon wink parts include ‿ or ᴗ for the mouth, - or ~ for the closed eye, and ✧ or ☆ thrown out from the eye as a sparkle, as in (｡•̀ᴗ-)✧. That sparkle version is the classic 'leave it to me' wink and works well when you agree to do someone a favor. A wink can also soften a joke so it does not read as mean: 'You're late again (^_~)' sounds friendly, while the same line without the face can sound like a complaint. In work chats, keep winks for colleagues you know well, because a wink can read as flirty to someone who does not know your style.\n\nA wink is made by giving the two eyes different shapes, such as one open o and one closed ー or ^. That small mismatch suggests a shared secret or a playful hint. Adding a star ☆ near the closed eye makes the face feel more flirtatious or showy. Use winks to soften teasing or signal that a statement should not be taken literally.",
    faqs: [
      {
        question: "Can a wink kaomoji seem flirty?",
        answer:
          "It can, especially with stars or hearts nearby. For a neutral \"just kidding\" tone, choose a simple wink without extra decoration and keep the surrounding words casual.",
      },
      {
        question: "When should I send a wink kaomoji?",
        answer: "After a joke, a light tease, or a playful hint. A wink signals \"I'm messing with you\" or \"you know what I mean\" without being heavy about it.",
      },
      {
        question: "Are wink faces flirty?",
        answer: "They can be, but wink kaomoji also work as playful teasing between friends. Match the energy of the conversation. A wink in a friendly chat is rarely misread.",
      },
      {
        question: "How is wink different from smug?",
        answer: "Smug is self-satisfied and knowing. Wink is lighter and more playfully friendly, without the superior undertone.",
      },
      {
        question: "Do wink kaomoji paste correctly on mobile?",
        answer: "Yes. The one-eye-closed effect uses standard Unicode characters that paste on iOS, Android, and desktop without issues.",
      },
    ],
    related: ["/smug-kaomoji", "/smile-kaomoji", "/shy-kaomoji", "/cute-kaomoji"],
  },
  {
    path: "/thumbs-up-kaomoji",
    label: "Thumbs Up",
    heading: "Thumbs Up Kaomoji",
    titleSegment: "Thumbs Up Kaomoji (b ^_^ )b",
    description:
      "Thumbs up kaomoji and OK faces to copy and paste, for saying yes, nice work, or sounds good with a little more warmth than a plain 👍.",
    intro:
      "Kaomoji thumbs up and OK reactions for when a plain \"yes\" feels flat. Tap to copy. This page covers thumbs-up poses and OK-gesture kaomoji that signal agreement, confirmation, and encouragement.",
    group: "browse",
    tags: ["thumbs up", "ok"],
    howTo: [
      "Pick a face that matches your level of approval: a subtle OK circle or an enthusiastic thumbs-up pose.",
      "Tap Copy to grab the full character string.",
      "Paste after a message you agree with, or as a standalone reaction to good news.",
    ],
    definition:
      "Thumbs-up and OK kaomoji are a 👍 with a face attached. Use them to say yes, nice work, or sounds good when a plain thumbs-up feels a bit cold.",
    learnMore:
      "Thumbs-up kaomoji use the b or ᕙ character as the raised thumb placed at the arm position in the standard kaomoji frame. The b character is particularly elegant because it reads as a thumb visually while also being a basic keyboard character that pastes cleanly on all devices. The OK variant uses circle-shaped characters to form the approval gesture.\n\nA thumbs-up face is mostly about acknowledgment. It closes a loop (\"got it,\" \"sounds good,\" \"done\") without adding a full sentence. Faces that pair the thumb with a wink or a grin feel more enthusiastic, while a plain face with 👍-style ｂ or ɖ characters reads as a calm confirmation. Because they are text, these faces avoid the mixed tone some people associate with the single thumbs-up emoji.",
    faqs: [
      {
        question: "Is a thumbs-up kaomoji friendlier than the thumbs-up emoji?",
        answer: "For many people, yes. A lone emoji thumb can feel curt in some chats, while a text face adds eyes and a smile, so the approval reads as warm rather than dismissive.",
      },
      {
        question: "When should I use a thumbs-up kaomoji?",
        answer:
          "For agreement, approval, or a quick \"good job\" without typing a full reply. They land well after announcements, finished tasks, or anything you want to endorse.",
      },
      {
        question: "What is an OK kaomoji?",
        answer:
          "An OK kaomoji uses gestures that signal approval or confirmation: circles, raised arms, or an affirming pose. This page combines thumbs-up and OK poses so both search terms land in one place.",
      },
      {
        question: "How is thumbs up different from excited kaomoji?",
        answer:
          "Thumbs-up is calm approval. Excited is high-energy hype with arms waving. Use thumbs-up for a cool nod; use excited when you want the enthusiasm to show.",
      },
      {
        question: "Do these paste on mobile?",
        answer:
          "Yes. All characters are standard Unicode that copy cleanly on iOS and Android. Paste into chat, a reply, or a caption.",
      },
    ],
    related: ["/excited-kaomoji", "/happy-kaomoji", "/waving-kaomoji", "/birthday-kaomoji", "/bowing-kaomoji"],
  },
  {
    path: "/bowing-kaomoji",
    label: "Bowing",
    heading: "Bowing Kaomoji",
    titleSegment: "Bowing Kaomoji m(_ _)m",
    description:
      "Bowing kaomoji m(_ _)m to copy and paste: polite nods, deep bows, and full dogeza for thank-yous, apologies, and asking someone a favor.",
    intro:
      "Respectful bows (bow kaomoji, including aesthetic 🎀-style bows), thank-you gestures, and deep dogeza poses for formal and sincere moments. Tap to copy. Bowing kaomoji carry real cultural weight in Japanese internet culture, where a bow communicates gratitude, apology, or deep respect in a way a plain \"thanks\" cannot.",
    group: "browse",
    tags: ["bow", "bowing", "dogeza"],
    howTo: [
      "Choose a bow depth: a light nod, the classic m(_ _)m, or a full dogeza (forehead to floor).",
      "Tap Copy to get the full character string on your clipboard.",
      "Paste at the end of a thank-you message or apology for extra sincerity.",
    ],
    definition:
      "Bowing kaomoji use spread arms and a lowered head position to show the bow shape in text. Dogeza, the deepest formal bow in Japanese culture, appears as a figure flat on the floor. Use these when tone matters and a word alone feels insufficient.",
    learnMore:
      "The bow is one of Japan's most socially loaded gestures, with angle and duration communicating different degrees of respect and formality. Kaomoji preserved that nuance in text form: a gentle nod uses a compact character set, while dogeza, forehead to floor, uses a wider prostrate shape. The m(_ _)m format in particular became recognizable across the internet as a signal of honest rather than perfunctory gratitude.\n\nBowing faces come from Japanese etiquette, where the depth of a bow reflects how much respect or apology is meant. In text, a deep bow is often drawn as a body folded on the ground, such as m(_ _)m with hands placed on either side. Lighter versions simply lower the head. Matching the depth to the situation keeps an apology sincere rather than theatrical.",
    faqs: [
      {
        question: "What do the m characters in m(_ _)m represent?",
        answer:
          "They are hands resting on the floor in front of a deeply bowed head. Together with the lowered eyes, they show a formal gesture of thanks or apology.",
      },
      {
        question: "What does m(_ _)m mean?",
        answer:
          "The lowercase m arms are bent at the elbow in a bow, and the _ _ marks in the middle represent a face turned downward in respect. Together they form the classic text bow of gratitude or apology.",
      },
      {
        question: "When should I use a bowing kaomoji?",
        answer:
          "After a sincere thank-you, an apology, or at the end of a formal request. In Japanese internet culture a bow signals genuine feeling rather than a casual nod.",
      },
      {
        question: "What is a dogeza kaomoji?",
        answer:
          "Dogeza is the deepest bow in Japanese etiquette, forehead to the floor. Dogeza kaomoji show a figure fully prostrate, used for very serious apologies or over-the-top humorous gratitude.",
      },
      {
        question: "Can I use bowing kaomoji in non-Japanese chats?",
        answer:
          "Yes. Most readers recognize the bow gesture even without the cultural context. Pair it with a word or two if needed, but the shape reads clearly as respect or thanks.",
      },
      {
        question: "Is a ribbon bow kaomoji the same as a bowing kaomoji?",
        answer:
          "No. A bowing kaomoji shows a person bending politely, like m(_ _)m. A ribbon bow is the 🎀 decoration, and those faces are on the aesthetic kaomoji page in the ribbon section.",
      },
    ],
    related: ["/thank-you-kaomoji", "/sorry-kaomoji", "/waving-kaomoji", "/shy-kaomoji", "/heart-kaomoji", "/hug-kaomoji"],
  },
  {
    path: "/running-kaomoji",
    label: "Running",
    heading: "Running Kaomoji",
    titleSegment: "Running Kaomoji ε=ε=┌( >_<)┘",
    description:
      "Running kaomoji ε=ε=┌( >_<)┘ to copy and paste: dashing, sprinting, and running-late faces for \"brb\", escaping chores, or rushing out the door.",
    intro:
      "Dashing, sprinting, and zoom-off action faces for when you are out the door. Tap to copy. Running kaomoji use ε= motion marks and a leaning pose to show speed and urgency in a single line of text.",
    group: "browse",
    tags: ["run", "running", "dash"],
    howTo: [
      "Pick a running pose: a calm jog, a panicked ε=ε= dash, or a triumphant sprint.",
      "Tap Copy to grab the full multi-character string.",
      "Paste as a standalone reaction or after a message about leaving, rushing, or escaping.",
    ],
    definition:
      "Running kaomoji use ε= speed marks and a forward-leaning body pose to show motion. The direction and body tilt signal whether the feeling is energetic or frantic. They cover everything from a casual jog to a full-speed panic-dash.",
    learnMore:
      "The ε= character is a Japanese typographic convention for motion or breath rather than a standard symbol repurposed by coincidence. It appears in Japanese writing to suggest running, panting, or fast movement in the same way an English speaker might write \"whoosh.\" Placed before a running figure, a single ε marks a jog; two marks like ε=ε= signal a full sprint, giving these faces an unusually clear intensity scale in just a few characters.\n\nRunning faces show motion through trailing lines and tilted bodies. Marks like ε=, ≡, and =3 sit behind the figure to show speed, while legs and arms built from ┌, ┘, and ノ show stride. Direction matters: dust trails on the left mean the figure runs to the right, toward the end of the message, which reads as rushing off to do something. A face running away from a word, like a deadline or a spider, makes a quick joke without extra explanation.\n\nRunning kaomoji are handy in chat for saying you are leaving, late, or hurrying. Pair one with a short note, such as brb or on my way, so the meaning is clear. They also work in gaming chats to show retreat, and in fitness posts to mark a run or workout.\n\nSome running faces are long, so they may wrap onto two lines on narrow phone screens. If that happens, choose a shorter version with fewer dust marks, which keeps the figure and trail together.",
    faqs: [
      {
        question: "Do running kaomoji work in usernames?",
        answer: "Short ones can, such as ε=┌(^-^)┘, but many sites limit symbols in names. Test one first; dust trails with ε and ≡ are often allowed where box-drawing legs are not.",
      },
      {
        question: "What running kaomoji can I use to say I am late?",
        answer: "A dashing face like ε=ε=┌( >_<)┘ or ┌(;°Д°)┘ reads as rushing in a panic. Put it after a short line such as running late, be there in 5 so the face adds urgency without replacing the message.",
      },
      {
        question: "What does ε=ε=┌( >_<)┘ mean?",
        answer:
          "The ε= marks are Japanese text shorthand for motion or speed, like exhaust puffs. ┌( >_<)┘ is a figure mid-run, leaning forward with an urgent expression. Together they read as someone dashing away fast.",
      },
      {
        question: "When should I use a running kaomoji?",
        answer:
          "When leaving a conversation, late for something, or reacting to a close call with humor. They also work as a shorthand for \"I am out of here\" or excited rushing-toward something good.",
      },
      {
        question: "Are running and dash kaomoji the same here?",
        answer:
          "On this page, yes. Run, dash, and sprint faces all show fast movement, usually with ε= dust puffs behind them, so they are grouped together.",
      },
      {
        question: "Do running kaomoji paste on all devices?",
        answer:
          "Yes. The ε= motion marks and bracket characters are standard Unicode that paste cleanly on iOS, Android, and most chat apps.",
      },
    ],
    related: ["/excited-kaomoji", "/dance-kaomoji", "/waving-kaomoji", "/table-flip-kaomoji"],
  },
  {
    path: "/lenny-face",
    label: "Lenny face",
    heading: "Lenny Face ( ͡° ͜ʖ ͡°)",
    titleSegment: "Lenny Face Copy and Paste ( ͡° ͜ʖ ͡°) Styles",
    description:
      "Lenny face copy and paste: the original ( ͡° ͜ʖ ͡°) plus 100+ variations, including wink, sad, angry, hug, sunglasses, shrug, and dollar Lenny. One tap to copy.",
    intro:
      "The original Lenny face ( ͡° ͜ʖ ͡°) and every popular variation in one place: winking, sad, angry, hugging, flexing, and meme versions. Tap Copy and the full string, including the tricky combining marks, lands on your clipboard intact.",
    group: "browse",
    tags: ["lenny"],
    howTo: [
      "Start with the classic ( ͡° ͜ʖ ͡°) at the top, or scan for a variation that matches your tone: wink, sad ʖ̯ mouth, or arms.",
      "Tap Copy. The combining characters above the eyes are invisible on their own, so copying is safer than retyping.",
      "Paste into Discord, Reddit, Twitch chat, or a text. If the eyebrows drift, the app's font is the cause. The text itself is unchanged.",
    ],
    definition:
      "The Lenny face is a text emoticon, ( ͡° ͜ʖ ͡°), built from eleven Unicode characters. It usually signals a sly, mischievous, or suggestive grin, the internet's way of saying \"wink wink\" without words.",
    learnMore:
      "The face first spread in November 2012 on the Finnish imageboard Ylilauta, then jumped to 4chan and Reddit the same day. Nobody knows for sure why it is called Lenny; the name stuck through meme sites and has never been replaced. Other names include Le Lenny Face and the \"deg deg\" face.\n\nHow it is built: the eyes are degree signs (°) with a combining double inverted breve ( ͡) above them as eyebrows. The nose and mouth are ͜ʖ, a combining breve below paired with the Latin letter ʖ (a reversed glottal stop). Because the eyebrows and smile are combining marks, they attach to whatever character sits next to them. That is why retyping a Lenny face by hand often breaks it, and why copying a ready-made one is the reliable route.\n\nVariations swap one part at a time: ʖ̯ turns the smile into a frown, ಠ gives a disapproving glare, ~ adds a wink, and ♥ makes heart eyes. Add arms with つ for a hug, ᕦ ᕤ to flex, or ┻━┻ to flip a table. Once you know the parts, you can build your own.\n\nTone tip: the classic Lenny reads as a cheeky, sometimes suggestive smirk. Keep it for friends, memes, and gaming chats rather than formal or work messages.\n\n## How to type the Lenny face\n\nBecause ( ͡° ͜ʖ ͡°) uses combining Unicode marks, there is no single key for it on a standard keyboard. On iPhone or Android, copy it once and save it as a keyboard text replacement (for example, typing \"lenny\" expands to the face). On Windows or Mac, keep it pinned in your clipboard history or copy it here in one tap.\n\n## Shrug Lenny face and other combos\n\nOne of the most copied mashups is the shrug Lenny face ¯\\_( ͡° ͜ʖ ͡°)_/¯, which mixes the cheeky grin with a casual shrug. You can also browse standalone [shrug kaomoji](/shrug-kaomoji/) or [table flip kaomoji](/table-flip-kaomoji/) when you want a cleaner reaction.",
    faqs: [
      {
        question: "How do I type the Lenny face ( ͡° ͜ʖ ͡°)?",
        answer: "Easiest is copy and paste: tap Copy here, then paste. To type it often, save ( ͡° ͜ʖ ͡°) as a keyboard text replacement such as \"lenny\".",
      },
      {
        question: "How do I copy and paste the Lenny face?",
        answer: "Tap Copy next to ( ͡° ͜ʖ ͡°) at the top of this page, then paste with Ctrl+V, Cmd+V, or a long-press Paste on your phone. The face is plain text, so it works in any app that accepts typing.",
      },
      {
        question: "What does ( ͡° ͜ʖ ͡°) mean?",
        answer: "It is a sly, knowing grin. People use it to hint at a joke, an innuendo, or a mischievous plan. Context decides how cheeky it reads.",
      },
      {
        question: "Why is it called the Lenny face?",
        answer: "The origin of the name is unknown. The face appeared on Ylilauta and 4chan in 2012, and the Lenny label spread with it through meme sites.",
      },
      {
        question: "Can I type the Lenny face on a keyboard?",
        answer: "Not with a normal key combination because it uses combining Unicode marks. Copy it from this page, or save it as a text replacement (for example, typing 'lenny' expands to the face) on iPhone, Android, or Mac.",
      },
      {
        question: "Why do the eyebrows look shifted on my phone?",
        answer: "The eyebrows are combining marks drawn by your font. Different fonts place them differently, so the face can look slightly off on some apps while the characters stay correct.",
      },
    ],
    related: ["/shrug-kaomoji", "/text-faces", "/smug-kaomoji", "/emoticons", "/funny-emoji"],
  },
  {
    path: "/shrug-kaomoji",
    label: "Shrug",
    heading: "Shrug Kaomoji ¯\\_(ツ)_/¯",
    titleSegment: "Shrug Kaomoji ¯\\_(ツ)_/¯ Emoticon to Copy",
    description:
      "Copy the shrug emoticon ¯\\_(ツ)_/¯ in one tap, plus 90+ shrug and shrugging kaomoji: ┐(￣ヘ￣)┌, ʅ(°_°)ʃ, Lenny, cute, and cat shrugs, and how to type it.",
    intro:
      "The classic shrug ¯\\_(ツ)_/¯ and 90+ variations: whatever, I don't know, and oh well faces. Tap Copy to keep the backslash intact; typing it by hand often deletes the left arm.",
    group: "browse",
    tags: ["shrug"],
    howTo: [
      "Copy the classic ¯\\_(ツ)_/¯ or pick a mood: smug ┐(︶▽︶)┌, unimpressed ╮(︶︿︶)╭, or confused ¯\\_(°_o)_/¯.",
      "Tap Copy once, and the full string, backslash included, goes to your clipboard.",
      "To type it daily, save it as a text replacement: iPhone Settings › General › Keyboard › Text Replacement, Mac System Settings › Keyboard › Text Replacements, or Gboard's personal dictionary on Android.",
    ],
    definition:
      "The shrug kaomoji ¯\\_(ツ)_/¯ shows a person raising both arms with palms up. It means \"I don't know,\" \"whatever,\" or \"oh well,\" a light way to admit uncertainty or let something go.",
    learnMore:
      "The face is built from a macron (¯) for each hand, a backslash and underscore for the arms, and the Japanese katakana ツ (tsu) as a smiling face. Markdown apps such as Discord, Reddit, and Slack treat a single backslash as an escape character and an underscore as italics, which is why the left arm often disappears. If that happens, add one more backslash before the left arm, or wrap the face in backticks.\n\nOther shrug families skip the backslash completely. ┐( ˘_˘ )┌ and ╮(￣ω￣)╭ use box-drawing corners as raised hands, while ʅ(°_°)ʃ and 乁(ツ)ㄏ use curved letters. These paste cleanly everywhere, which makes them a good choice for Discord bios and usernames.\n\nOn Windows 10 and 11, press Win + . (period), open the kaomoji tab, and you will find a shrug in the list. On a phone, a text replacement shortcut is the fastest route after the first copy.\n\nTone: a shrug is casual and slightly playful. It softens \"I don't know\" in friendly chats but can read as dismissive in a serious work thread.\n\n## Taking the shrug apart, character by character\n\nThe classic shrug ¯\\_(ツ)_/¯ has seven visible pieces if you count the face as one.\n\n¯ is a macron (U+00AF), used twice as the open palms.\n\\ is a backslash, the left arm. It leans down toward the shoulder.\n_ is an underscore, used twice as the upper arms or shoulders.\nツ is katakana tsu (U+30C4), drawn as the smiling face in the middle.\n/ is a forward slash, the right arm.\n\nBecause ツ looks like a small grin, the shrug feels light even when the words are unsure. Swap ツ for °_° or ￣ヘ￣ and the mood changes to confused or annoyed.\n\n## Shrug replies that sound natural\n\nA shrug softens a reply, but the words decide the tone:\n\nNot knowing the answer: \"no idea when the update drops ¯\\_(ツ)_/¯\"\nLetting a small problem go: \"well, the cake fell over, oh well ┐(￣ヘ￣)┌\"\nCasual indifference: \"they changed the rules again ʅ（´◔౪◔）ʃ\"\nJoking about bad luck: \"lost my keys twice today ¯\\_(ツ)_/¯\"\n\nIn a serious work thread, write the answer in words instead. A shrug there can read as \"I don't care.\"\n\n## Why the left arm disappears, and how to keep it\n\nDiscord, Slack, and Reddit use Markdown. In Markdown, a backslash escapes the next character, and underscores can start italics. That is why ¯\\_(ツ)_/¯ sometimes arrives as ¯_(ツ)_/¯ with the left arm missing.\n\nThere are three easy fixes. Type two backslashes so one survives. Wrap the shrug in backticks so Markdown leaves it alone. Or use a shrug without backslashes, such as ┐(￣ヘ￣)┌ or 乁(ツ)ㄏ.\n\nFor a step-by-step typing guide on each device, see [how to type kaomoji](/guides/how-to-type-kaomoji/). Other Western-style faces are on [text faces](/text-faces/). A puzzled shrug overlaps with [confused kaomoji](/confused-kaomoji/), and the sly cousin of the shrug is on [Lenny face](/lenny-face/).",
    faqs: [
      {
        question: "How do I copy the shrug emoji ¯\\_(ツ)_/¯?",
        answer: "Tap Copy next to the first face on this page. It copies the exact string, including the backslash that is easy to lose when typing.",
      },
      {
        question: "Why does my shrug lose an arm on Discord or Reddit?",
        answer: "Markdown treats the backslash as an escape character. Type one extra backslash before the left arm, or use a shrug without backslashes, such as ┐(￣ヘ￣)┌.",
      },
      {
        question: "What does ¯\\_(ツ)_/¯ mean?",
        answer: "It means \"I don't know,\" \"whatever,\" or \"oh well.\" The raised arms show uncertainty or acceptance.",
      },
      {
        question: "Is there a shrug shortcut on iPhone or Android?",
        answer: "Not built in. Copy the face once, then save it as a text replacement. For example, typing 'shrug' auto-expands into ¯\\_(ツ)_/¯.",
      },
      {
        question: "What is the face in the middle of the shrug?",
        answer: "It is ツ, the Japanese katakana character for 'tsu.' Its shape looks like a smiling face.",
      },
    ],
    related: ["/lenny-face", "/text-faces", "/confused-kaomoji", "/emoticons"],
  },
  {
    path: "/uwu-kaomoji",
    label: "UwU",
    heading: "UwU Kaomoji",
    titleSegment: "UwU Face Copy and Paste: UwU & OwO Kaomoji",
    description:
      "UwU face and OwO kaomoji to copy and paste: UwU, (ᵘʷᵘ), (◡ ω ◡), (⁄ ⁄•⁄ω⁄•⁄ ⁄) and 50+ soft, blushing, and teasing faces. What UwU means and when to use it.",
    intro:
      "UwU, OwO, and every soft ω-mouth face in between: sleepy, blushing, cheeky, and flustered. Tap Copy and paste into Discord, TikTok, or any chat.",
    group: "browse",
    tags: ["uwu"],
    howTo: [
      "Pick plain-letter UwU or OwO for speed, or a bracketed ω face like (˘ω˘) for a softer look.",
      "Tap Copy. Superscript faces such as (ᵘʷᵘ) are hard to type, so copying keeps them exact.",
      "Paste at the end of a message to soften it or show you are flustered.",
    ],
    definition:
      "UwU is a cute text face: the two U's are closed, happy eyes and the w is a small cat-like mouth. It expresses warmth, contentment, or being adorably flustered. OwO swaps in round, open eyes for curiosity or surprise.",
    learnMore:
      "UwU grew out of anime fandom and furry communities in the 2000s and became mainstream through Discord, Twitch, and TikTok. The ω (Greek omega) mouth that many UwU faces use is borrowed from classic Japanese kaomoji such as (・ω・), where it reads as a small, cat-like smile.\n\nUwU vs OwO: UwU (closed eyes) is soft and content, like a cozy, happy sigh. OwO (open eyes) is curious or surprised, famously paired with \"what's this?\" UnU and TwT lean sad, and >w< reads excited or embarrassed.\n\nUwU is playful and affectionate. Friends, fandom spaces, and gaming chats welcome it; formal or work messages usually do not. Some communities also use it ironically, so read the room before you send it.\n\nUwU faces come from a simple layout: two closed U-shaped eyes and a small w mouth, which looks like a soft, content face. Variations change the eyes and mouth, such as OwO for curious, ÒwÓ for mock-serious, and >w< for squeezed delight. The style grew in online fandom and gaming spaces, where it signals cuteness or playful affection. Because uwu is often used ironically as well as sincerely, the tone depends heavily on the group you are chatting with.",
    faqs: [
      {
        question: "What is the difference between UwU and OwO?",
        answer: "UwU has closed U-shaped eyes and reads as content, cozy, or affectionate. OwO has open round eyes and reads as curious or surprised, like noticing something interesting. Both use the small w mouth.",
      },
      {
        question: "What does UwU mean?",
        answer: "UwU is a cute face showing happiness, warmth, or affection. The U's are closed eyes and the w is a little mouth.",
      },
      {
        question: "How do I type a small uwu like ᵘʷᵘ?",
        answer: "The small letters are Unicode superscript characters that most keyboards cannot type. Copy (ᵘʷᵘ) from this page instead.",
      },
      {
        question: "Is UwU a kaomoji?",
        answer: "Yes, in the broad sense. Plain UwU is a letter emoticon, while bracketed faces like (˘ω˘) follow the classic kaomoji style with an ω mouth.",
      },
    ],
    related: ["/cute-kaomoji", "/shy-kaomoji", "/cat-kaomoji", "/lenny-face", "/cute-emoji"],
  },
  {
    path: "/food-kaomoji",
    label: "Food",
    heading: "Food Kaomoji",
    titleSegment: "Food Kaomoji: Eating & Drinking (っ˘ڡ˘ς)",
    description:
      "Food kaomoji to copy and paste: eating, drooling, and drinking faces like (っ˘ڡ˘ς), (*´﹃｀*), ~旦, plus ramen, sushi, cake, and boba kaomoji with emoji.",
    intro:
      "Hungry, drooling, munching, and sipping faces, from (*´﹃｀*) to ramen-slurping (っ˘ڡ˘ς). Tap Copy for snack-time chats, food posts, and lunch plans.",
    group: "browse",
    tags: ["food"],
    howTo: [
      "Scan for the moment you want: craving (*´﹃｀*), tasting (๑´ڡ`๑), munching ﾓｸﾞﾓｸﾞ, or sipping tea ~旦.",
      "Tap Copy to grab the full face, including any food emoji attached to it.",
      "Paste into a lunch invite, recipe caption, or a message about your favorite snack.",
    ],
    definition:
      "Food kaomoji show eating, drinking, craving, or being full. They use special mouths (﹃ for drooling, ڡ for licking lips) and often hold a food emoji or a teacup.",
    learnMore:
      "Two characters do most of the work. ﹃ (a vertical-form bracket) hangs below the face like a drool line, so (¯﹃¯) reads as \"I want that.\" ڡ, an Arabic letter, looks like a tongue licking the lips, giving (๑´ڡ`๑) a \"so tasty\" meaning.\n\n旦 (the kanji for dawn) looks like a teacup on a saucer, so ~旦 or (´・ω・)っ旦 means offering or sipping tea. Japanese sound words often appear beside the face too: ﾓｸﾞﾓｸﾞ (mogu mogu) is chewing, ﾊﾟｸﾊﾟｸ (paku paku) is eating quickly, and ｺﾞｸｺﾞｸ (goku goku) is gulping a drink.\n\nModern food kaomoji mix in emoji such as 🍜, 🍣, 🍰, and 🧋, so the face shows exactly what you are eating. Keep the face first and the emoji second for the cleanest look in chat.\n\nFood kaomoji usually pair a face with an item built from symbols, such as a rice ball, a bowl of noodles, or a slice of cake. Hands like ⊂ or ヽ hold the food, and eyes closed with ^ or ˘ show the face enjoying a bite. Some faces show eating in progress, with mouths like ψ or a fork and knife on each side. These make food faces useful for meal photos, cooking updates, lunch plans, and snack cravings, where a plain emoji would feel generic.",
    faqs: [
      {
        question: "Which food kaomoji fit a dinner photo caption?",
        answer: "A face enjoying a bite, like (っ˘ڡ˘ς), or one holding a bowl suits meal photos. Keep it to one face so the caption stays about the food.",
      },
      {
        question: "How can I show I am hungry with a kaomoji?",
        answer: "Use a face holding a fork and knife or reaching for food, such as ψ(｀∇´)ψ or (っ˘ڡ˘ς), where ڡ suggests licking lips. Add a short note like lunch soon so friends get the hint.",
      },
      {
        question: "What does (*´﹃｀*) mean?",
        answer: "It is a drooling face. The ﹃ mark is a line of drool, so it means you are craving something delicious.",
      },
      {
        question: "What does 旦 mean in a kaomoji?",
        answer: "旦 looks like a cup of tea on a saucer. Faces like (´・ω・)っ旦 are offering or drinking tea.",
      },
      {
        question: "What is the ڡ mouth?",
        answer: "ڡ is an Arabic letter that looks like a tongue licking the lips. It turns a face into a \"yummy\" reaction.",
      },
      {
        question: "Do food kaomoji with emoji paste everywhere?",
        answer: "Yes on modern phones and computers. The text face looks the same everywhere, while the food emoji follows each platform's emoji style.",
      },
    ],
    related: ["/happy-kaomoji", "/cute-kaomoji", "/birthday-kaomoji", "/emoji-combos", "/fish-kaomoji"],
  },
  {
    path: "/emoticons",
    label: "Emoticons",
    heading: "Emoticons: Keyboard Faces & Meanings",
    titleSegment: "Emoticons Copy and Paste with Meanings :)",
    description:
      "130+ text emoticons with meanings, such as :) :D ;) :P XD <3 and :(, plus keyboard smileys to copy and paste for chat, posts, and bios.",
    intro:
      "Every classic keyboard emoticon with what it means: smileys :), laughs XD, winks ;), hearts <3, and more emoticon faces for texting. Tap Copy to paste anywhere, or learn how to type each one with your own keyboard.",
    group: "browse",
    howToName: "How to type and copy text emoticons",
    howTo: [
      "Find the feeling in the groups below: smile, laugh, wink, sad, angry, surprised, love, or characters.",
      "Read the meaning column so the emoticon fits your tone, then tap Copy.",
      "Or type it yourself: almost every emoticon on this page uses keys on a standard US keyboard, apart from a few Unicode extras at the end.",
    ],
    definition:
      "An emoticon (emotion + icon) is a face made from ordinary keyboard characters, such as :) for a smile. Western emoticons are read sideways (tilt your head left), while Japanese-style kaomoji like (^_^) are read upright.",
    learnMore:
      "Computer scientist Scott Fahlman proposed :-) and :-( on a Carnegie Mellon University message board on September 19, 1982, to mark jokes and serious posts. The nose later became optional, giving the shorter :) that most people type today.\n\nEmoticons vs emoji vs kaomoji: emoticons are typed characters read sideways. Emoji are picture characters (😀) drawn differently by Apple, Google, and Microsoft. Kaomoji are upright Japanese text faces such as (◕‿◕). Many apps auto-convert :) into 😊. If you want the text version to stay, paste it, or add a space after it.\n\nReading the parts: the colon is two eyes, a semicolon is a wink, an equals sign is wide eyes, 8 or B is glasses, and > above the eyes adds angry brows. The mouth sets the mood: ) is happy, ( is sad, D is laughing, P is a tongue, O is surprise, and | is no reaction. An apostrophe is a tear or sweat drop.\n\nWhen to use them: emoticons feel casual and a bit retro. A single :) softens a short work message without the playfulness of an emoji, while XD and :P belong in friendly chats.",
    faqs: [
      {
        question: "What is the difference between an emoticon and an emoji?",
        answer: "An emoticon is typed from keyboard characters, like :). An emoji is a single picture character, like 😀, that looks different on each platform.",
      },
      {
        question: "Who invented the emoticon?",
        answer: "Scott Fahlman of Carnegie Mellon University suggested :-) and :-( in 1982 to mark jokes in online posts.",
      },
      {
        question: "What does XD mean?",
        answer: "XD is a laughing face with eyes squeezed shut. It means something is very funny.",
      },
      {
        question: "What does <3 mean?",
        answer: "<3 is a sideways heart. It means love, thanks, or appreciation. </3 is a broken heart.",
      },
      {
        question: "How do I stop my phone turning :) into an emoji?",
        answer: "Many apps auto-replace emoticons. Turn off emoji replacement in the app or keyboard settings, or paste the emoticon instead of typing it.",
      },
      {
        question: "Are kaomoji emoticons too?",
        answer: "Yes, kaomoji are Japanese-style emoticons read upright, like (^_^). Browse thousands of them on our kaomoji pages.",
      },
    ],
    related: ["/text-faces", "/japanese-emoticons", "/shrug-kaomoji", "/lenny-face"],
  },
  {
    path: "/cute-symbols",
    label: "Cute symbols",
    heading: "Cute Symbols Copy and Paste ♡",
    titleSegment: "Cute Symbols Copy and Paste ♡ ✿ ☆ Aesthetic",
    description:
      "Cute symbols to copy and paste: hearts ♡, stars ✧, flowers ✿, bows ʚɞ, brackets ꒰ ꒱, and arrows. 250+ aesthetic text symbols for bios and captions.",
    intro:
      "Cute heart symbols, stars, flowers, bows, frames, and dividers: 250+ aesthetic text symbols for Instagram bios, TikTok names, and Discord servers. Tap any symbol to copy it.",
    group: "browse",
    howToName: "How to copy and paste cute symbols",
    howTo: [
      "Jump to a group: hearts, stars, flowers, bows, frames, dividers, or arrows.",
      "Tap Copy under a symbol. Mix several to build your own pattern, like ₊˚ʚ ♡ ɞ˚₊.",
      "Paste into your bio, display name, or caption, then check how it looks in the app before saving.",
    ],
    definition:
      "Cute symbols are Unicode text characters, such as hearts, stars, flowers, and decorative marks, that you can paste anywhere text is allowed. Unlike emoji, they take the color of the text around them, which gives bios and names a clean, aesthetic look.",
    learnMore:
      "Every symbol here is a standard Unicode character, so it is plain text rather than an image. That means it works in Instagram and TikTok bios, Discord nicknames, game names (where allowed), and documents. Most come from the Dingbats, Miscellaneous Symbols, and Geometric Shapes blocks that every modern phone supports.\n\nBuilding combos: aesthetic decorations usually stack small marks around a center symbol, for example ⋆｡°✩ or ˚₊‧꒰ა ☆ ໒꒱ ‧₊˚. The tiny characters (˚, ₊, ‧, ⋆) are spacers that add sparkle without visual weight. Frames like ꒰ ꒱ or 『 』 wrap a name or word. For ready-made full-width lines, see [kaomoji borders and dividers](/border-kaomoji/).\n\nIf a symbol shows as an empty box, the app's font does not have it. Swap to a more common alternative from the same group. ♡ and ☆ work almost everywhere. Some username fields also strip special characters; test once before you save.\n\nPair them with kaomoji: symbols turn a plain face into a styled one, like ⋆˙⟡(◕‿◕)⟡˙⋆ or ♡ (˶ᵔ ᵕ ᵔ˶) ♡.\n\n## Aesthetic symbols for Instagram bio and profiles\n\nMost people start with cute heart symbols (♡, ღ, ❥) or star symbols copy and paste accents (✧, ✦, ⋆) to frame a short line of text. Keep aesthetic symbols for Instagram bio lines under 25 characters so they do not wrap awkwardly on narrow phone screens. For full stacked bio layouts, see our [Instagram bio dividers with kaomoji](/blog/instagram-bio-dividers-with-kaomoji/) post, or grab quick heart symbols copy and paste sets from the top group on this page.",
    faqs: [
      {
        question: "How do I copy and paste cute symbols?",
        answer: "Tap Copy under any symbol, then paste it in your app with Ctrl+V, Cmd+V, or a long-press Paste on mobile.",
      },
      {
        question: "Can I use these symbols in my Instagram or TikTok bio?",
        answer: "Yes. They are standard Unicode text. A few rare ones may show as boxes on older phones, so preview your bio before saving.",
      },
      {
        question: "Why does a symbol show as a box?",
        answer: "The font on that device does not include the character. Choose a more common symbol from the same group, such as ♡, ☆, or ✿.",
      },
      {
        question: "What is the difference between cute symbols and emoji?",
        answer: "Symbols are text characters that take your text color. Emoji are colorful pictures that look different on each platform.",
      },
      {
        question: "Are these symbols free to use?",
        answer: "Yes. They are Unicode characters that anyone can type or paste anywhere. No license is needed.",
      },
    ],
    related: ["/emoji-combos", "/border-kaomoji", "/sparkle-kaomoji", "/star-kaomoji", "/heart-kaomoji", "/emoji-copy-paste", "/symbols-copy-paste"],
  },
  {
    path: "/emoji-combos",
    label: "Emoji combos",
    heading: "Aesthetic Emoji Combos",
    titleSegment: "Aesthetic Emoji Combos Copy and Paste 🎀✨",
    description:
      "120+ aesthetic and cute emoji combos to copy and paste 🎀✨: love, funny, birthday, Christmas, Halloween, food, and study combinations for bios and captions.",
    intro:
      "120+ ready-made emoji combos: aesthetic, cute, love, funny, birthday, holiday, and food. Tap Copy to grab the whole set at once for your bio, caption, or text.",
    group: "browse",
    howToName: "How to copy and use emoji combos",
    howTo: [
      "Browse by theme: aesthetic, cute, love, funny, birthday, holidays, seasons, food, or daily vibes.",
      "Tap Copy to grab the full combo in one go. No need to hunt for each emoji.",
      "Paste at the end of a caption or between lines in your bio. Two or three emoji usually look cleaner than a long row.",
    ],
    definition:
      "An emoji combo is a short sequence of emoji that tells a mini story or sets a mood together, like 🍂☕📖 for cozy autumn. Combos are popular in Instagram and TikTok bios, captions, and group chats.",
    learnMore:
      "Good combos stick to one color family or one theme. White and cream (🤍🕊️☁️), pink coquette (🎀🩰🦢), and dark academia (🕯️📜🪶) are popular because the emoji look coordinated side by side. Three emoji is the sweet spot, enough to set a mood without crowding your text.\n\nEmoji look different on iPhone, Android, Windows, and Samsung devices because each company draws its own set. A combo that matches perfectly on an iPhone may clash slightly on Android, so check your post on the device your audience uses most. Newer emoji (released in the last year or two) can show as empty boxes on older phones.\n\nFor a softer, text-based look, mix emoji with kaomoji or cute symbols, for example (˶ᵔ ᵕ ᵔ˶)🎀 or ⋆｡‧˚ʚ🍓ɞ˚‧｡⋆. The kaomoji and symbols stay the same on every device, which keeps your style consistent.\n\nAn emoji combo works like a tiny story told in sequence. Ordering matters: a cause usually comes first and the reaction follows, such as a gift emoji before a happy face. Keeping combos to a handful of symbols helps readers follow the idea, while long strings can turn into noise. Mixing a kaomoji with one or two picture emoji often gives the clearest result.",
    faqs: [
      {
        question: "How many emoji should a combo include?",
        answer:
          "Three to five usually works well. That is enough to suggest a scene or mood without becoming hard to read on a small screen.",
      },
      {
        question: "What are aesthetic emoji combos?",
        answer: "They are groups of 2–4 emoji with a shared color or theme, used to decorate bios, captions, and messages.",
      },
      {
        question: "How do I copy an emoji combo?",
        answer: "Tap Copy under the combo. The whole set is copied in one go, ready to paste.",
      },
      {
        question: "Why does my combo look different on Android?",
        answer: "Apple, Google, Samsung, and Microsoft each draw their own emoji. The meaning is the same, but colors and details change.",
      },
      {
        question: "How many emoji should I use in a bio?",
        answer: "Two to four per line usually looks clean. Long rows of emoji can be hard to read and are read out one by one by screen readers.",
      },
    ],
    related: ["/cute-symbols", "/kaomoji-copy-paste", "/cute-kaomoji", "/food-kaomoji", "/halloween-kaomoji", "/christmas-kaomoji", "/emoji-copy-paste"],
  },
  {
    path: "/sorry-kaomoji",
    label: "Sorry",
    heading: "Sorry Kaomoji",
    titleSegment: "Sorry Kaomoji (｡•́︿•̀｡) Apology Faces",
    description:
      "Sorry kaomoji to copy and paste: apology faces like m(_ _)m, (｡•́︿•̀｡), orz, and ごめんね. 100+ ways to say sorry, my bad, and please forgive me in a message.",
    intro:
      "Apologies, my-bads, and please-forgive-me faces, from a quick (>_<) to a full m(_ _)m bow. Tap Copy and soften your sorry in any chat.",
    group: "browse",
    tags: ["sorry"],
    faceGroups: [
      { id: "bow", heading: "Bowing apology kaomoji", glyphs: ["m(_", "(シ_", "_(._.)_", "_ _"] },
      { id: "orz", heading: "orz & OTL (on your knees)", glyphs: ["orz", "OTL", "○|￣|_"] },
      { id: "teary", heading: "Teary sorry kaomoji", glyphs: ["；ω；", ";ω;", "╥", "T", "ᗒ", "ノ_<"] },
      { id: "japanese", heading: "Japanese sorry: gomen kaomoji", glyphs: ["ごめん", "ゴメン", "ｺﾞﾒﾝ", "すみません"] },
      { id: "please", heading: "Please forgive me", glyphs: ["人", "forgive", "please"] },
    ],
    howTo: [
      "Match the size of the mistake: a light (>_<) my bad for small slips, m(_ _)m or orz for big ones.",
      "Tap Copy to grab the face, including any words like ごめんね (gomen ne, sorry).",
      "Paste it after your written apology. The face softens the tone but should not replace saying sorry.",
    ],
    definition:
      "Sorry kaomoji are apology text faces. They show regret through bowing (m(_ _)m), kneeling (orz), teary eyes, or hands pressed together asking for forgiveness.",
    learnMore:
      "Bowing is how apologies are shown in Japan, and kaomoji copy it: m(_ _)m is a person bowing so low that only the top of the head and the hands (m) on the floor are visible. orz goes further: it is a person on hands and knees, seen from the side: o is the head, r the arms, and z the folded legs. OTL is the same pose in capital letters.\n\nThe Japanese words you will see are ごめん / ごめんね (gomen / gomen ne, a casual sorry), すみません (sumimasen, a polite excuse me or sorry), and 申し訳ありません (mōshiwake arimasen, a formal apology). Half-width katakana like ｺﾞﾒﾝ is the same word written smaller.\n\nHands pressed together (人 in faces like (*_ _)人) mean please or forgive me. Teary eyes (；ω；) make the apology heartfelt, while (>_<) or (￣▽￣;)ゞ keep it light and a little embarrassed.\n\nTone tip: a kaomoji makes an apology feel warmer, but for anything serious, say sorry in words first and add the face after.",
    faqs: [
      {
        question: "What does m(_ _)m mean?",
        answer: "It is a person bowing deeply: the m shapes are hands on the floor and _ _ is the lowered head. It means a sincere sorry or thank you.",
      },
      {
        question: "What does orz mean?",
        answer: "orz is a person kneeling on the ground: o is the head, r the arms, and z the legs. It means 'I give up,' deep regret, or 'I am so sorry.'",
      },
      {
        question: "How do you say sorry in Japanese kaomoji?",
        answer: "Add ごめんね (gomen ne) to a face, like (´；ω；`) ごめんね, or use the bowing face m(_ _)m.",
      },
      {
        question: "Is a sorry kaomoji okay at work?",
        answer: "A simple m(_ _)m or (>_<) works in friendly team chats. For formal or serious apologies, write the apology in full and skip the face.",
      },
    ],
    related: ["/bowing-kaomoji", "/thank-you-kaomoji", "/crying-kaomoji", "/sad-kaomoji", "/nervous-kaomoji"],
  },
  {
    path: "/thank-you-kaomoji",
    label: "Thank you",
    heading: "Thank You Kaomoji",
    titleSegment: "Thank You Kaomoji (◍•ᴗ•◍)❤ Thanks Faces",
    description:
      "Thank you kaomoji to copy and paste: (◍•ᴗ•◍)❤, (人´∀`), ありがとう faces, and 100+ cute ways to say thanks, ty, and arigato in any message.",
    intro:
      "Cute thank-yous, grateful hands, and arigato faces, from a quick ty ♡ to a heartfelt (人´∀`). Tap Copy and paste your thanks anywhere.",
    group: "browse",
    tags: ["thanks"],
    faceGroups: [
      { id: "hands", heading: "Grateful hands kaomoji 人", glyphs: ["人", "ㅅ"] },
      { id: "arigato", heading: "Arigato kaomoji ありがとう", glyphs: ["ありがと", "ｱﾘｶﾞﾄ", "アリガト", "arigato"] },
      { id: "love", heading: "Thank you with love ♡", glyphs: ["♡", "♥", "❤", "💕"] },
      { id: "english", heading: "Thanks, ty & thx kaomoji", glyphs: ["thank", "Thank", "thx", "ty"] },
    ],
    howTo: [
      "Pick the tone: a quick ty ♡, a grateful (人´∀`), or a Japanese ありがとう (arigatou).",
      "Tap Copy to grab the face and its words.",
      "Paste it after a thank-you message, a gift, a favor, or a nice compliment.",
    ],
    definition:
      "Thank you kaomoji are grateful text faces, with hands pressed together, warm smiles, hearts, and the Japanese word ありがとう (arigatou), that make a thank-you feel warmer than plain text.",
    learnMore:
      "The most common thank-you shape is 人, a Chinese and Japanese character that looks like two hands pressed together. In faces like (人´∀`) or (*˘︶˘人), it shows gratitude or a small bow of thanks. ㅅ, a Korean letter, plays the same role in faces like (ㅅ´ ˘ `).\n\nありがとう (arigatou) means thank you in Japanese, and ありがとうございます (arigatou gozaimasu) is the polite form. Half-width ｱﾘｶﾞﾄ is the same word in a cute, compact style. English shortcuts like ty, thx, and tysm (thank you so much) pair well with soft faces like (˶ᵔ ᵕ ᵔ˶).\n\nFor a deeper thank-you, a bow works too: m(_ _)m can mean both sorry and thank you, depending on the words around it.\n\nThank-you faces often add a bow or a gift to a smile. Bowing figures use m(_ _)m or a lowered head to show respect, which comes from Japanese bowing etiquette and suits formal or heartfelt thanks. Faces holding a heart or flower show warm gratitude between friends, and cheering faces with arms up show excited thanks after a big favor. Choosing among them lets you match the size of your thanks to what the other person did, from a quick favor to real help.",
    faqs: [
      {
        question: "Which thank-you kaomoji is polite enough for a teacher or coworker?",
        answer: "A simple bow like m(_ _)m or a gentle smile such as (^_^) after a full thank-you sentence is polite and clear. Skip heart-heavy faces in formal settings, since they can read as more personal than you intend.",
      },
      {
        question: "What is the kaomoji for thank you?",
        answer: "Popular ones are (◍•ᴗ•◍)❤ thank you, (人´∀`) thanks, and ありがとう (◕ᴗ◕✿). The 人 shape is two hands pressed together in gratitude.",
      },
      {
        question: "How do you say thank you in Japanese with a kaomoji?",
        answer: "Add ありがとう (arigatou) or ｱﾘｶﾞﾄ to a face, such as (*´ｰ`人)ｱﾘｶﾞﾄ.",
      },
      {
        question: "What does 人 mean in kaomoji?",
        answer: "人 looks like two hands pressed together. It means thanks, please, or a small respectful bow.",
      },
      {
        question: "Can I use thank you kaomoji at work?",
        answer: "Yes, soft ones like (◍•ᴗ•◍) thank you are friendly and polite for team chats.",
      },
    ],
    related: ["/sorry-kaomoji", "/bowing-kaomoji", "/thanksgiving-kaomoji", "/heart-kaomoji", "/cute-kaomoji"],
  },
  {
    path: "/cool-kaomoji",
    label: "Cool",
    heading: "Cool Kaomoji (⌐■_■)",
    titleSegment: "Cool Kaomoji (⌐■_■) Sunglasses Faces to Copy",
    description:
      "Cool kaomoji with sunglasses to copy and paste: (⌐■_■), ( •_•)>⌐■-■ deal with it, (▀̿Ĺ̯▀̿ ̿), finger guns, and 50+ confident, chill faces.",
    intro:
      "Sunglasses, finger guns, and deal-with-it faces: the coolest kaomoji, from (⌐■_■) to (▀̿Ĺ̯▀̿ ̿). Tap Copy for confident, chill, or show-off moments.",
    group: "browse",
    tags: ["cool"],
    howTo: [
      "Pick your move: plain shades (⌐■_■), the put-on gag ( •_•)>⌐■-■, or finger guns (☞⌐■_■)☞.",
      "Tap Copy to grab the full face.",
      "Send the put-on and take-off faces one after another for the classic deal-with-it meme.",
    ],
    definition:
      "Cool kaomoji wear sunglasses made from ■ blocks, ▀ bars, or ⌐ frames. They show confidence, swagger, or a relaxed 'no big deal' attitude.",
    learnMore:
      "The sunglasses are built from three pieces: ⌐ is the frame arm, ■ are the dark lenses, and _ or - is the bridge. Put together, (⌐■_■) reads instantly as shades. The bigger (▀̿Ĺ̯▀̿ ̿) uses ▀ bars with combining marks for a heavier, cooler look, and Ĺ̯ is a smirking mouth.\n\nThe 'deal with it' meme plays out in two steps: ( •_•)>⌐■-■ is someone holding the glasses, then (⌐■_■) is the moment they put them on. Reverse it, (⌐■_■)>( •_•), for taking them off in surprise.\n\nAdd arms for attitude: ☞ ☜ are finger guns, ᕙ ᕗ are flexed arms, and ノ♪ makes the face dance.\n\nCool faces work as a reply when someone asks if you handled something: a quick (⌐■_■) says 'done, no stress'. They also suit finishing an exam, landing a new job, showing off a new outfit, or a heatwave when you really are wearing sunglasses. Combine them with 😎 or 🔥 for extra emphasis, or with ☀️ for summer posts. Because the sunglasses are ordinary block and line symbols, these faces display reliably on almost every phone and computer, which makes them a safe pick for usernames and status lines as well as messages.\n\nCool faces usually rely on sunglasses and relaxed poses. Sunglasses are drawn with ■-■ or ⌐■-■ across the eyes, and a figure putting them on, as in ( •_•)>⌐■-■, tells a short story of turning cool. Smirks built from ‿ or a raised side of the mouth add confidence, and finger guns or a casual lean add swagger. These faces fit wins, clever replies, finished projects, and jokes where you pretend to be unbothered.",
    faqs: [
      {
        question: "How do I send the sunglasses put-on kaomoji?",
        answer: "Send ( •_•)>⌐■-■ followed by (⌐■_■) in a second line or message. The first shows putting on the glasses and the second shows the cool result. It works as a reaction to a clever comeback or a win.",
      },
      {
        question: "What is the sunglasses kaomoji?",
        answer: "(⌐■_■) is the classic. ⌐ is the frame, ■ the lenses, and _ the bridge.",
      },
      {
        question: "How do I do the deal with it kaomoji?",
        answer: "Send ( •_•)>⌐■-■ (holding the glasses), then (⌐■_■) (wearing them). It is a two-step joke.",
      },
      {
        question: "What does (▀̿Ĺ̯▀̿ ̿) mean?",
        answer: "It is a cool guy with big dark sunglasses and a smirk, confident or unbothered.",
      },
    ],
    related: ["/smug-kaomoji", "/lenny-face", "/dance-kaomoji", "/thumbs-up-kaomoji"],
  },
  {
    path: "/sick-kaomoji",
    label: "Sick",
    heading: "Sick Kaomoji",
    titleSegment: "Sick Kaomoji (´×ω×`) Ill & Get Well Faces",
    description:
      "Sick kaomoji to copy and paste: mask (´×ω×`)😷, fever, sneezing 🤧, coughing, and get-well-soon faces for when you or a friend feel under the weather.",
    intro:
      "Masks, fevers, sneezes, and get-well-soon faces. Copy one to say you're sick without a long explanation, or to cheer up a friend who is.",
    group: "browse",
    tags: ["illness"],
    faceGroups: [
      { id: "cold", heading: "Cold & flu kaomoji 🤧", glyphs: ["🤧", "ｸｼｭﾝ", "ｺﾞﾎ", "ｹﾞﾎ", "😷", "cold", "Cough"] },
      { id: "fever", heading: "Fever kaomoji 🤒", glyphs: ["🤒", "🌡", "fever"] },
      { id: "queasy", heading: "Dizzy & queasy kaomoji", glyphs: ["@_@", "×﹏×", "🤮", "꒪ö꒪", "ᴗ˳ᴗ"] },
      { id: "get-well", heading: "Get well soon kaomoji 💊", glyphs: ["get well", "feel better", "💊", "🍵", "🍲", "🍯"] },
    ],
    howTo: [
      "Pick the symptom: sneezing 🤧, fever 🤒, dizzy (@_@), or a mask 😷.",
      "Tap Copy. Emoji like 🤧 and 😷 copy together with the face.",
      "Send a get-well face like (づ｡◕‿‿◕｡)づ💊 feel better to someone who is ill.",
    ],
    definition:
      "Sick kaomoji are text faces for being ill, including masks, fevers, sneezes, coughs, and dizziness, plus get-well-soon faces to send to someone else.",
    learnMore:
      "Sick faces swap the eyes for crosses or spirals: × eyes as in (×_×) mean knocked out or unwell, and @ eyes as in (@_@) mean dizzy. 😷 is a face mask, 🤒 a thermometer, and 🤧 a tissue for sneezing.\n\nJapanese sound words show up often. ｸｼｭﾝ (kushun) is a sneeze, ｺﾞﾎｺﾞﾎ (goho goho) and ｹﾞﾎｯ (geho) are coughs, and 風邪 (kaze) means a cold. Pairing a face with 🍵 tea, 🍲 soup, or 🍯🍋 honey and lemon turns it into a care message.\n\nUse sick faces to let a team or class know you are out, or as a gentle way to check in on a friend.\n\nTo check on a friend, a soft face says more than a long message: (っ´ω`)っ🍵 offers tea, while (｡•́︿•̀｡) shows you are sorry they feel bad. If you are the one who is ill, a mask face like (´-ω-`)😷 is a quick way to tell a group chat you are off work or skipping plans without listing symptoms. Dizzy @ eyes suit a headache or a long day rather than real illness, so they also work as a joke after a hard exam. Keep comic sick faces for colds; for serious illness or hospital news, a gentle hug face is kinder than a funny one.\n\nIllness in kaomoji usually shows through droopy features and small medical props. A mask over the mouth can be drawn with 〠 or a blocky bracket, a thermometer sometimes pokes out as a short line, and half-closed eyes made from ＿ or ‐ signal fatigue. Sweat drops and wavy lines suggest fever. Choosing a lower-energy face keeps the message honest when you are actually unwell rather than joking.",
    faqs: [
      {
        question: "How can I use a sick face to cancel plans politely?",
        answer:
          "Send a short apology with the reason, then add a weary face to soften it. The face carries the tone, but the written line should still say clearly that you cannot make it.",
      },
      { question: "What is the sick kaomoji?", answer: "Popular ones are (´×ω×`)😷 with a mask, (×_×;) for under the weather, and (@_@) for dizzy." },
      { question: "How do I say get well soon with a kaomoji?", answer: "Try (づ｡◕‿‿◕｡)づ💊 feel better or ヾ(˙❥˙)ﾉ get well soon." },
      { question: "What does ｸｼｭﾝ mean?", answer: "ｸｼｭﾝ (kushun) is the Japanese sound of a sneeze, like 'achoo'." },
    ],
    related: ["/sad-kaomoji", "/sleepy-kaomoji", "/hug-kaomoji", "/crying-kaomoji"],
  },
  {
    path: "/scared-kaomoji",
    label: "Scared",
    heading: "Scared Kaomoji",
    titleSegment: "Scared Kaomoji (((( ;°Д°)))) Afraid Faces",
    description:
      "Scared kaomoji to copy and paste: trembling (((( ;°Д°)))), terrified, hiding, and running-away faces for horror movies, jump scares, and nervous moments.",
    intro:
      "Trembling, hiding, and running-away faces for when something is genuinely frightening. For a quick 'whoa, what?' surprise, Shocked Kaomoji fits better.",
    group: "browse",
    tags: ["fear"],
    faceGroups: [
      { id: "trembling", heading: "Trembling kaomoji", glyphs: ["((((", "(((", "ﾌﾞﾙﾌﾞﾙ", "ガクブル", "{{"] },
      { id: "hiding", heading: "Hiding & can't look", glyphs: ["/ω＼", "＞＿＜", "don't look", ">_<", ">﹏<"] },
      { id: "fleeing", heading: "Running away scared", glyphs: ["ε=", "┌(", "っ°Д°", "ﾉﾟ0ﾟ"] },
    ],
    howTo: [
      "Pick the level of fear: uneasy (ㆆ_ㆆ), trembling (((( ;°Д°)))), or fleeing ε=ε=┌(;°□°)┘.",
      "Tap Copy. The extra (((( )))) brackets are what make it shake, so copy it whole.",
      "Paste it during a horror movie chat, a spooky story, or before a scary exam.",
    ],
    definition:
      "Scared kaomoji show fear: shaking, hiding the eyes, backing away, or running. They differ from shocked faces, which show sudden surprise rather than fear.",
    learnMore:
      "The trembling effect comes from stacked brackets: (((( and )))) on both sides of a face look like it is vibrating with fear. Japanese adds sound words for it: ブルブル (buru buru) is shivering and ガクブル (gakuburu) is shaking so hard your knees knock.\n\nHiding faces cover the eyes with hands, as in (/ω＼), while ε= dust puffs behind a running figure mean you are getting away fast. Wide °Д° eyes with an open mouth show terror; ;; sweat drops add nervousness.\n\nScared vs shocked: use scared faces for fear that lasts (a horror film, a dark hallway) and shocked faces for a sudden surprise.\n\nScared faces are how people react to horror games, scary films, and late-night noises in group chats. Send a trembling face like (((;°Д°))) when a friend shares a creepy story, or a hiding (/ω＼) face when a jump scare is coming. For a softer feeling, nervous rather than terrified, sweat-drop faces such as (；・∀・) work better. Around Halloween these faces pair naturally with 👻 or 🎃 to show you are spooked in a fun way. When someone shares something genuinely upsetting, skip the dramatic faces and reply with words, because exaggerated fear can read as mocking.\n\nFear in text faces is built from shrinking and shaking. Tiny pupils like ° or ⊙ suggest wide, frozen eyes, while repeated marks such as ;;; or lines of ｶﾞｸｶﾞｸ imitate trembling. Arms raised in front of the face, drawn with ノ or ヽ, show someone shielding themselves. Combining two of these cues usually reads as playful dread; stacking all of them reads as genuine panic, so match the intensity to the situation.",
    faqs: [
      {
        question: "Is a scared kaomoji appropriate for real worries?",
        answer:
          "Use a gentle one at most. Trembling faces add comic exaggeration, so when someone shares a serious fear, a plain supportive sentence works better than a dramatic reaction.",
      },
      { question: "What is the scared kaomoji?", answer: "(((( ;°Д°)))) is the classic: the stacked brackets show trembling and °Д° is a terrified face." },
      { question: "What is the difference between scared and shocked kaomoji?", answer: "Scared faces show fear (trembling, hiding, fleeing). Shocked faces show sudden surprise." },
      { question: "What does ガクブル mean?", answer: "ガクブル (gakuburu) means shaking with fear, so badly your knees knock." },
    ],
    related: ["/shocked-kaomoji", "/nervous-kaomoji", "/halloween-kaomoji", "/crying-kaomoji"],
  },
  {
    path: "/devil-kaomoji",
    label: "Devil",
    heading: "Devil & Evil Kaomoji Ψ(｀▽´)Ψ",
    titleSegment: "Devil & Evil Kaomoji Ψ(｀▽´)Ψ Mischief Faces",
    description:
      "Devil, evil, and goth kaomoji to copy and paste: Ψ(｀▽´)Ψ, ψ(｀∇´)ψ, wicked grins (◣‿◢)Ψ, and 😈 mischief faces for pranks, plotting, and dark aesthetics.",
    intro:
      "Little devils, evil grins, goth accents, and plotting faces with pitchforks, for pranks, mischief, and playful villainy. Perfect for the friend who is definitely planning something.",
    group: "browse",
    tags: ["devil", "goth"],
    faceGroups: [
      { id: "pitchfork", heading: "Pitchfork devil kaomoji Ψ", glyphs: ["Ψ(", ")Ψ", "ψ(", ")ψ"] },
      { id: "goth", heading: "Goth & dark aesthetic kaomoji ♰", glyphs: ["♰", "♱", "⛧", "🖤", "🦇", "⎛⎝", "🥀", "†"] },
      { id: "evil-grin", heading: "Evil & goth grin kaomoji", glyphs: ["◣", "◢", "▼", "ᗨ"] },
      { id: "emoji", heading: "Devil emoji kaomoji 😈", glyphs: ["😈", "👿", "🔥"] },
    ],
    howTo: [
      "Pick the mood: cheeky Ψ(｀▽´)Ψ, wicked (◣‿◢)Ψ, or plotting (¬‿¬)👿.",
      "Tap Copy. The Ψ pitchfork is a Greek letter, so copying is easier than hunting for it.",
      "Paste it when you're up to something: a prank, a plot twist, or a playful threat.",
    ],
    definition:
      "Devil and evil kaomoji are mischievous text faces, usually holding a pitchfork made from the Greek letter Ψ (psi) or ψ, or sporting sharp, gothic brows like ◣ and ◢.",
    learnMore:
      "Ψ looks like a trident or pitchfork, so placing it beside a face, as in Ψ(｀▽´)Ψ, turns any grin into a little devil. The eyes ｀ and ´ slant inward like scheming brows, and ▽ or ∀ is a wide, wicked grin. ◣ ◢ make heavier, angrier brows for a darker, goth or villainous look.\n\nNote that Ψ also appears in some food faces as a fork, so a Ψ next to a food emoji usually means eating, not evil.\n\nDevil faces are playful in most chats: a teasing threat, a prank, or a plot twist. For full Halloween monsters, bats, and skeletons, see [Halloween kaomoji](/halloween-kaomoji/). For dark cross dividers like ─── ⋆⋅ ♰ ⋅⋆ ─── to frame a goth bio, check [kaomoji borders and dividers](/border-kaomoji/).\n\nDevil faces fit plenty of everyday chat moments: suggesting one more episode before bed, tempting a friend with dessert, or admitting you ate the last slice. Pair them with an emoji to make the joke clear, such as Ψ(｀▽´)Ψ🍰 for temptation or Ψ(｀∀´)Ψ🎮 for staying up too late gaming. If you want mischief without the evil look, a sly grin such as (¬‿¬) on [smug kaomoji](/smug-kaomoji/) does the job.",
    faqs: [
      { question: "What is the devil kaomoji?", answer: "Ψ(｀▽´)Ψ is the most popular: Ψ is a pitchfork on each side of a wicked grin." },
      { question: "What does Ψ mean in kaomoji?", answer: "The psi symbol (Ψ) resembles a pitchfork, so it marks a face as a devil. Next to food it can also be a fork." },
      { question: "What are goth or evil kaomoji?", answer: "Goth kaomoji keep the face simple and let the accents set the mood: crosses ♰, pentagram stars ⛧, bat wings ⎛⎝(•ⱅ•)⎠⎞, black hearts 🖤, or a wilted rose 🥀. Evil kaomoji lean on sharp ◣ ◢ brows and wicked grins like (◣‿◢)Ψ." },
      { question: "Are devil kaomoji mean?", answer: "Usually not. They read as playful mischief. Avoid them in serious conversations." },
      {
        question: "Are evil kaomoji the same as devil kaomoji?",
        answer:
          "Mostly, yes. Evil kaomoji use the same wicked grins and Ψ pitchforks as devil faces, so they are collected here rather than on a separate page.",
      },
    ],
    related: ["/halloween-kaomoji", "/smug-kaomoji", "/angry-kaomoji", "/cool-kaomoji"],
  },
  {
    path: "/border-kaomoji",
    label: "Borders",
    heading: "Kaomoji Borders & Dividers",
    titleSegment: "Kaomoji Borders & Dividers ⋆⋅☆⋅⋆ to Copy",
    description:
      "Kaomoji borders and dividers to copy and paste: 70+ box lines, sparkle separators, coquette ribbons ୨୧, and bracket frames for bios, captions, and Discord.",
    intro:
      "Decorative lines, coquette ribbons, brackets, and sparkle dividers for bios, captions, and Discord servers. Tap Copy on any border or divider to frame your text or kaomoji.",
    group: "browse",
    howToName: "How to use kaomoji borders and dividers",
    tags: ["border", "divider"],
    faceGroups: [
      { id: "sparkle", heading: "Sparkle & star dividers ✧", glyphs: ["✧", "⋆", "☆", "☾", "･ﾟ"] },
      { id: "ribbons", heading: "Ribbon, heart & flower dividers ୨୧", glyphs: ["୨୧", "♡", "✿", "❀", "‿︵"] },
      { id: "boxes", heading: "Box caps & bracket frames ╭─╮", glyphs: ["┌", "╭", "╔", "꒰", "『", "【", "〖", "༺"] },
      { id: "lines", heading: "Clean line & bar borders ───", glyphs: ["━", "═", "┈", "▬", "▁", "░"] },
    ],
    howTo: [
      "Pick a line, box cap, or sparkle divider that fits the width of your bio or chat column.",
      "Tap Copy, then paste it above or below a face from [cute kaomoji](/cute-kaomoji/) or [star kaomoji](/star-kaomoji/).",
      "Preview the result on mobile before saving, since long horizontal lines can wrap onto a second row on narrow screens.",
    ],
    definition:
      "Kaomoji borders and dividers are decorative Unicode lines, ribbon bars, and box frames used to split sections in a profile bio, frame a message, or highlight a text face.",
    learnMore:
      "While mood kaomoji show an expression, borders and dividers give your text structure. They are built from Unicode box-drawing characters (━, ─, ┌, ╭, ╰, ╯), dotted leaders (┈), wave marks (‿︵‿︵), and aesthetic accents like the Odia ribbon digits ୨୧ or four-point stars ✧. Placed between your display name and your links, a single short divider turns a plain profile into a neat card.\n\nWidth matters more than anything else when pasting borders. Desktop Discord channels and Tumblr posts have room for twenty-character bars, while an Instagram or TikTok bio on a small phone screen can wrap a wide line in the middle and break the symmetry. If a border wraps on your phone, either delete two or three dashes from each side after pasting or pick one of the compact center dividers like ⋆｡°✩°｡⋆.\n\nPairings follow the mood of your profile: soft pastel and coquette accounts usually pair ୨୧ or ꒰ა ♡ ໒꒱ dividers with blushing faces from [cute kaomoji](/cute-kaomoji/) or [shy kaomoji](/shy-kaomoji/). Music and fan accounts often combine ✧･ﾟ: *✧･ﾟ:* sparkle bars with [Porter Robinson kaomoji](/guides/porter-robinson-kaomoji/) or [sparkle kaomoji](/sparkle-kaomoji/). Dark or gothic layouts tend to use ♰ crosses, ︶꒦꒷ drip borders, or shaded block bars.\n\nIf you want individual hearts, stars, and brackets to build your own custom line from scratch, visit [cute symbols](/cute-symbols/). For full multi-row drawings and sign-holding characters rather than single horizontal bars, check [kaomoji art](/art-kaomoji/).",
    faqs: [
      {
        question: "What is a kaomoji border?",
        answer:
          "A kaomoji border is a decorative text line or frame made from Unicode characters like ━, ╭, ୨୧, and ✧. People paste them above, below, or around text and kaomoji to organize bios and Discord posts.",
      },
      {
        question: "What is the difference between a kaomoji border and a divider?",
        answer:
          "A divider is a single horizontal line that separates two sections of text, like ─── ⋆⋅☆⋅⋆ ───. A border usually has top and bottom caps (╭───╮ and ╰───╯) or left and right brackets that wrap around your words.",
      },
      {
        question: "Can I use kaomoji borders in a Discord server?",
        answer:
          "Yes. They are plain text, so they work in channel names, rules posts, role menus, and your About Me. Short center dividers like ─── ⋆⋅☆⋅⋆ ─── read best in narrow channel lists; save the long box caps for announcement posts.",
      },
      {
        question: "How do I type the ୨୧ ribbon symbol in dividers?",
        answer:
          "୨୧ is two digits from the Odia script: ୨ (two) and ୧ (one). Side by side they look like a tied ribbon bow, which is why aesthetic bios use them. No standard keyboard has them, so copy the divider straight from this page.",
      },
      {
        question: "Are kaomoji dividers on this page too?",
        answer:
          "Yes. Dividers are single lines you drop between sections, and borders frame text on all sides. Both are here. For bio layout ideas, see the guide to Instagram bio dividers with kaomoji on the blog.",
      },
    ],
    related: ["/cute-symbols", "/star-kaomoji", "/sparkle-kaomoji", "/art-kaomoji", "/kaomoji-copy-paste"],
  },
  {
    path: "/roblox-kaomoji",
    label: "Roblox",
    heading: "Roblox Kaomoji",
    titleSegment: "Roblox Kaomoji (^_^) Filter-Safe Faces",
    description:
      "Roblox kaomoji to copy and paste: 85+ short keyboard faces like (^_^), UwU, (T_T), and =^.^= for Roblox chat and your About bio that rarely get hashed.",
    intro:
      "Short, clean kaomoji for Roblox, picked for your profile About section and in-game chat. Most are plain keyboard punctuation, so they are far less likely to turn into ### tags or empty boxes than fancy Unicode faces.",
    group: "browse",
    howToName: "How to use kaomoji on Roblox",
    tags: ["roblox"],
    faceGroups: [
      { id: "happy", heading: "Happy, wave & peace (^_^)v", glyphs: ["^_^", "^-^", "^o^", ":)", ":D", "\\o/", "o7"] },
      { id: "uwu", heading: "UwU, OwO & cat faces =^.^=", glyphs: ["UwU", "uwu", "OwO", "owo", ">w<", "^w^", ":3", "=3", ";3", "=^"] },
      { id: "reactions", heading: "Crying, shocked & oof (T_T)", glyphs: ["T_T", "ToT", ";_;", ";o;", ">_<", "o_o", "O_O", "x_x", "-_-", "=_="] },
      { id: "dance", heading: "Kirby dance, music & cool d(^_^)b", glyphs: ["'-'", "d(", "B_B", "⌐■"] },
    ],
    howTo: [
      "Pick a compact face under 15 characters for in-game chat or your profile About box.",
      "Tap Copy, open Roblox, and paste into your About bio, status, or experience chat.",
      "Keep them out of your name: @usernames and Display Names only accept a narrow set of characters, so text faces belong in your About bio or chat.",
    ],
    definition:
      "Roblox kaomoji are compact, single-line text faces built mostly from standard keyboard characters, like (^_^), UwU, (T_T), and =^.^=, so they display cleanly in Roblox profiles and chat.",
    learnMore:
      "Roblox has three text places with very different rules. Your @username only takes letters, numbers, and underscores, and Display Names are almost as strict, so parenthesis faces will not save there. Your profile About section and in-game experience chat accept normal punctuation, which makes them the right home for kaomoji.\n\nWhy do some kaomoji turn into ### hashes or empty boxes in Roblox? Two separate things are going on. The text filter can hash out long runs of unusual symbols because they look like spam or filter bypasses. And the UI fonts many experiences use cover Latin letters and common punctuation well, but not rarer scripts like Tibetan or Kannada that fancy kaomoji borrow for eyes. Faces made from parentheses, carets, underscores, colons, and letters, like (^_^), (>_<)b, d(^_^)b, and =^.^=, avoid both problems.\n\nIn-game chat moves fast during obbies, trading, and roleplay, so shorter faces work best. A quick o7 salute, \\(^o^)/ cheer after beating a stage, or (T_T) after falling at the last jump takes less than ten characters, so it fits in a chat bubble without wrapping.\n\nWant ready-made profile lines to paste around these faces? Our [Roblox bio ideas](/blog/roblox-bio-kaomoji-ideas/) post has About Me templates and trading statuses, or browse [uwu kaomoji](/uwu-kaomoji/) and [cool kaomoji](/cool-kaomoji/) for wider variations to use on Discord.",
    faqs: [
      {
        question: "What kaomoji work on Roblox without getting tagged as ###?",
        answer:
          "Short faces built from normal keyboard keys, like (^_^), (T_T), (>_<), UwU, OwO, =^.^=, and d(^_^)b, rarely get hashed. The filter is not public and can change, so send one test message if a face matters to you.",
      },
      {
        question: "Can you put kaomoji in your Roblox Display Name?",
        answer:
          "No. @usernames only allow letters, numbers, and underscores, and Display Names block the brackets and symbols kaomoji are made of. Put your kaomoji in your profile About section, group posts, or in-game chat instead.",
      },
      {
        question: "Why do some kaomoji show up as boxes [ ? ] in Roblox games?",
        answer:
          "Many Roblox games use UI fonts that do not include rare Japanese or mathematical characters, so the device draws an empty box instead. The keyboard faces on this page avoid that, so other players see the face you meant to send.",
      },
      {
        question: "What do o7 and d(^_^)b mean in Roblox chat?",
        answer:
          "o7 looks like a head (o) with a raised arm saluting (7). d(^_^)b is a happy face wearing headphones on both ears.",
      },
    ],
    related: ["/happy-kaomoji", "/uwu-kaomoji", "/cool-kaomoji", "/cat-kaomoji", "/kaomoji-copy-paste"],
  },
  {
    path: "/art-kaomoji",
    label: "Art",
    heading: "Kaomoji Art",
    titleSegment: "Kaomoji Art & Multiline ASCII Faces to Copy",
    description:
      "80+ kaomoji art pieces to copy and paste: multiline ASCII bunnies holding signs, stacked cats, and framed boxes that keep their line breaks in Discord and bios.",
    intro:
      "Multi-row kaomoji art, sign-holding bunnies, and stacked text drawings that span two to six lines. Tap Copy to grab the entire block with its line breaks intact.",
    group: "browse",
    howToName: "How to copy and paste kaomoji art",
    tags: ["multiline", "multi-line", "ascii art"],
    includeNewlineFaces: true,
    faceGroups: [
      { id: "bunny", heading: "Bunny & sign-holding art (\\_/)", glyphs: ["(\\_/)", "/)/)", "ᕱ", "ᘏ"] },
      { id: "cat", heading: "Stacked cat & animal art ∧_∧", glyphs: ["∧_∧", "∧＿∧", "∧∧", "ʕ"] },
      { id: "boxes", heading: "Framed box & sign art ┏━┓", glyphs: ["┏", "╔", "╭", "┌"] },
      { id: "scenes", heading: "Sparkle, flower & scene art 🌸", glyphs: ["🌸", "☁", "🌙", "✧", "☕"] },
    ],
    howTo: [
      "Tap Copy on any piece of art to copy all rows and line breaks at once.",
      "Paste into an app that keeps line breaks, such as Discord, iMessage, WhatsApp, Notes, or an Instagram bio.",
      "If you are pasting into Discord and the spacing shifts, wrap the art in triple backticks (```) so it renders in a fixed-width code block.",
    ],
    definition:
      "Kaomoji art (also called multiline kaomoji or small ASCII art) is a text drawing stacked across two or more lines, usually a bunny, cat, or character with ears on the top row, a face in the middle, and paws holding a heart, sign, or cup on the bottom row.",
    learnMore:
      "Standard kaomoji sit on a single line of text so they can slip into the end of any sentence. Kaomoji art breaks out of that single line: by stacking characters vertically with newline breaks, three short rows can draw a full standing bunny ((\\_/) over (•ㅅ•) over / づ) or a cat peeking over a wooden sign (┏━O━O━┓). Because these drawings stay narrow (usually under fifteen characters wide), so they do not scramble on mobile screens the way old 80-column desktop ASCII art does.\n\nTwo things decide whether multiline art looks right after you paste it: line breaks and spacing characters. Single-line inputs (like a Twitch chat box that sends on Enter, or a game nickname field) strip newlines and flatten the drawing into one messy row. Use multiline art in places that allow Shift+Enter or multi-row text, such as Discord messages, Instagram and TikTok bios, iMessage, Telegram, and Notes.\n\nMany pieces here use the ideographic full-width space (　) to push ears or paws into alignment above the face. Unlike a regular spacebar tap, a full-width space is not collapsed by HTML or social bios, which keeps the ears sitting squarely on top of the head. If you edit the text inside a sign box, try to keep the same number of characters so the right wall (┃ or │) stays straight.\n\nIf you only want a single horizontal separator or frame rather than a stacked character, head over to [kaomoji borders and dividers](/border-kaomoji/). For why certain fonts shift alignment on iPhone versus Android, read our [kaomoji font and display guide](/guides/kaomoji-font-and-display/).",
    faqs: [
      {
        question: "What is kaomoji art?",
        answer:
          "Kaomoji art is a small text drawing built across multiple lines, such as the famous sign-holding bunny or a cat behind a box, combining Japanese kaomoji expressions with vertical ASCII art.",
      },
      {
        question: "Why does my kaomoji art collapse into one line when I paste it?",
        answer:
          "Some text fields remove newline breaks or submit the message as soon as they see an Enter character. Paste into Discord, iMessage, Notes, or a multi-line bio field that supports line breaks.",
      },
      {
        question: "How do I keep the ears and paws aligned in Discord?",
        answer:
          "Copy the block with the Copy button here so the invisible full-width spaces stay intact, or wrap the art in triple backticks (```) in Discord to force an even monospace font.",
      },
      {
        question: "How do I put my own words inside a sign bunny or box kaomoji?",
        answer:
          "Paste the art into your notes app first, then type your word next to the bunny's paw (づ) or between the box walls (┃). Keep the word short so the box sides stay lined up.",
      },
    ],
    related: ["/border-kaomoji", "/text-faces", "/bunny-kaomoji", "/cat-kaomoji", "/kaomoji-copy-paste"],
  },
  {
    path: "/kaomoji-app",
    label: "App",
    heading: "Kaomoji App",
    titleSegment: "Kaomoji App (◕‿◕) Free Web App for Phones",
    description:
      "Use Paste Kaomoji as a free kaomoji app on iPhone, Android, PC, or Mac: one-tap copy in your browser, a home-screen icon, and no keyboard permissions.",
    intro:
      "You do not need a keyboard download that asks for full access to everything you type. Paste Kaomoji works as a web app on any phone or computer: open it, tap a face, paste it. Add it to your home screen and it opens like any other app.",
    group: "browse",
    howToName: "How to add the Paste Kaomoji app to your phone or desktop",
    howTo: [
      "Use the quick-copy pad right on this page or open any mood collection to copy faces in a single tap.",
      "On iPhone (Safari → Share → Add to Home Screen) or Android (Chrome ⋮ → Add to Home screen), save Paste Kaomoji as an app icon on your phone.",
      "On a PC or Mac, bookmark the page or keep it pinned as a tab so it is one click away while you chat.",
    ],
    definition:
      "A kaomoji app is a tool for browsing, searching, and copying Japanese text faces into your messages and bios. Paste Kaomoji works directly in the browser as a lightweight web app, so there is nothing to install.",
    learnMore:
      "Many third-party kaomoji keyboard apps in the App Store and Google Play come with two trade-offs: many ask you to turn on 'Allow Full Access' for their keyboard, and a lot of them lean on subscriptions or full-screen ads. Because kaomoji are standard Unicode text, you do not actually need a custom keyboard installed in your operating system to use them.\n\nAdding Paste Kaomoji to your phone's home screen gives you the same one-tap icon experience without handing over keyboard permissions. Every face you copy is saved locally in your browser's Recently Copied strip, so your go-to reactions sit at the top of the screen the next time you open it.\n\nLooking for a kaomoji keyboard app instead? Check what you already have first. iPhone, Android, and Windows all ship with a small built-in kaomoji picker, and our guide on [how to type kaomoji on iPhone, Android, Windows, and Mac](/guides/how-to-type-kaomoji/) shows where each one hides. Those pickers cover a few dozen classics; this site is for the other 24,000. If you want to mix and match eyes, mouths, and arms yourself, try the [kaomoji generator](/kaomoji-generator/).",
    faqs: [
      {
        question: "Is there a free kaomoji app that works without keyboard tracking?",
        answer:
          "Yes. Paste Kaomoji runs in your browser on iOS, Android, Windows, and Mac with one-tap copy and no account. It never asks for keyboard permissions, never sees what you type in other apps, and has no full-screen pop-ups or paywalls. Ads from Google AdSense help keep the site free, and they sit below the page content, never inside the copy grids. Add it to your home screen and it opens from an icon like any other app.",
      },
      {
        question: "How do I put the Paste Kaomoji app on my iPhone or Android home screen?",
        answer:
          "On iPhone, open pastekaomoji.com in Safari, tap the Share icon, and tap Add to Home Screen. On Android, open the site in Chrome, tap the three-dot menu, and tap Add to Home screen.",
      },
      {
        question: "Is third-party kaomoji keyboard software safe?",
        answer:
          "Some are fine, but a custom keyboard with 'Full Access' turned on can technically see what you type, so you are trusting the developer. Copying from a website or using your phone's built-in Japanese Kana keyboard avoids that trade-off.",
      },
      {
        question: "How do I use Paste Kaomoji on a PC or Mac?",
        answer:
          "Open the site in any browser and bookmark it or keep it pinned as a tab. Click a face to copy it, then paste with Ctrl+V on Windows or Cmd+V on Mac into Discord, Twitch, Google Docs, or anywhere else.",
      },
    ],
    related: ["/kaomoji-copy-paste", "/kaomoji-generator", "/cute-kaomoji", "/happy-kaomoji"],
  },
  {
    path: "/about",
    label: "About",
    heading: "About",
    titleSegment: "About",
    description:
      "About Paste Kaomoji: curated kaomoji and text-face library with mood pages, integrity filters, and MIT-licensed source attribution.",
    intro:
      "Paste Kaomoji is a focused library for copying kaomoji and text faces. The goal is simple: find, copy, and paste, without a giant emoji catalog.",
    group: "trust",
    definition:
      "Paste Kaomoji is a focused copy-paste library for Japanese-style text faces and related character expressions. Faces are Unicode text you can edit, not a sticker pack locked to one app.",
    learnMore:
      "Kaomoji (often called Japanese emoticons) are usually read upright, with eyes carrying most of the mood. This site groups faces by mood so you can find, copy, and paste without wading through thousands of random faces.\n\nEach mood page on Paste Kaomoji pairs a face grid with a short explanation of how that mood is built: which eye shapes, mouths, arms, and symbols carry the feeling, and when the face fits a conversation. The aim is to help you choose a face with confidence instead of guessing from a long list. Pages also link to nearby moods, so you can move from sad to crying or from happy to excited when the first page is not quite right.\n\nThe site is kept intentionally simple. There are no accounts, no paid packs, and no uploads; faces are plain Unicode text that you copy with one tap. We review categories to remove duplicates, broken characters, and faces that do not fit a mood, and we welcome corrections by email when a face looks wrong on your device.",
    faqs: [
      {
        question: "How are faces sorted into moods?",
        answer: "Faces are grouped by the feeling their eyes, mouth, and extras suggest, then checked by hand. A face can appear on more than one page when it fits several moods, such as a blushing smile on both shy and happy.",
      },
      {
        question: "Who is Paste Kaomoji for?",
        answer: "Anyone who wants a fast, free way to copy kaomoji and text faces into chat, captions, or bios without creating an account.",
      },
      {
        question: "Where do the faces come from?",
        answer: "Much of the expanded catalog comes from the open kaomoji-collection project (MIT License), curated by Kaomojiya. Paste Kaomoji is not affiliated with that project. We dedupe faces, add English names and tags, and check each category so a face only shows up where its mood actually fits. It is not a straight copy of the source list.",
      },
      {
        question: "Does this site sell faces or require signup?",
        answer: "No. Faces are Unicode text arranged for browsing. There is no paywall and no account to make; you copy from the grid and paste wherever you need.",
      },
    ],
    related: ["/contact", "/privacy"],
  },
  {
    path: "/contact",
    label: "Contact",
    heading: "Contact",
    titleSegment: "Contact",
    description:
      "Email Paste Kaomoji at hello@pastekaomoji.com with face suggestions, corrections, display problems, or rights requests. We reply within a few business days.",
    intro:
      "Send corrections, face suggestions, or site questions by email at hello@pastekaomoji.com. There is no account system and no contact form.",
    group: "trust",
    related: ["/about", "/privacy"],
  },
  {
    path: "/privacy",
    label: "Privacy",
    heading: "Privacy",
    titleSegment: "Privacy",
    description:
      "Privacy notes for Paste Kaomoji: copy storage, Google AdSense, and consent choices in the EEA, UK, Switzerland, and U.S. states.",
    intro:
      "Privacy policy for pastekaomoji.com, effective October 20, 2026. Plain-language summary of what the site stores, how copy works, and how advertising and consent messages work.",
    group: "trust",
    related: ["/terms", "/contact"],
  },
  {
    path: "/terms",
    label: "Terms",
    heading: "Terms",
    titleSegment: "Terms",
    description:
      "Terms of use for Paste Kaomoji. Faces are Unicode text; the site is a free copy-paste library.",
    intro:
      "Terms of use for pastekaomoji.com, effective October 21, 2026. How you may use the library and what we provide.",
    group: "trust",
    related: ["/privacy", "/about"],
  },
  {
    path: "/disclaimer",
    label: "Disclaimer",
    heading: "Disclaimer",
    titleSegment: "Disclaimer",
    description:
      "Disclaimer for Paste Kaomoji: information accuracy, advertising, external links, and trademarks on this free kaomoji library.",
    intro:
      "What Paste Kaomoji does and does not promise, effective October 21, 2026: accuracy of face meanings, advertising, links to other sites, and trademarks.",
    group: "trust",
    related: ["/terms", "/privacy"],
  },
];

// Emoji cluster pages (data/emoji-pages.ts).
pages.push(...emojiPages);
pages.push(...emojiPages2);

// Keyword-gap copy: extra FAQs / prose per existing page (see data/gap-copy.ts).
for (const map of [gapCopy, gapCopy2]) {
  for (const [path, extra] of Object.entries(map)) {
    const page = pages.find((item) => item.path === path);
    if (!page) throw new Error(`gapCopy: unknown page ${path}`);
    if (extra.faqs) page.faqs = [...(page.faqs ?? []), ...extra.faqs];
    if (extra.learnMore) page.learnMore = page.learnMore ? `${page.learnMore}

${extra.learnMore}` : extra.learnMore;
  }
}

export const getPage = memo(function getPage(path: string): SitePage {
  const page = pages.find((item) => item.path === path);
  if (!page) {
    throw new Error(`Unknown page: ${path}`);
  }
  return page;
});

export function pagesByGroup(group: PageGroup): SitePage[] {
  return pages.filter((page) => page.group === group);
}

/** Top-level browse pages only (excludes nested subcategory children). */
export function topLevelBrowsePages(): SitePage[] {
  return pagesByGroup("browse").filter((page) => !page.parentPath);
}

/** Max related links per page (own picks first, then reciprocal links). */
const RELATED_LIMIT = 8;

/**
 * Hand-picked related pages, then pages that list this one in their own
 * `related` (reciprocal), so every link earns a link back and no browse page
 * depends on nav/footer alone for internal links.
 */
export function relatedPages(page: SitePage): SitePage[] {
  const out = page.related.map((path) => getPage(path));
  const seen = new Set([page.path, ...page.related]);
  for (const other of pages) {
    if (out.length >= RELATED_LIMIT) break;
    if (seen.has(other.path) || other.path === "/") continue;
    if (other.group !== page.group) continue;
    if (other.related.includes(page.path)) {
      out.push(other);
      seen.add(other.path);
    }
  }
  return out;
}

/** Sibling subcategory pages that share the same parentPath (excludes self). */
export function siblingPages(page: SitePage): SitePage[] {
  if (!page.parentPath) return [];
  return pages.filter(
    (item) => item.parentPath === page.parentPath && item.path !== page.path,
  );
}

/** Child subcategory pages under a parent path. */
export function childPages(parentPath: string): SitePage[] {
  return pages.filter((item) => item.parentPath === parentPath);
}

/** "All" + child chips for a parent page or one of its children (empty when none). */
export function subcategoryNavItems(page: SitePage): { path: string; label: string }[] {
  const parentPath = page.parentPath ?? (childPages(page.path).length ? page.path : null);
  if (!parentPath) return [];
  const parent = getPage(parentPath);
  const children = childPages(parentPath);
  if (children.length === 0) return [];
  return [
    { path: parent.path, label: `All ${parent.label.toLowerCase()}` },
    ...children.map((child) => ({ path: child.path, label: child.label })),
  ];
}

/** Client-safe slice of a page (no copy text) for header nav and search scope. */
export type NavPage = {
  path: string;
  label: string;
  group: PageGroup;
  tags?: string[];
  category?: string;
};

/** Slim page list the layout hands to client chrome, so lib/site.ts stays server-only. */
export function navPages(): NavPage[] {
  return pages.map(({ path, label, group, tags, category }) => ({
    path,
    label,
    group,
    ...(tags ? { tags } : {}),
    ...(category ? { category } : {}),
  }));
}
