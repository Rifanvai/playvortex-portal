// Verified playable catalogue (checked 2026-12-15): every embedUrl returned
// HTTP 200 with no X-Frame-Options / CSP frame-ancestors blocking, and the
// fetched HTML is the real game page. Open-source games only — no pirated
// commercial copies, no fake ratings or play counts anywhere.
// Commercial titles Md named (Moto X3M, Subway Surfers, Shell Shockers,
// 8 Ball Pool, Paper.io 2, Retro Bowl, Geometry Dash, Temple Run 2,
// Cut the Rope...) have no legitimate public embed, so they are excluded
// and replaced by verified open-source games in similar genres.
export type Category =
  | "Action" | "Racing" | "Puzzle" | "Multiplayer (.io)" | "Shooting"
  | "Sports" | "Board & Card" | "Arcade" | "Tycoon & Idle" | "Adventure" | "Girls";

export const MIN_CATEGORY_GAMES = 3;

export const categories: Category[] = [
  "Action", "Racing", "Puzzle", "Multiplayer (.io)", "Shooting",
  "Sports", "Board & Card", "Arcade", "Tycoon & Idle", "Adventure", "Girls",
];

export interface Game {
  slug: string;
  title: string;
  category: Category;
  tags: string[];
  description: string;
  howToPlay: string;
  controls: string[];
  hue: number; // CSS/SVG-generated cover art — no copyrighted thumbnails
  embedUrl: string;
  source: string; // original project / author
  license: string;
  aspect: number; // stage width/height fitted to the real game
  virtualWidth?: number; // fixed-layout embed: render at this width, scale down to fit
  maxWidth?: number; // cap stage width (portrait/square games on desktop)
  featured?: boolean;
  trending?: boolean;
  isNew?: boolean;
}

const g = (
  title: string, category: Category, hue: number, embedUrl: string,
  source: string, license: string, extra: Partial<Game> = {},
): Game => ({
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  title, category, hue, embedUrl, source, license,
  tags: [category.toLowerCase()],
  description: `Play ${title} online free in your browser — no download, no sign-up.`,
  howToPlay: "Press PLAY NOW and use the controls below. Works on desktop and mobile.",
  controls: ["Mouse", "Touch"],
  aspect: 16 / 9,
  ...extra,
});

export const games: Game[] = [
  g("2048", "Puzzle", 36, "https://classic.play2048.co/", "Gabriele Cirulli", "MIT",
    { aspect: 2/3, maxWidth: 520, tags:["puzzle","tiles","merge","numbers","2048"], featured: true, trending: true, controls: ["Arrow Keys", "Swipe"], description: "Slide numbered tiles and merge matching values to reach the 2048 tile. Simple to learn, hard to put down." }),
  g("Clumsy Bird", "Arcade", 95, "https://ellisonleao.github.io/clumsy-bird/", "Ellison Leão", "GPL-3.0",
    { aspect: 3/2, tags:["bird","flappy","arcade","flying","pipes"], featured: true, trending: true, controls: ["Space", "Mouse", "Touch"], description: "Flap through the pipes and chase a new high score in this cheerful open-source arcade classic." }),
  g("HexGL", "Racing", 210, "https://hexgl.bkcore.com/play/", "BKcore (Thibaut Despoulain)", "MIT",
    { virtualWidth: 1280, tags:["racing","car","futuristic","speed","webgl","driving"], featured: true, trending: true, controls: ["Arrow Keys", "WASD"], description: "A futuristic WebGL anti-gravity racer. Steer through the neon track as fast as you dare." }),
  g("Classic Pool", "Sports", 160, "https://henshmi.github.io/Classic-Pool-Game/", "henshmi", "MIT",
    { aspect: 2, virtualWidth: 2000, tags:["pool","billiards","8 ball","cue","sports"], featured: true, controls: ["Mouse", "Touch"], description: "Aim, set your power and sink the balls in this clean browser pool game." }),
  g("Astray", "Adventure", 265, "https://wwwtyro.github.io/Astray/", "Rye Terrell", "Unlicense",
    { tags:["maze","marble","3d","adventure","labyrinth"], featured: true, trending: true, controls: ["Arrow Keys", "WASD"], description: "Guide a marble through procedurally generated 3D mazes with real-time lighting and shadows." }),
  g("Dino Run", "Arcade", 25, "https://wayou.github.io/t-rex-runner/", "Wayou / Chromium contributors", "BSD-3-Clause",
    { aspect: 2, tags:["dinosaur","runner","endless","jump","t-rex"], trending: true, controls: ["Space", "Arrow Up", "Touch"], description: "Jump the cacti and duck the birds in the beloved endless runner." }),
  g("Falling Blocks", "Puzzle", 280, "https://chvin.github.io/react-tetris/", "chvin", "MIT",
    { aspect: 2/3, virtualWidth: 640, maxWidth: 520, tags:["tetris","blocks","falling","puzzle","lines"], trending: true, controls: ["Arrow Keys", "Space"], description: "Stack falling blocks, clear lines and survive as the speed climbs." }),
  g("Tower Building", "Arcade", 200, "https://iamkun.github.io/tower_game/", "iamkun", "MIT",
    { aspect: 7/8, maxWidth: 560, tags:["tower","stack","building","blocks","balance"], isNew: true, controls: ["Mouse", "Touch"], description: "Drop each block perfectly to build the tallest tower you can." }),
  g("Hex 2048", "Puzzle", 190, "https://jeffhou.github.io/hex-2048/", "Jeff Hou", "MIT",
    { aspect: 0.92, virtualWidth: 700, maxWidth: 600, tags:["hexagon","tiles","merge","numbers","puzzle"], controls: ["Arrow Keys", "Swipe"], description: "The tile-merging puzzle reimagined on a hexagonal board." }),
  g("Blockrain", "Puzzle", 320, "https://aerolab.github.io/blockrain.js/", "Aerolab", "MIT",
    { aspect: 1, maxWidth: 600, tags:["tetris","blocks","falling","puzzle"], controls: ["Arrow Keys", "Space"], description: "A smooth falling-block puzzle built for the browser, with themes and autoplay demo." }),
  g("Floppy Bird", "Arcade", 55, "https://nebez.github.io/floppybird/", "Nebez Briefkani", "MIT",
    { aspect: 9/16, maxWidth: 430, tags:["bird","flappy","arcade","flying"], controls: ["Space", "Mouse", "Touch"], description: "One-button flapping through endless pipes — how far can you get?" }),
  g("Chess", "Board & Card", 90, "https://www.iki.fi/kbjorklu/chess/", "kbjorklu", "MIT",
    { aspect: 1.25, virtualWidth: 980, maxWidth: 760, tags:["chess","board","strategy","king","checkmate"], featured: true, controls: ["Mouse", "Touch"], description: "Play chess against the computer right in your browser." }),
  g("Baghchal", "Board & Card", 32, "https://sumn2u.github.io/baghchal/", "sumn2u", "BSD-3-Clause",
    { aspect: 4/5, maxWidth: 560, tags:["board","tigers","goats","strategy","nepal"], isNew: true, controls: ["Mouse", "Touch"], description: "Bagh Chal, the traditional Nepali board game of tigers and goats." }),
  g("Untrusted", "Adventure", 140, "https://alexnisnevich.github.io/untrusted/", "Alex Nisnevich & Greg Shuflin", "MIT",
    { aspect: 1.55, virtualWidth: 1240, tags:["javascript","coding","adventure","escape","programming"], controls: ["Arrow Keys", "Keyboard"], description: "A JavaScript adventure where you edit the game's code to escape each level." }),
  g("Star Battle", "Shooting", 230, "https://4ark.me/star-battle/", "gd4Ark", "MIT",
    { aspect: 3/4, maxWidth: 540, tags:["space","shooter","spaceship","shooting","aliens"], trending: true, controls: ["Arrow Keys", "Space", "Touch"], description: "Blast waves of enemy ships in this fast vertical space shooter." }),
  g("Civis", "Tycoon & Idle", 75, "https://venerons.github.io/civis/", "Venerons", "GPL-3.0",
    { aspect: 4/3, maxWidth: 820, isNew: true, tags:["civilization","city","empire","idle","strategy","tycoon"], controls: ["Mouse"], description: "Grow a tiny civilization from a single settlement into an empire." }),
  g("Guitar Bro", "Arcade", 350, "https://makaroni4.github.io/guitar_bro/", "makaroni4", "MIT",
    { aspect: 3/2, virtualWidth: 900, isNew: true, tags:["music","guitar","rhythm","notes","rock"], controls: ["Keyboard"], description: "Hit the notes in time and rock the browser stage." }),
  g("Beachy Ball", "Sports", 45, "https://beachybeachyball.michaelkolesidis.com/", "Michael Kolesidis", "AGPL-3.0",
    { tags:["beach","ball","bounce","summer","3d"], controls: ["Mouse", "Touch"], description: "Keep the beach ball bouncing in this sunny 3D mini game." }),
  g("Darkstone", "Adventure", 260, "https://game3dee.github.io/darkstone/", "Game3DEE", "MIT",
    { tags:["dungeon","3d","adventure","dark","explore"], controls: ["WASD", "Mouse"], description: "Explore a moody 3D dungeon crawler in your browser." }),
  g("Idle RPG", "Tycoon & Idle", 300, "https://miktaew.github.io/yet-another-idle-rpg/", "miktaew", "MIT",
    { aspect: 1.6, virtualWidth: 1280, tags:["rpg","idle","battle","loot","level up","fantasy"], isNew: true, controls: ["Mouse", "Touch"], description: "Battle, loot and level up automatically in this idle role-playing game." }),
];

/** Categories shown in menus/cards/pills: hide under-populated (<3 games). */
export const visibleCategories: Category[] = categories.filter(
  (c) => games.filter((g) => g.category === c).length >= MIN_CATEGORY_GAMES,
);
