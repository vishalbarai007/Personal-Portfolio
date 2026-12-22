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
 * 3. Local MP3 files live in `public/audio/` matching the paths
 *    in `music.tracks` (`Pani-da-Rang.mp3`, `Mann-mera.mp3`, `DKTPH.mp3`).
 * 4. Add approved portraits to `perspectivePeople[].portraitSrc` when ready.
 */

export const BEYOND_CODE_ASSETS = {
  coverMain: {
    id: "cover-main",
    src: "/images/beyond-code/cover.png",
    alt: "Editorial photograph overlooking misty twilight mountain ridges",
    caption: "FIG. 00 — HORIZON LINE",
    frameNumber: "00A",
    isPlaceholder: false,
  },
  outdoorsMountain: {
    id: "outdoors-mountain",
    src: "/images/beyond-code/Exploration1.png",
    alt: "Editorial photograph of dramatic misty alpine ridges and a winding mountain trail",
    caption: "FIG. 01 — HIGH ALTITUDE TRAIL",
    frameNumber: "01A",
    isPlaceholder: false,
  },
  outdoorsCamp: {
    id: "outdoors-camp",
    src: "/images/beyond-code/Exploration2.png",
    alt: "Editorial photograph of a minimalist alpine camp tent glowing subtly under night peaks",
    caption: "FIG. 02 — NIGHT CAMP",
    frameNumber: "01B",
    isPlaceholder: false,
  },
  disciplineBoxing: {
    id: "discipline-boxing",
    src: "/images/beyond-code/Jogging.png",
    alt: "Strava run log showing 13.17 km distance at 4:47/km pace over 1 hour 3 minutes",
    caption: "FIG. 03 — JOGGING & STAMINA",
    frameNumber: "02A",
    isPlaceholder: false,
  },
  disciplineBadminton: {
    id: "discipline-badminton",
    src: "/images/beyond-code/badminton.png",
    alt: "Editorial photograph of a feathered badminton shuttlecock and carbon racket on dark court lines",
    caption: "FIG. 04 — COURT PRECISION",
    frameNumber: "02B",
    isPlaceholder: false,
  },
  mindChessBooks: {
    id: "mind-chess-books",
    src: "/images/beyond-code/mind-chess-books.jpg",
    alt: "Editorial photograph of matte black chess pieces beside an open hardcover book and fountain pen",
    caption: "FIG. 05 — ENDGAME & MARGINALIA",
    frameNumber: "03A",
    isPlaceholder: false,
  },
  mindRubiksCube: {
    id: "mind-rubiks-cube",
    src: "/images/beyond-code/mind-rubiks-cube.jpg",
    alt: "Studio photograph of a matte black 3x3 Rubik's Cube with white and crimson accents",
    caption: "FIG. 06 — PERMUTATION STUDY",
    frameNumber: "03B",
    isPlaceholder: false,
  },
  makerWoodwork: {
    id: "maker-woodwork",
    src: "/images/beyond-code/woodwork.png",
    alt: "Editorial photograph of a carpenter hand plane, raw timber grain, and curled wood shavings",
    caption: "FIG. 07 — TIMBER & HAND PLANE",
    frameNumber: "04A",
    isPlaceholder: false,
  },
  makerSketch: {
    id: "maker-sketch",
    src: "/images/beyond-code/sketch.jpg",
    alt: "Editorial photograph of charcoal and ink sketchbook drawings beside a graphite pencil",
    caption: "FIG. 08 — SKETCHBOOK STUDIES",
    frameNumber: "04B",
    isPlaceholder: false,
  },
  cultureCinema: {
    id: "culture-cinema",
    src: "/images/beyond-code/culture-cinema-main.jpg",
    alt: "Editorial photograph of a warm tungsten-lit late-night cafe table with coffee cups and vintage film camera",
    caption: "FIG. 09 — LATE-NIGHT CONVERSATIONS",
    frameNumber: "05A",
    isPlaceholder: false,
  },
  cultureVinyl: {
    id: "culture-vinyl",
    src: "/images/beyond-code/culture-vinyl-music.svg",
    alt: "Editorial photograph of a matte black vinyl record spinning under moody warm lamp light",
    caption: "FIG. 10 — ANALOG ROTATION",
    frameNumber: "05B",
    isPlaceholder: false,
  },
} as const satisfies Record<string, EditorialPhotoAsset>;

export const BEYOND_CODE_DATA: BeyondCodeData = {
  cover: {
    sectionIndex: "06",
    sectionLabel: "BEYOND CODE",
    volumeLabel: "VOL. 01 — THE HUMAN EDITION",
    issueMeta: "PERSONAL MONOGRAPH",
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
          "Steep climbs, long ridge trails, and the quiet clarity found above the tree line.",
        isPlaceholder: false,
      },
      {
        id: "out-camping",
        label: "02",
        title: "CAMPING",
        description:
          "Pitching camp away from city lights and slowing down to the pace of dusk and dawn.",
        isPlaceholder: false,
      },
      {
        id: "out-exploring",
        label: "03",
        title: "UNFAMILIAR PLACES",
        description:
          "Exploring new landscapes, coastal roads, and quiet corners off the usual route.",
        isPlaceholder: false,
      },
      {
        id: "out-travel",
        label: "04",
        title: "OUTDOOR ADVENTURES",
        description:
          "Spontaneous travel journals and the perspective gained from being on the move.",
        isPlaceholder: false,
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
          "Fast footwork, split-second rallies, and sharp court instincts.",
        isPlaceholder: false,
      },
      {
        id: "disc-boxing",
        label: "02",
        title: "BOXING PRACTICE",
        description:
          "Bag work, cadence, breathing, and composure under fatigue.",
        isPlaceholder: false,
      },
      {
        id: "disc-strength",
        label: "03",
        title: "STRENGTH TRAINING",
        description:
          "Progressive discipline, structured conditioning, and daily consistency.",
        isPlaceholder: false,
      },
      {
        id: "disc-athletics",
        label: "04",
        title: "ATHLETICS",
        description:
          "Sprints, endurance runs, and testing personal limits outdoors.",
        isPlaceholder: false,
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
      metric: "",
      caption: "SPEED & PATTERN RECOGNITION",
      isPlaceholder: false,
    },
    entries: [
      {
        id: "mind-chess",
        label: "01",
        title: "CHESS",
        description:
          "Positional patience, calculating variations, and learning from every endgame.",
        isPlaceholder: false,
      },
      {
        id: "mind-reading",
        label: "02",
        title: "READING BOOKS",
        description:
          "Nonfiction, biographies, essays, and underlined passages worth revisiting.",
        isPlaceholder: false,
      },
      {
        id: "mind-philosophy",
        label: "03",
        title: "PHILOSOPHY & IDEAS",
        description:
          "Long conversations about decision-making, ethics, and human nature.",
        isPlaceholder: false,
      },
      {
        id: "mind-cube",
        label: "04",
        title: "RUBIK'S CUBE",
        description:
          "Tactile algorithms, spatial memory, and resetting focus between deep work sessions.",
        isPlaceholder: false,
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
          "Sketching proportions, forms, and raw visual concepts on textured paper.",
        isPlaceholder: false,
      },
      {
        id: "maker-carpentry",
        label: "02",
        title: "CARPENTRY & WOODWORKING",
        description:
          "Measuring twice, joinery, and shaping raw timber by hand.",
        isPlaceholder: false,
      },
      {
        id: "maker-building",
        label: "03",
        title: "BUILDING UNUSUAL THINGS",
        description:
          "Hands-on experiments, desk objects, and quirky mechanical prototypes.",
        isPlaceholder: false,
      },
      {
        id: "maker-experiments",
        label: "04",
        title: "IDEAS BEYOND SOFTWARE",
        description:
          "Crossing physical craftsmanship with digital curiosity.",
        isPlaceholder: false,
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
          "Genuine conversations, exchanging perspectives, and learning from different walks of life.",
        isPlaceholder: false,
      },
      {
        id: "cult-friends",
        label: "02",
        title: "TIME WITH FRIENDS",
        description:
          "Unhurried evenings, shared laughter, and grounding friendships.",
        isPlaceholder: false,
      },
      {
        id: "cult-anime",
        label: "03",
        title: "ANIME",
        description:
          "Visual storytelling, world-building, and character arcs that stay with you.",
        isPlaceholder: false,
      },
      {
        id: "cult-movies",
        label: "04",
        title: "CINEMA & FILMS",
        description:
          "Framing, sound design, and films that linger long after the credits.",
        isPlaceholder: false,
      },
      {
        id: "cult-music",
        label: "05",
        title: "OLD HINDI & HINDI POP",
        description:
          "Nostalgic classics, acoustic hooks, and everyday soundtracks.",
        isPlaceholder: false,
      },
    ],
  },

  perspectiveHeading: "PEOPLE WHO SHAPE MY PERSPECTIVE.",
  perspectiveSubcopy:
    "Thinkers, leaders, and voices whose public work informs how I reflect and decide.",
  perspectivePeople: [
    {
      id: "person-gangwar",
      index: "01",
      name: "SHWETABH GANGWAR",
      monogram: "SG",
      fieldLabel: "SELF-AWARENESS & THINKING",
      portraitSrc: "/images/beyond-code/Shwetabh.png",
      portraitAlt: "Studio portrait of Shwetabh Gangwar",
      description:
        "Candid thinking, practical self-awareness, and an uncompromising approach to personal accountability and problem-solving.",
      externalUrl: null,
      isPlaceholder: false,
    },
    {
      id: "person-dhoni",
      index: "02",
      name: "MS DHONI",
      monogram: "MD",
      fieldLabel: "COMPOSURE & LEADERSHIP",
      portraitSrc: "/images/beyond-code/ms-dhoni.png",
      portraitAlt: "Portrait of MS Dhoni in formal attire",
      description:
        "Calm decision-making under pressure, quiet conviction, and leading by example when the stakes are highest.",
      externalUrl: null,
      isPlaceholder: false,
    },
    {
      id: "person-divyakirti",
      index: "03",
      name: "VIKAS DIVYAKIRTI",
      monogram: "VD",
      fieldLabel: "CLARITY & PHILOSOPHY",
      portraitSrc: "/images/beyond-code/perspective-vikas-divyakirti.jpg",
      portraitAlt: "Portrait of Dr. Vikas Divyakirti speaking",
      description:
        "Clarity of thought, nuance in complex subjects, and the ability to articulate balanced perspectives effortlessly.",
      externalUrl: null,
      isPlaceholder: false,
    },
  ],

  music: {
    heading: "ON REPEAT.",
    supportingLine: "A LITTLE SOUNDTRACK TO THE EVERYDAY.",
    genreNote: "OLD HINDI CLASSICS & HINDI POP",
    playlistTitle: "LATE NIGHTS & TIMELESS MELODIES",
    defaultTrackId: "track-pani-da-rang",
    tracks: [
      {
        id: "track-pani-da-rang",
        index: "A1",
        title: "Pani Da Rang",
        mood: "EVENING // INDIE POP",
        audioSrc: "/audio/Pani-da-Rang.mp3",
      },
      {
        id: "track-mann-mera",
        index: "A2",
        title: "Mann Mera",
        mood: "LATE NIGHT // ACOUSTIC",
        audioSrc: "/audio/Mann-mera.mp3",
      },
      {
        id: "track-dilko-tumse-pyar-hua",
        index: "B1",
        title: "Dilko Tumse Pyar Hua",
        mood: "TIMELESS // NOSTALGIA",
        audioSrc: "/audio/DKTPH.mp3",
      },
    ],
    artwork: BEYOND_CODE_ASSETS.cultureVinyl,
  },

  closing: {
    kicker: "END OF VOL. 01 // THE HUMAN EDITION",
    headlineLine1: "CURIOSITY DOESN'T END",
    headlineLine2: "AT THE SCREEN.",
    colophon: "",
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
