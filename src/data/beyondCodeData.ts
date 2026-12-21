import type { BeyondCodeData, EditorialPhotoAsset } from "@/types";

/**
 * ============================================================================
 * MODULE 09 — BEYOND CODE ("VOL. 01 — THE HUMAN EDITION")
 * Centralized Magazine Content & Replaceable Asset Manifest
 * ============================================================================
 *
 * HOW TO REPLACE PLACEHOLDER ASSETS LATER:
 * 1. Swap any image file in `public/images/beyond-code/` keeping the same
 *    filename, OR update the `src` path in `BEYOND_CODE_ASSETS` below.
 * 2. Replace any text marked `[PLACEHOLDER]` with your authentic copy.
 * 3. Paste your real Spotify playlist URL into `music.spotifyPlaylistUrl`
 *    (e.g., "https://open.spotify.com/playlist/<ID>") to switch automatically
 *    from the editorial placeholder state to the official Spotify embed.
 * 4. Add approved portraits to `perspectivePeople[].portraitSrc` when ready.
 */

export const BEYOND_CODE_ASSETS = {
  coverMain: {
    id: "cover-main",
    src: "/images/beyond-code/cover-editorial.jpg",
    alt: "Editorial placeholder photograph of an anonymous traveler overlooking misty twilight mountain ridges",
    caption: "FIG. 00 — HORIZON LINE [PLACEHOLDER PHOTO]",
    frameNumber: "00A",
    isPlaceholder: true,
  },
  outdoorsMountain: {
    id: "outdoors-mountain",
    src: "/images/beyond-code/outdoors-mountain-wide.jpg",
    alt: "Editorial placeholder photograph of dramatic misty alpine ridges and a winding mountain trail",
    caption: "FIG. 01 — HIGH ALTITUDE TRAIL [PLACEHOLDER PHOTO]",
    frameNumber: "01A",
    isPlaceholder: true,
  },
  outdoorsCamp: {
    id: "outdoors-camp",
    src: "/images/beyond-code/outdoors-camp-inset.jpg",
    alt: "Editorial placeholder photograph of a minimalist alpine camp tent glowing subtly under night peaks",
    caption: "FIG. 02 — NIGHT CAMP [PLACEHOLDER PHOTO]",
    frameNumber: "01B",
    isPlaceholder: true,
  },
  disciplineBoxing: {
    id: "discipline-boxing",
    src: "/images/beyond-code/discipline-boxing-main.jpg",
    alt: "Editorial placeholder photograph of wrapped hands against a heavy leather boxing bag in monochrome light",
    caption: "FIG. 03 — HEAVY BAG ROUNDS [PLACEHOLDER PHOTO]",
    frameNumber: "02A",
    isPlaceholder: true,
  },
  disciplineBadminton: {
    id: "discipline-badminton",
    src: "/images/beyond-code/discipline-badminton-inset.jpg",
    alt: "Editorial placeholder photograph of a feathered badminton shuttlecock and carbon racket on dark court lines",
    caption: "FIG. 04 — COURT PRECISION [PLACEHOLDER PHOTO]",
    frameNumber: "02B",
    isPlaceholder: true,
  },
  mindChessBooks: {
    id: "mind-chess-books",
    src: "/images/beyond-code/mind-chess-books.jpg",
    alt: "Editorial placeholder photograph of matte black chess pieces beside an open hardcover book and fountain pen",
    caption: "FIG. 05 — ENDGAME & MARGINALIA [PLACEHOLDER PHOTO]",
    frameNumber: "03A",
    isPlaceholder: true,
  },
  mindRubiksCube: {
    id: "mind-rubiks-cube",
    src: "/images/beyond-code/mind-rubiks-cube.jpg",
    alt: "Editorial placeholder studio photograph of a matte black 3x3 Rubik's Cube with white and crimson accents",
    caption: "FIG. 06 — PERMUTATION STUDY [PLACEHOLDER PHOTO]",
    frameNumber: "03B",
    isPlaceholder: true,
  },
  makerWoodwork: {
    id: "maker-woodwork",
    src: "/images/beyond-code/maker-woodwork-main.jpg",
    alt: "Editorial placeholder photograph of a carpenter hand plane, raw timber grain, and curled wood shavings",
    caption: "FIG. 07 — TIMBER & HAND PLANE [PLACEHOLDER PHOTO]",
    frameNumber: "04A",
    isPlaceholder: true,
  },
  makerSketch: {
    id: "maker-sketch",
    src: "/images/beyond-code/sketch.jpg",
    alt: "Editorial placeholder photograph of charcoal and ink sketchbook drawings beside a graphite pencil",
    caption: "FIG. 08 — SKETCHBOOK STUDIES",
    frameNumber: "04B",
    isPlaceholder: true,
  },
  cultureCinema: {
    id: "culture-cinema",
    src: "/images/beyond-code/culture-cinema-main.jpg",
    alt: "Editorial placeholder photograph of a warm tungsten-lit late-night cafe table with coffee cups and vintage film camera",
    caption: "FIG. 09 — LATE-NIGHT CONVERSATIONS [PLACEHOLDER PHOTO]",
    frameNumber: "05A",
    isPlaceholder: true,
  },
  cultureVinyl: {
    id: "culture-vinyl",
    src: "/images/beyond-code/culture-vinyl-music.svg",
    alt: "Editorial placeholder photograph of a matte black vinyl record spinning under moody warm lamp light",
    caption: "FIG. 10 — ANALOG ROTATION [PLACEHOLDER PHOTO]",
    frameNumber: "05B",
    isPlaceholder: true,
  },
} as const satisfies Record<string, EditorialPhotoAsset>;

export const BEYOND_CODE_DATA: BeyondCodeData = {
  cover: {
    sectionIndex: "06",
    sectionLabel: "BEYOND CODE",
    volumeLabel: "VOL. 01 — THE HUMAN EDITION",
    issueMeta: "PERSONAL MONOGRAPH // PLACEHOLDER EDITION",
    headlineLine1: "BEYOND THE SCREEN.",
    headlineLine2: "BEYOND THE CODE.",
    supportingCopy:
      "A developer by profession. An explorer, thinker and maker by curiosity.",
    coverPhoto: BEYOND_CODE_ASSETS.coverMain,
    insetPhoto: BEYOND_CODE_ASSETS.makerSketch,
  },

  outdoors: {
    id: "spread-outdoors",
    spreadNumber: "SPREAD 01",
    folioLabel: "THE OUTDOORS // EXPLORATION",
    headline: "FIND ME WHERE THE MAP ENDS.",
    subtitle:
      "Stepping away from screens toward thin mountain air, unfamiliar trails, and open horizons.",
    primaryPhoto: BEYOND_CODE_ASSETS.outdoorsMountain,
    secondaryPhoto: BEYOND_CODE_ASSETS.outdoorsCamp,
    entries: [
      {
        id: "out-trekking",
        label: "01",
        title: "MOUNTAIN TREKKING",
        description:
          "[PLACEHOLDER] Editable note on steep climbs, long ridge trails, and the quiet clarity found above the tree line.",
        isPlaceholder: true,
      },
      {
        id: "out-camping",
        label: "02",
        title: "CAMPING",
        description:
          "[PLACEHOLDER] Editable note on pitching camp away from city lights and slowing down to the pace of dusk and dawn.",
        isPlaceholder: true,
      },
      {
        id: "out-exploring",
        label: "03",
        title: "UNFAMILIAR PLACES",
        description:
          "[PLACEHOLDER] Editable note on exploring new landscapes, coastal roads, and quiet corners off the usual route.",
        isPlaceholder: true,
      },
      {
        id: "out-travel",
        label: "04",
        title: "OUTDOOR ADVENTURES",
        description:
          "[PLACEHOLDER] Editable note on spontaneous travel journals and the perspective gained from being on the move.",
        isPlaceholder: true,
      },
    ],
  },

  discipline: {
    id: "spread-discipline",
    spreadNumber: "SPREAD 02",
    folioLabel: "THE DISCIPLINE // MOVEMENT",
    headline: "TRAIN. PLAY. REPEAT.",
    subtitle:
      "Physical rhythm sharpens mental stamina—showing up consistently when nobody is keeping score.",
    primaryPhoto: BEYOND_CODE_ASSETS.disciplineBoxing,
    secondaryPhoto: BEYOND_CODE_ASSETS.disciplineBadminton,
    entries: [
      {
        id: "disc-badminton",
        label: "01",
        title: "BADMINTON",
        description:
          "[PLACEHOLDER] Editable note on fast footwork, split-second rallies, and court instincts.",
        isPlaceholder: true,
      },
      {
        id: "disc-boxing",
        label: "02",
        title: "BOXING PRACTICE",
        description:
          "[PLACEHOLDER] Editable note on bag work, cadence, breathing, and composure under fatigue.",
        isPlaceholder: true,
      },
      {
        id: "disc-strength",
        label: "03",
        title: "STRENGTH TRAINING",
        description:
          "[PLACEHOLDER] Editable note on progressive discipline, structured conditioning, and daily consistency.",
        isPlaceholder: true,
      },
      {
        id: "disc-athletics",
        label: "04",
        title: "ATHLETICS",
        description:
          "[PLACEHOLDER] Editable note on sprints, endurance runs, and testing personal limits outdoors.",
        isPlaceholder: true,
      },
    ],
  },

  thinkingMind: {
    id: "spread-thinking-mind",
    spreadNumber: "SPREAD 03",
    folioLabel: "THE THINKING MIND // STRATEGY",
    headline: "A CURIOUS MIND NEVER STAYS STILL.",
    subtitle:
      "Pattern recognition, quiet contemplation, and questions worth sitting with long after the terminal closes.",
    primaryPhoto: BEYOND_CODE_ASSETS.mindChessBooks,
    cubePhoto: BEYOND_CODE_ASSETS.mindRubiksCube,
    rubiksFeature: {
      dimensions: "3 × 3 × 3",
      metric: "SOLVED IN ~60 SECONDS",
      caption: "[PLACEHOLDER] EDITABLE PERSONAL BENCHMARK",
      isPlaceholder: true,
    },
    entries: [
      {
        id: "mind-chess",
        label: "01",
        title: "CHESS",
        description:
          "[PLACEHOLDER] Editable note on positional patience, calculating variations, and learning from every endgame.",
        isPlaceholder: true,
      },
      {
        id: "mind-reading",
        label: "02",
        title: "READING BOOKS",
        description:
          "[PLACEHOLDER] Editable note on nonfiction, biographies, essays, and underlined passages worth revisiting.",
        isPlaceholder: true,
      },
      {
        id: "mind-philosophy",
        label: "03",
        title: "PHILOSOPHY & IDEAS",
        description:
          "[PLACEHOLDER] Editable note on long conversations about decision-making, ethics, and human nature.",
        isPlaceholder: true,
      },
      {
        id: "mind-cube",
        label: "04",
        title: "RUBIK'S CUBE",
        description:
          "[PLACEHOLDER] Editable note on tactile algorithms, spatial memory, and resetting focus between deep work sessions.",
        isPlaceholder: true,
      },
    ],
  },

  maker: {
    id: "spread-maker",
    spreadNumber: "SPREAD 04",
    folioLabel: "THE MAKER // CRAFTSMANSHIP",
    headline: "SOME IDEAS NEED MORE THAN A KEYBOARD.",
    subtitle:
      "Working with grain, graphite, and physical materials keeps engineering grounded in the real world.",
    primaryPhoto: BEYOND_CODE_ASSETS.makerWoodwork,
    secondaryPhoto: BEYOND_CODE_ASSETS.makerSketch,
    entries: [
      {
        id: "maker-drawing",
        label: "01",
        title: "DRAWING & SKETCHING",
        description:
          "[PLACEHOLDER] Editable note on sketching proportions, forms, and raw visual concepts on textured paper.",
        isPlaceholder: true,
      },
      {
        id: "maker-carpentry",
        label: "02",
        title: "CARPENTRY & WOODWORKING",
        description:
          "[PLACEHOLDER] Editable note on measuring twice, joinery, and shaping raw timber by hand.",
        isPlaceholder: true,
      },
      {
        id: "maker-building",
        label: "03",
        title: "BUILDING UNUSUAL THINGS",
        description:
          "[PLACEHOLDER] Editable note on hands-on experiments, desk objects, and quirky mechanical prototypes.",
        isPlaceholder: true,
      },
      {
        id: "maker-experiments",
        label: "04",
        title: "IDEAS BEYOND SOFTWARE",
        description:
          "[PLACEHOLDER] Editable note on crossing physical craftsmanship with digital curiosity.",
        isPlaceholder: true,
      },
    ],
  },

  culture: {
    id: "spread-culture",
    spreadNumber: "SPREAD 05",
    folioLabel: "THE CULTURE // STORIES & SOUND",
    headline: "GOOD PEOPLE. GOOD STORIES. GOOD MUSIC.",
    subtitle:
      "Late evenings with friends, worlds told through cinema and animation, and timeless melodies playing in the background.",
    primaryPhoto: BEYOND_CODE_ASSETS.cultureCinema,
    entries: [
      {
        id: "cult-networking",
        label: "01",
        title: "MEETING PEOPLE",
        description:
          "[PLACEHOLDER] Editable note on genuine conversations, exchanging perspectives, and learning from different walks of life.",
        isPlaceholder: true,
      },
      {
        id: "cult-friends",
        label: "02",
        title: "TIME WITH FRIENDS",
        description:
          "[PLACEHOLDER] Editable note on unhurried evenings, shared laughter, and grounding friendships.",
        isPlaceholder: true,
      },
      {
        id: "cult-anime",
        label: "03",
        title: "ANIME",
        description:
          "[PLACEHOLDER] Editable note on visual storytelling, world-building, and character arcs that stay with you.",
        isPlaceholder: true,
      },
      {
        id: "cult-movies",
        label: "04",
        title: "CINEMA & FILMS",
        description:
          "[PLACEHOLDER] Editable note on framing, sound design, and films that linger long after the credits.",
        isPlaceholder: true,
      },
      {
        id: "cult-music",
        label: "05",
        title: "OLD HINDI & HINDI POP",
        description:
          "[PLACEHOLDER] Editable note on nostalgic classics, acoustic hooks, and everyday soundtracks.",
        isPlaceholder: true,
      },
    ],
  },

  perspectiveHeading: "PEOPLE WHO SHAPE MY PERSPECTIVE.",
  perspectiveSubcopy:
    "Editorial insert — replaceable notes on thinkers, leaders, and voices whose public work informs how I reflect and decide.",
  perspectivePeople: [
    {
      id: "person-dhoni",
      index: "01",
      name: "MS DHONI",
      monogram: "MD",
      fieldLabel: "COMPOSURE & LEADERSHIP",
      portraitSrc: "/images/beyond-code/perspective-ms-dhoni.jpg",
      portraitAlt: "Portrait of MS Dhoni in formal attire",
      description:
        "[PLACEHOLDER] Replace with your own concise reflection on what you appreciate about his calm decision-making and leadership style.",
      externalUrl: null,
      isPlaceholder: false,
    },
    {
      id: "person-divyakirti",
      index: "02",
      name: "VIKAS DIVYAKIRTI",
      monogram: "VD",
      fieldLabel: "CLARITY & PHILOSOPHY",
      portraitSrc: "/images/beyond-code/perspective-vikas-divyakirti.jpg",
      portraitAlt: "Portrait of Dr. Vikas Divyakirti speaking",
      description:
        "[PLACEHOLDER] Replace with your own concise reflection on what you value in his teaching clarity, nuance, and balanced perspective.",
      externalUrl: null,
      isPlaceholder: false,
    },
    {
      id: "person-gangwar",
      index: "03",
      name: "SHWETABH GANGWAR",
      monogram: "SG",
      fieldLabel: "SELF-AWARENESS & THINKING",
      portraitSrc: "/images/beyond-code/perspective-shwetabh-gangwar.jpg",
      portraitAlt: "Studio portrait of Shwetabh Gangwar",
      description:
        "[PLACEHOLDER] Replace with your own concise reflection on what resonates with you in his candid approach to problem-solving and mindset.",
      externalUrl: null,
      isPlaceholder: false,
    },
  ],

  music: {
    heading: "ON REPEAT.",
    supportingLine: "A LITTLE SOUNDTRACK TO THE EVERYDAY.",
    genreNote: "OLD HINDI CLASSICS & HINDI POP // CONFIGURABLE SPOTIFY EMBED",
    // Paste your Spotify playlist URL here (e.g. "https://open.spotify.com/playlist/...")
    spotifyPlaylistUrl: null,
    placeholderPlaylistTitle: "LATE NIGHTS & TIMELESS MELODIES [PLACEHOLDER]",
    placeholderTracks: [
      {
        index: "A1",
        title: "[OLD HINDI CLASSIC — PLACEHOLDER TRACK]",
        mood: "GOLDEN ERA // ACOUSTIC",
      },
      {
        index: "A2",
        title: "[HINDI POP FAVORITE — PLACEHOLDER TRACK]",
        mood: "EVENING DRIVE // INDIE POP",
      },
      {
        index: "B1",
        title: "[EVERGREEN MELODY — PLACEHOLDER TRACK]",
        mood: "DEEP WORK // NOSTALGIA",
      },
    ],
    artwork: BEYOND_CODE_ASSETS.cultureVinyl,
  },

  closing: {
    kicker: "END OF VOL. 01 // THE HUMAN EDITION",
    headlineLine1: "CURIOSITY DOESN'T END",
    headlineLine2: "AT THE SCREEN.",
    colophon:
      "ALL PHOTOGRAPHS & COPY IN THIS EDITION ARE MARKED PLACEHOLDERS — READY FOR PERSONAL ARCHIVE REPLACEMENT.",
    collagePhotos: [
      BEYOND_CODE_ASSETS.outdoorsMountain,
      BEYOND_CODE_ASSETS.disciplineBoxing,
      BEYOND_CODE_ASSETS.mindChessBooks,
      BEYOND_CODE_ASSETS.makerWoodwork,
      BEYOND_CODE_ASSETS.cultureCinema,
      BEYOND_CODE_ASSETS.mindRubiksCube,
    ],
  },
};
