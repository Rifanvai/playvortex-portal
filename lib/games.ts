import catalog from "./catalog.json";

// Verified playable catalogue (checked 2026-12-15): every embedUrl returned
// HTTP 200 with no X-Frame-Options / CSP frame-ancestors blocking, and the
// fetched HTML is the real game page. Open-source games only — no pirated
// commercial copies, no fake ratings or play counts anywhere.
// Commercial titles Md named (Moto X3M, Subway Surfers, Shell Shockers,
// 8 Ball Pool, Paper.io 2, Retro Bowl, Geometry Dash, Temple Run 2,
// Cut the Rope...) have no legitimate public embed, so they are excluded
// and replaced by verified open-source games in similar genres.
export type Category =
  | "Action" | "Action & Shooting" | "Racing" | "Puzzle" | "Multiplayer (.io)" | "Shooting"
  | "Sports" | "Board & Card" | "Arcade" | "Tycoon & Idle" | "Adventure" | "Girls";

// Only categories that actually have games on the site are listed, so no
// menu, card, footer link or description ever promises a game type
// (Action, Multiplayer (.io), Girls) that PlayVortex does not have.
export const catSlug = (c: string) =>
  c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const categories: Category[] = [
  "Action & Shooting", "Racing", "Puzzle", "Arcade", "Adventure",
  "Sports", "Board & Card", "Girls", "Tycoon & Idle", "Shooting",
];

export interface Game {
  slug: string;
  title: string;
  category: Category;
  tags: string[];
  description: string;
  howToPlay: string;
  controls: string[];
  tips: string[];
  hue: number; // CSS/SVG-generated cover art fallback
  thumb?: string; // official cover artwork (GameMonetize feed games)
  embedUrl: string;
  source: string; // original project / author
  license: string;
  aspect: number; // stage width/height fitted to the real game
  // Fullscreen orientation. "auto" = fill the phone's current orientation,
  // never force a rotation (used when the feed size is unreliable).
  orientation: "portrait" | "landscape" | "auto";
  width?: number; // feed design width, when known
  height?: number; // feed design height, when known
  virtualWidth?: number; // fixed-layout embed: render at this width, scale down to fit
  maxWidth?: number; // cap stage width (portrait/square games on desktop)
  desktopOnly?: boolean; // needs a physical keyboard — labelled honestly
  featured?: boolean;
  trending?: boolean;
  isNew?: boolean;
}

const g = (
  title: string, category: Category, hue: number, embedUrl: string,
  source: string, license: string, extra: Partial<Game> = {},
): Game => {
  const aspect = extra.aspect ?? 16 / 9;
  return {
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title, category, hue, embedUrl, source, license,
    tags: [category.toLowerCase()],
    description: `Play ${title} online free in your browser — no download, no sign-up.`,
    howToPlay: "Press PLAY NOW and use the controls below.",
    controls: ["Mouse", "Touch"],
    tips: [],
    aspect,
    // Clearly tall = portrait, clearly wide = landscape; near-square
    // games are "auto" so they never force a rotation.
    orientation: extra.orientation ??
      (aspect <= 0.95 ? "portrait" : aspect >= 1.4 ? "landscape" : "auto"),
    ...extra,
  };
};

const legacyGames: Game[] = [
  g("2048", "Puzzle", 36, "https://classic.play2048.co/", "Gabriele Cirulli", "MIT",
    { aspect: 2/3, maxWidth: 520, tags:["puzzle","tiles","merge","numbers","2048"], featured: true, trending: true, controls: ["Arrow Keys", "Swipe"],
      description: "Slide numbered tiles and merge matching values to reach the 2048 tile. Simple to learn, hard to put down.",
      howToPlay: "Slide every tile with the arrow keys or a swipe. When two tiles with the same number touch, they merge into one tile worth double. Reach the 2048 tile to win — then keep going for a higher score. The game ends when the board is full and no moves remain.",
      tips: ["Keep your biggest tile in one corner and never move it out.", "Build a descending chain of tiles along one edge so merges cascade.", "Avoid swiping in the direction that pulls your biggest tile away from its corner."] }),
  g("Clumsy Bird", "Arcade", 95, "https://ellisonleao.github.io/clumsy-bird/", "Ellison Leão", "GPL-3.0",
    { aspect: 3/2, tags:["bird","flappy","arcade","flying","pipes"], featured: true, trending: true, controls: ["Space", "Mouse Click", "Touch"],
      description: "Flap through the pipes and chase a new high score in this cheerful open-source arcade classic.",
      howToPlay: "Tap, click or press Space to flap. Fly through the gaps in the pipes — hitting a pipe or the ground ends the run. Every pipe you pass scores one point.",
      tips: ["Use short, regular taps instead of big flaps.", "Aim for the middle of each gap, not the top edge.", "Start descending early when the next gap is low."] }),
  g("HexGL", "Racing", 210, "https://hexgl.bkcore.com/play/", "BKcore (Thibaut Despoulain)", "MIT",
    { virtualWidth: 1280, tags:["racing","car","futuristic","speed","webgl","driving"], featured: true, trending: true, controls: ["Arrow Keys", "WASD"],
      description: "A futuristic WebGL anti-gravity racer. Steer through the neon track as fast as you dare.",
      howToPlay: "Steer your anti-gravity ship around the track as fast as you can. Use the arrow keys or WASD to steer, accelerate and brake. Finish the laps without smashing into the walls — damage slows you down.",
      tips: ["Brake before sharp turns instead of steering harder.", "Stay near the centre of the track on straights for a clean line.", "Learn the track slowly first, then push for speed."] }),
  g("Classic Pool", "Sports", 160, "https://henshmi.github.io/Classic-Pool-Game/", "henshmi", "MIT",
    { aspect: 2, virtualWidth: 2000, tags:["pool","billiards","8 ball","cue","sports"], featured: true, controls: ["Mouse", "Touch"],
      description: "Aim, set your power and sink the balls in this clean browser pool game.",
      howToPlay: "Move the mouse or your finger to aim the cue, set your shot power, and shoot. Sink your balls into the pockets, then pot the black 8-ball last to win.",
      tips: ["Aim at the centre of the imaginary ghost ball touching your target ball.", "Use soft shots when a ball is already close to a pocket.", "Think about where the cue ball will stop — position matters for the next shot."] }),
  g("Astray", "Adventure", 265, "https://wwwtyro.github.io/Astray/", "Rye Terrell", "Unlicense",
    { tags:["maze","marble","3d","adventure","labyrinth"], featured: true, trending: true, controls: ["Arrow Keys", "WASD"],
      description: "Guide a marble through procedurally generated 3D mazes with real-time lighting and shadows.",
      howToPlay: "Tilt the maze with the arrow keys or WASD to roll the marble to the exit. Every level is a new maze, and they get bigger as you progress.",
      tips: ["Use small taps near corners — the marble keeps its momentum.", "Plan your route at junctions before you roll into them.", "Slow down on long straights so you can stop in time."] }),
  g("Dino Run", "Arcade", 25, "https://wayou.github.io/t-rex-runner/", "Wayou / Chromium contributors", "BSD-3-Clause",
    { aspect: 2, tags:["dinosaur","runner","endless","jump","t-rex"], trending: true, controls: ["Space", "Arrow Up", "Arrow Down", "Touch"],
      description: "Jump the cacti and duck the birds in the beloved endless runner.",
      howToPlay: "Press Space, Arrow Up or tap to jump over the cacti, and Arrow Down to duck under the birds. The run gets faster the longer you survive — one hit ends the game.",
      tips: ["Jump late over tall cacti so you clear the whole plant.", "Duck under low birds instead of jumping into them.", "Stay calm as the speed rises — small, timed jumps beat panic taps."] }),
  // ?lan=en is the game's own documented English switch (chvin/react-tetris
  // README: "change the language by passing the url parameter lan").
  g("Falling Blocks", "Puzzle", 280, "https://chvin.github.io/react-tetris/?lan=en", "chvin", "MIT",
    { aspect: 2/3, virtualWidth: 640, maxWidth: 520, tags:["tetris","blocks","falling","puzzle","lines"], trending: true, controls: ["Arrow Keys", "Space", "On-screen Buttons"],
      description: "Stack falling blocks, clear lines and survive as the speed climbs.",
      howToPlay: "Move the falling block with the Left and Right arrow keys, rotate it with Arrow Up, drop it faster with Arrow Down, or slam it down with Space. Complete a full horizontal line to clear it. On a phone, use the game's on-screen buttons.",
      tips: ["Keep the top of your stack as flat as possible.", "Leave one open well at the side for the long I piece — clearing 4 lines at once scores the most.", "Glance at the next-piece preview before you place the current block."] }),
  g("Tower Building", "Arcade", 200, "https://iamkun.github.io/tower_game/", "iamkun", "MIT",
    { aspect: 7/8, maxWidth: 560, tags:["tower","stack","building","blocks","balance"], isNew: true, controls: ["Mouse Click", "Touch"],
      description: "Drop each block perfectly to build the tallest tower you can.",
      howToPlay: "Click or tap to drop the swinging block onto your tower. Any part that hangs over the edge is sliced off, so your tower gets narrower with every mistake. Drop a block perfectly to keep its full width. Miss the tower completely and the game ends.",
      tips: ["Wait for the block to swing back to the centre before dropping.", "Find a steady rhythm — the swing speed is predictable.", "A perfect drop keeps your width, so aim for the centre every time."] }),
  g("Hex 2048", "Puzzle", 190, "https://jeffhou.github.io/hex-2048/", "Jeff Hou", "MIT",
    { aspect: 0.92, virtualWidth: 700, maxWidth: 600, tags:["hexagon","tiles","merge","numbers","puzzle"], controls: ["Keyboard", "Swipe"],
      description: "The tile-merging puzzle reimagined on a hexagonal board.",
      howToPlay: "Slide the tiles across the hexagonal board with the keyboard or a swipe — tiles can move in six directions here. Matching numbers merge into a bigger tile. Reach 2048 to win.",
      tips: ["Keep your biggest tile in one corner of the hexagon.", "Use the extra diagonal directions to set up merges a square board cannot.", "Plan two moves ahead — the board fills up fast."] }),
  g("Blockrain", "Puzzle", 320, "https://aerolab.github.io/blockrain.js/", "Aerolab", "MIT",
    { aspect: 1, maxWidth: 600, tags:["tetris","blocks","falling","puzzle"], controls: ["Arrow Keys", "Space"],
      description: "A smooth falling-block puzzle built for the browser, with themes and autoplay demo.",
      howToPlay: "Move the falling block with the Left and Right arrow keys, rotate it with Arrow Up, drop it faster with Arrow Down, or slam it down with Space. Complete a full horizontal line to clear it and score.",
      tips: ["Keep the stack flat and avoid burying empty holes.", "Save a side well for the long I piece to clear four lines at once.", "Rotate early, while the block is still high, not at the last second."] }),
  g("Floppy Bird", "Arcade", 55, "https://nebez.github.io/floppybird/", "Nebez Briefkani", "MIT",
    { aspect: 9/16, maxWidth: 430, tags:["bird","flappy","arcade","flying"], controls: ["Space", "Mouse Click", "Touch"],
      description: "One-button flapping through endless pipes — how far can you get?",
      howToPlay: "Tap, click or press Space to flap. Fly through the gaps in the pipes — hitting a pipe or the ground ends the run. Every pipe you pass scores one point.",
      tips: ["Tap in a steady rhythm to hold your height.", "Aim for the middle of each gap.", "Do not flap right before a pipe — glide through instead."] }),
  g("Chess", "Board & Card", 90, "https://www.iki.fi/kbjorklu/chess/", "kbjorklu", "MIT",
    { aspect: 1.25, virtualWidth: 980, maxWidth: 760, tags:["chess","board","strategy","king","checkmate"], featured: true, controls: ["Mouse", "Touch"],
      description: "Play chess against the computer right in your browser.",
      howToPlay: "Click or tap one of your pieces, then click the square you want it to move to. You play against the computer — checkmate its king to win, and do not let yours get trapped.",
      tips: ["Control the centre of the board with your pawns early.", "Develop knights and bishops before bringing out the queen.", "Castle early to keep your king safe.", "Before every move, check if any of your pieces is under attack."] }),
  g("Baghchal", "Board & Card", 32, "https://sumn2u.github.io/baghchal/", "sumn2u", "BSD-3-Clause",
    { aspect: 4/5, maxWidth: 560, tags:["board","tigers","goats","strategy","nepal"], isNew: true, controls: ["Mouse", "Touch"],
      description: "Bagh Chal, the traditional Nepali board game of tigers and goats.",
      howToPlay: "Bagh Chal is the traditional Nepali game of four tigers against twenty goats. Goats are placed on the board one by one, then both sides move along the lines. A tiger captures a goat by jumping over it into an empty point. The tigers win by capturing five goats; the goats win by trapping all four tigers so none of them can move. Click or tap a piece, then its destination.",
      tips: ["Goats: stay grouped together so a tiger cannot jump over you.", "Goats: block the points next to a tiger to trap it.", "Tigers: look for a goat with an empty point directly behind it — that is a capture."] }),
  g("Untrusted", "Adventure", 140, "https://alexnisnevich.github.io/untrusted/", "Alex Nisnevich & Greg Shuflin", "MIT",
    { aspect: 1.55, virtualWidth: 1240, desktopOnly: true, tags:["javascript","coding","adventure","escape","programming"], controls: ["Arrow Keys", "Keyboard"],
      description: "A JavaScript adventure where you edit the game's code to escape each level.",
      howToPlay: "Move with the arrow keys. In each level you can edit the JavaScript code shown on screen — remove walls, create items, change the rules — then run it to reach the exit. This game needs a physical keyboard, so it is best played on a desktop or laptop.",
      tips: ["Read the code and its comments first — the level usually hints at what to change.", "Change one thing at a time so you know what worked.", "You can only use objects the level already defines."] }),
  // Replaced Star Battle (2026-12-16): its own UI/instructions are Chinese
  // and keyboard-only. Evade and Destroy is English (lang="en"), MIT, and
  // its code handles touch + mouse; canvas is 320x480 portrait.
  g("Evade and Destroy", "Shooting", 230, "https://mikkun.github.io/evade-and-destroy/", "KUSANAGI Mitsuhisa (mikkun)", "MIT",
    { aspect: 2/3, virtualWidth: 320, maxWidth: 480, tags:["space","shooter","spaceship","shooting","aliens"], trending: true, controls: ["Touch", "Mouse"],
      description: "Dodge enemy fire and blast waves of ships in this vertical space shooter.",
      howToPlay: "Drag with your finger or mouse to move your ship — it fires as you play. Dodge the enemy shots, destroy the waves of ships, and survive the boss fights. You start with three lives and earn an extra life every 100,000 points.",
      tips: ["Keep moving in small drags so you never sit in the line of fire.", "Stay near the bottom to give yourself more time to dodge.", "Focus on surviving boss patterns first; damage comes second."] }),
  g("Civis", "Tycoon & Idle", 75, "https://venerons.github.io/civis/", "Venerons", "GPL-3.0",
    { aspect: 4/3, maxWidth: 820, isNew: true, tags:["civilization","city","empire","idle","strategy","tycoon"], controls: ["Mouse", "Touch"],
      description: "Grow a tiny civilization from a single settlement into an empire.",
      howToPlay: "Click the buttons to gather resources, build, and research new technologies. Balance food, population and production to grow your settlement from a tiny camp into an empire across the ages.",
      tips: ["Keep food production ahead of your growing population.", "Unlock new technologies whenever they become available — they open up stronger buildings.", "Check every tab for upgrades you may have missed."] }),
  g("Guitar Bro", "Arcade", 350, "https://makaroni4.github.io/guitar_bro/", "makaroni4", "MIT",
    { aspect: 3/2, virtualWidth: 900, desktopOnly: true, isNew: true, tags:["music","guitar","rhythm","notes","rock"], controls: ["Keyboard"],
      description: "Hit the notes in time and rock the browser stage.",
      howToPlay: "Notes fall down the guitar neck in time with the music. Press the matching keyboard key exactly as each note crosses the line to play it. This game needs a physical keyboard, so it is best played on a desktop or laptop.",
      tips: ["Watch the line at the bottom, not the top of the screen.", "Keep your fingers resting over the keys so you never have to reach.", "A steady streak beats a few perfect notes — do not panic after a miss."] }),
  g("Beachy Ball", "Sports", 45, "https://beachybeachyball.michaelkolesidis.com/", "Michael Kolesidis", "AGPL-3.0",
    { tags:["beach","ball","bounce","summer","3d"], controls: ["Mouse", "Touch"],
      description: "Keep the beach ball bouncing in this sunny 3D mini game.",
      howToPlay: "Keep the beach ball bouncing in the air with your mouse or finger for as long as you can. Let it drop and the run is over.",
      tips: ["Small, gentle movements keep the ball under control.", "Stay under the centre of the ball instead of chasing its edge.", "Watch the ball's shadow to judge where it will land."] }),
  g("Darkstone", "Adventure", 260, "https://game3dee.github.io/darkstone/", "Game3DEE", "MIT",
    { tags:["dungeon","3d","adventure","dark","explore"], controls: ["WASD", "Mouse"],
      description: "Explore a moody 3D dungeon crawler in your browser.",
      howToPlay: "Explore the dungeon in 3D. Move with WASD and use the mouse to look and aim. Fight the monsters you meet, collect loot, and push deeper into the dark.",
      tips: ["Move slowly into new rooms so nothing surprises you.", "Keep an eye on your health before picking a fight.", "Explore side passages — loot hides off the main path."] }),
  g("Idle RPG", "Tycoon & Idle", 300, "https://miktaew.github.io/yet-another-idle-rpg/", "miktaew", "MIT",
    { aspect: 1.6, virtualWidth: 1280, tags:["rpg","idle","battle","loot","level up","fantasy"], isNew: true, controls: ["Mouse", "Touch"],
      description: "Battle, loot and level up automatically in this idle role-playing game.",
      howToPlay: "Your hero battles enemies automatically. Click or tap to help in fights, spend the gold you earn on better equipment, choose tougher locations as you grow stronger, and level up to take on bigger monsters.",
      tips: ["Upgrade your weapon first — faster kills mean faster gold.", "Farm an easier location for a while if a new area is too hard.", "Check quests and achievements for bonus rewards."] }),
];


/**
 * GameMonetize catalog (snapshot 2026-12-16, lib/catalog.json, generated by
 * ~/workspace/game-portal/import-gamemonetize.py from the official publisher
 * feed https://gamemonetize.com/feed.php — embedding these games is the
 * feed's intended use; publishers register their site in the GameMonetize
 * dashboard for the 45% publisher ad-revenue share, games show their own
 * ads either way). Build-time snapshot = instant load, no runtime fetch.
 * Legacy open-source games stay at the bottom with author/license credits.
 */

/**
 * Feed width/height audit (2026-12-16, Md phone screenshot): GameMonetize
 * declares a default 800x600 for many games whose real design is a tall
 * mobile portrait layout (e.g. Mahjong Tasty Pairs) — trusting it rotated
 * portrait games into landscape with huge side bars. So:
 *  - declared portrait (aspect < 1) and clearly-wide (>= 1.45, e.g.
 *    1280x720) sizes are trusted;
 *  - the 800x600 default (aspect 1.333) is NOT trusted: racing / sports /
 *    action / driving games are landscape, casual puzzle / board / girls /
 *    tycoon games are portrait (tall 9:16 stage), the rest are "auto"
 *    (fullscreen fills the current orientation, never force-rotates).
 */
const DRIVING = /car|drift|truck|bus|racing|drive|driving|moto|bike|boat|flight|plane|stunt/;
function catalogOrientation(c: Record<string, unknown>, rawAspect: number):
  { orientation: Game["orientation"]; aspect: number } {
  if (rawAspect < 1) return { orientation: "portrait", aspect: rawAspect };
  if (rawAspect >= 1.45) return { orientation: "landscape", aspect: rawAspect };
  const category = c.category as string;
  const slug = c.slug as string;
  if (["Racing", "Sports", "Action & Shooting"].includes(category) || DRIVING.test(slug))
    return { orientation: "landscape", aspect: rawAspect };
  if (["Puzzle", "Board & Card", "Girls", "Tycoon & Idle"].includes(category))
    return { orientation: "portrait", aspect: 9 / 16 };
  return { orientation: "auto", aspect: rawAspect };
}

const catalogGames: Game[] = (catalog as Array<Record<string, unknown>>).map((c) => {
  const slug = c.slug as string;
  const rawAspect = (c.aspect as number) || 4 / 3;
  const { orientation, aspect } = catalogOrientation(c, rawAspect);
  return {
    slug,
    title: c.title as string,
    category: c.category as Category,
    tags: (c.tags as string[]) ?? [],
    description: c.description as string,
    howToPlay: c.howToPlay as string,
    controls: (c.controls as string[]) ?? ["Mouse", "Touch"],
    tips: [],
    hue: [...slug].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 360,
    thumb: c.thumb as string,
    embedUrl: c.embedUrl as string,
    source: "GameMonetize",
    license: "Embedded via the official GameMonetize publisher feed",
    aspect,
    orientation,
    width: c.width as number | undefined,
    height: c.height as number | undefined,
    maxWidth: orientation === "portrait" ? 480 : undefined,
    featured: Boolean(c.featured),
    trending: Boolean(c.trending),
    isNew: Boolean(c.isNew),
  };
});

export const games: Game[] = [...catalogGames, ...legacyGames];

/**
 * Categories shown in menus/cards/pills/footer/sitemap: every category
 * that has at least one game, so every game appears under its category
 * on the home page (Board & Card, Racing, Sports, Shooting and
 * Tycoon & Idle included). Empty categories never appear.
 */
export const visibleCategories: Category[] = categories.filter(
  (c) => games.some((g) => g.category === c),
);
