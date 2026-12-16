/**
 * Generates CAGED shape data for major + minor keys C, A, G, E, D.
 * Chord tones + pentatonic overlays for each of the five shapes.
 */

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const SHARP_TO_FLAT = {
  "C#": "Db",
  "D#": "Eb",
  "F#": "Gb",
  "G#": "Ab",
  "A#": "Bb",
};

/** Open-string pitch-class indexes, low E → high E */
const OPEN_PC = [4, 9, 2, 7, 11, 4];

const KEYS = ["C", "A", "G", "E", "D"];

const DEGREE_LABELS = {
  0: "R",
  2: "2",
  3: "b3",
  4: "3",
  5: "4",
  7: "5",
  8: "b6",
  9: "6",
  10: "b7",
  11: "7",
};

const QUALITIES = {
  major: {
    id: "major",
    label: "major",
    scaleIntervals: [0, 2, 4, 5, 7, 9, 11],
    pentIntervals: [0, 2, 4, 7, 9],
    chordIntervals: [0, 4, 7],
    preferFlats: () => false,
    howToFollow: [
      "Memorize the five open major chord shapes: C, A, G, E, D.",
      "Find the root note of your key on the low E or A string (or D string for the D shape).",
      "Place the matching CAGED shape so its root lands on that note.",
      "Move up the neck in CAGED order: C → A → G → E → D → (C an octave higher).",
      "Connected shapes share a root: C connects to A (A-string root); G connects to E (low-E root).",
      "Use the chord tones alone to outline harmony; overlay the major pentatonic (1–2–3–5–6) to solo in position.",
    ],
    legend: {
      chord: "Chord tone (3 / 5)",
      pent: "Extra pentatonic (2 / 6)",
      pentFormula: "1–2–3–5–6",
    },
  },
  minor: {
    id: "minor",
    label: "minor",
    scaleIntervals: [0, 2, 3, 5, 7, 8, 10],
    pentIntervals: [0, 3, 5, 7, 10],
    chordIntervals: [0, 3, 7],
    // Flat-key minors among C/A/G/E/D
    preferFlats: (root) => ["C", "D", "G"].includes(root),
    howToFollow: [
      "Memorize the five minor CAGED shapes (Cm, Am, Gm, Em, Dm) — same letter order as major.",
      "Find the root note of your key on the low E or A string (or D string for the Dm shape).",
      "Place the matching minor shape so its root lands on that note.",
      "Move up the neck in CAGED order: C → A → G → E → D → (C an octave higher).",
      "Connected shapes share a root: C connects to A (A-string root); G connects to E (low-E root).",
      "Use the minor chord tones alone to outline harmony; overlay the minor pentatonic (1–b3–4–5–b7) to solo in position.",
    ],
    legend: {
      chord: "Chord tone (b3 / 5)",
      pent: "Extra pentatonic (4 / b7)",
      pentFormula: "1–b3–4–5–b7",
    },
  },
};

/**
 * Relative frets from the shape root.
 * string: 0 = low E … 5 = high E
 */
const MAJOR_SHAPES = {
  C: {
    id: "C",
    name: "C shape",
    rootString: 1,
    order: 1,
    description:
      "Root on the A string. Notes sit mostly toward the nut from the root (like open C).",
    chord: [
      { string: 0, fret: 0 },
      { string: 1, fret: 0 },
      { string: 2, fret: -1 },
      { string: 3, fret: -3 },
      { string: 4, fret: -2 },
      { string: 5, fret: -3 },
    ],
    pentatonic: [
      { string: 0, frets: [-3, 0] },
      { string: 1, frets: [-3, 0] },
      { string: 2, frets: [-3, -1] },
      { string: 3, frets: [-3, -1] },
      { string: 4, frets: [-2, 0] },
      { string: 5, frets: [-3, 0] },
    ],
  },
  A: {
    id: "A",
    name: "A shape",
    rootString: 1,
    order: 2,
    description:
      "Root on the A string. Notes sit mostly toward the bridge from the root (like open A / A-form barre).",
    chord: [
      { string: 1, fret: 0 },
      { string: 2, fret: 2 },
      { string: 3, fret: 2 },
      { string: 4, fret: 2 },
      { string: 5, fret: 0 },
    ],
    pentatonic: [
      { string: 0, frets: [0, 2] },
      { string: 1, frets: [0, 2] },
      { string: 2, frets: [-1, 2] },
      { string: 3, frets: [-1, 2] },
      { string: 4, frets: [0, 2] },
      { string: 5, frets: [0, 2] },
    ],
  },
  G: {
    id: "G",
    name: "G shape",
    rootString: 0,
    order: 3,
    description:
      "Root on the low E string. Wide shape spanning toward the nut from the root (like open G).",
    chord: [
      { string: 0, fret: 0 },
      { string: 1, fret: -1 },
      { string: 2, fret: -3 },
      { string: 3, fret: -3 },
      { string: 4, fret: -3 },
      { string: 5, fret: 0 },
    ],
    pentatonic: [
      { string: 0, frets: [-3, 0] },
      { string: 1, frets: [-3, -1] },
      { string: 2, frets: [-3, -1] },
      { string: 3, frets: [-3, -1] },
      { string: 4, frets: [-3, 0] },
      { string: 5, frets: [-3, 0] },
    ],
  },
  E: {
    id: "E",
    name: "E shape",
    rootString: 0,
    order: 4,
    description:
      "Root on the low E string. Compact barre form (like open E / E-form barre).",
    chord: [
      { string: 0, fret: 0 },
      { string: 1, fret: 2 },
      { string: 2, fret: 2 },
      { string: 3, fret: 1 },
      { string: 4, fret: 0 },
      { string: 5, fret: 0 },
    ],
    pentatonic: [
      { string: 0, frets: [0, 2] },
      { string: 1, frets: [-1, 2] },
      { string: 2, frets: [-1, 2] },
      { string: 3, frets: [-1, 1] },
      { string: 4, frets: [0, 2] },
      { string: 5, frets: [0, 2] },
    ],
  },
  D: {
    id: "D",
    name: "D shape",
    rootString: 2,
    order: 5,
    description:
      "Root on the D string. Compact triad shape on the top four strings (like open D).",
    chord: [
      { string: 2, fret: 0 },
      { string: 3, fret: 2 },
      { string: 4, fret: 3 },
      { string: 5, fret: 2 },
    ],
    pentatonic: [
      { string: 0, frets: [-2, 0, 2] },
      { string: 1, frets: [0, 2] },
      { string: 2, frets: [0, 2] },
      { string: 3, frets: [-1, 2] },
      { string: 4, frets: [0, 3] },
      { string: 5, frets: [0, 2] },
    ],
  },
};

/** Minor CAGED forms (Cm / Am / Gm / Em / Dm) + minor pentatonic boxes */
const MINOR_SHAPES = {
  C: {
    id: "C",
    name: "C shape",
    rootString: 1,
    order: 1,
    description:
      "Root on the A string. Minor form of the C shape (like movable Cm: x–R–b3–5–R–5).",
    chord: [
      { string: 0, fret: 0 },
      { string: 1, fret: 0 },
      { string: 2, fret: -2 },
      { string: 3, fret: -3 },
      { string: 4, fret: -2 },
      { string: 5, fret: 0 },
    ],
    // Cm at fret 3: x31013 area + minor pent box
    pentatonic: [
      { string: 0, frets: [0, 3] },
      { string: 1, frets: [0, 3] },
      { string: 2, frets: [-2, 0, 2] },
      { string: 3, frets: [-3, 0, 2] },
      { string: 4, frets: [-2, 1] },
      { string: 5, frets: [-2, 0, 3] },
    ],
  },
  A: {
    id: "A",
    name: "A shape",
    rootString: 1,
    order: 2,
    description:
      "Root on the A string. Like open Am / Am-form barre (x02210 pattern).",
    chord: [
      { string: 1, fret: 0 },
      { string: 2, fret: 2 },
      { string: 3, fret: 2 },
      { string: 4, fret: 1 },
      { string: 5, fret: 0 },
    ],
    pentatonic: [
      { string: 0, frets: [0, 3] },
      { string: 1, frets: [0, 3] },
      { string: 2, frets: [0, 2] },
      { string: 3, frets: [0, 2] },
      { string: 4, frets: [1, 3] },
      { string: 5, frets: [0, 3] },
    ],
  },
  G: {
    id: "G",
    name: "G shape",
    rootString: 0,
    order: 3,
    description:
      "Root on the low E string. Minor form of the G shape (like 3–1–0–0–3–3 for Gm).",
    chord: [
      { string: 0, fret: 0 },
      { string: 1, fret: -2 },
      { string: 2, fret: -3 },
      { string: 3, fret: -3 },
      { string: 4, fret: 0 },
      { string: 5, fret: 0 },
    ],
    pentatonic: [
      { string: 0, frets: [0, 3] },
      { string: 1, frets: [-2, 0, 2] },
      { string: 2, frets: [-3, 0] },
      { string: 3, frets: [-3, 0] },
      { string: 4, frets: [0, 3] },
      { string: 5, frets: [0, 3] },
    ],
  },
  E: {
    id: "E",
    name: "E shape",
    rootString: 0,
    order: 4,
    description:
      "Root on the low E string. Like open Em / Em-form barre (022000 pattern).",
    chord: [
      { string: 0, fret: 0 },
      { string: 1, fret: 2 },
      { string: 2, fret: 2 },
      { string: 3, fret: 0 },
      { string: 4, fret: 0 },
      { string: 5, fret: 0 },
    ],
    // Classic minor-pentatonic "box 1"
    pentatonic: [
      { string: 0, frets: [0, 3] },
      { string: 1, frets: [0, 2] },
      { string: 2, frets: [0, 2] },
      { string: 3, frets: [0, 2] },
      { string: 4, frets: [0, 3] },
      { string: 5, frets: [0, 3] },
    ],
  },
  D: {
    id: "D",
    name: "D shape",
    rootString: 2,
    order: 5,
    description:
      "Root on the D string. Like open Dm on the top four strings (xx0231 pattern).",
    chord: [
      { string: 2, fret: 0 },
      { string: 3, fret: 2 },
      { string: 4, fret: 3 },
      { string: 5, fret: 1 },
    ],
    pentatonic: [
      { string: 0, frets: [1, 3] },
      { string: 1, frets: [0, 3] },
      { string: 2, frets: [0, 3] },
      { string: 3, frets: [0, 2] },
      { string: 4, frets: [1, 3] },
      { string: 5, frets: [1, 3] },
    ],
  },
};

function pcOf(note) {
  const i = NOTES.indexOf(note);
  if (i < 0) throw new Error(`Unknown note: ${note}`);
  return i;
}

function noteName(pc, preferFlats = false) {
  const n = NOTES[((pc % 12) + 12) % 12];
  if (preferFlats && SHARP_TO_FLAT[n]) return SHARP_TO_FLAT[n];
  return n;
}

function noteAt(string, fret, preferFlats) {
  return noteName(OPEN_PC[string] + fret, preferFlats);
}

function intervalFromRoot(rootNote, note) {
  // Compare by pitch class; note may be flat-spelled
  const notePc = NOTES.indexOf(note) >= 0
    ? pcOf(note)
    : pcOf(
        Object.entries(SHARP_TO_FLAT).find(([, flat]) => flat === note)?.[0] ??
          note
      );
  return (notePc - pcOf(rootNote) + 12) % 12;
}

function rootFretOnString(string, rootNote, maxFret = 15) {
  const target = pcOf(rootNote);
  for (let f = 0; f <= maxFret; f++) {
    if ((OPEN_PC[string] + f) % 12 === target) return f;
  }
  throw new Error(`No root ${rootNote} on string ${string}`);
}

function ensurePlayable(rootString, rootNote, chordRelativeFrets) {
  let rootFret = rootFretOnString(rootString, rootNote);
  const minRel = Math.min(...chordRelativeFrets);
  if (rootFret + minRel < 0) rootFret += 12;
  return rootFret;
}

function buildNote(string, fret, rootNote, quality, inChordShape) {
  const preferFlats = quality.preferFlats(rootNote);
  const note = noteAt(string, fret, preferFlats);
  const interval = intervalFromRoot(rootNote, note);
  const chordSet = new Set(quality.chordIntervals);
  const pentSet = new Set(quality.pentIntervals);
  return {
    stringIndex: string,
    stringNumber: 6 - string,
    fret,
    note,
    interval,
    degree: DEGREE_LABELS[interval] ?? String(interval),
    isRoot: interval === 0,
    isChordTone: chordSet.has(interval),
    isPentatonic: pentSet.has(interval),
    inChordShape: Boolean(inChordShape),
  };
}

function buildShape(shapeDef, rootNote, quality) {
  const chordRel = shapeDef.chord.map((c) => c.fret);
  const rootFret = ensurePlayable(shapeDef.rootString, rootNote, chordRel);
  const pentSet = new Set(quality.pentIntervals);

  const chordNotes = shapeDef.chord.map((c) => {
    const fret = rootFret + c.fret;
    return buildNote(c.string, fret, rootNote, quality, true);
  });

  const chordKeys = new Set(chordNotes.map((n) => `${n.stringIndex}:${n.fret}`));

  const pentUnique = [];
  const seen = new Set();
  for (const row of shapeDef.pentatonic) {
    for (const rel of row.frets) {
      const fret = rootFret + rel;
      if (fret < 0) continue;
      const key = `${row.string}:${fret}`;
      if (seen.has(key)) continue;
      const note = buildNote(
        row.string,
        fret,
        rootNote,
        quality,
        chordKeys.has(key)
      );
      // Keep the box honest — only true pentatonic pitches
      if (!pentSet.has(note.interval)) continue;
      seen.add(key);
      note.inChordShape = chordKeys.has(key);
      pentUnique.push(note);
    }
  }

  const allFrets = [...chordNotes, ...pentUnique].map((n) => n.fret);
  const fretStart = Math.max(0, Math.min(...allFrets));
  const fretEnd = Math.max(...allFrets);

  return {
    id: shapeDef.id,
    name: shapeDef.name,
    order: shapeDef.order,
    description: shapeDef.description,
    rootStringNumber: 6 - shapeDef.rootString,
    rootFret,
    fretRange: [fretStart, fretEnd],
    chord: chordNotes.sort(
      (a, b) => a.stringIndex - b.stringIndex || a.fret - b.fret
    ),
    pentatonic: pentUnique.sort(
      (a, b) => a.stringIndex - b.stringIndex || a.fret - b.fret
    ),
  };
}

function buildKey(rootNote, quality, shapeDefs) {
  const preferFlats = quality.preferFlats(rootNote);
  const shapes = Object.values(shapeDefs).map((def) =>
    buildShape(def, rootNote, quality)
  );
  shapes.sort((a, b) => a.fretRange[0] - b.fretRange[0] || a.order - b.order);

  return {
    key: rootNote,
    quality: quality.id,
    label: `${rootNote} ${quality.label}`,
    scale: quality.scaleIntervals.map((i) =>
      noteName(pcOf(rootNote) + i, preferFlats)
    ),
    pentatonic: quality.pentIntervals.map((i) =>
      noteName(pcOf(rootNote) + i, preferFlats)
    ),
    cagedOrder: ["C", "A", "G", "E", "D"],
    neckOrder: shapes.map((s) => s.id),
    shapes: Object.fromEntries(shapes.map((s) => [s.id, s])),
    shapesInNeckOrder: shapes,
  };
}

const shapeSets = { major: MAJOR_SHAPES, minor: MINOR_SHAPES };

const course = {
  meta: {
    title: "CAGED Method — Major & Minor Reference",
    tuning: ["E", "A", "D", "G", "B", "E"],
    stringNumbers: {
      6: "low E",
      5: "A",
      4: "D",
      3: "G",
      2: "B",
      1: "high E",
    },
    keys: KEYS,
    qualities: ["major", "minor"],
    shapes: ["C", "A", "G", "E", "D"],
    howToFollow: {
      major: QUALITIES.major.howToFollow,
      minor: QUALITIES.minor.howToFollow,
    },
    legend: {
      major: QUALITIES.major.legend,
      minor: QUALITIES.minor.legend,
    },
    note: "String numbers use standard guitar convention: 6 = low E, 1 = high E.",
  },
  qualities: Object.fromEntries(
    Object.keys(QUALITIES).map((q) => [
      q,
      {
        id: q,
        label: QUALITIES[q].label,
        keys: Object.fromEntries(
          KEYS.map((k) => [k, buildKey(k, QUALITIES[q], shapeSets[q])])
        ),
      },
    ])
  ),
};

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "data");
mkdirSync(outDir, { recursive: true });
const json = JSON.stringify(course, null, 2);

writeFileSync(join(outDir, "caged.json"), json);
writeFileSync(join(outDir, "caged.js"), `window.CAGED_DATA = ${json};\n`);

// Keep prior major-only filenames updated for anything that still points at them
const majorOnly = {
  meta: {
    ...course.meta,
    title: "CAGED Method — Major Keys Reference",
    howToFollow: course.meta.howToFollow.major,
    legend: course.meta.legend.major,
  },
  keys: course.qualities.major.keys,
};
writeFileSync(join(outDir, "caged-major.json"), JSON.stringify(majorOnly, null, 2));
writeFileSync(
  join(outDir, "caged-major.js"),
  `window.CAGED_DATA = ${JSON.stringify(majorOnly, null, 2)};\n`
);

const minorOnly = {
  meta: {
    ...course.meta,
    title: "CAGED Method — Minor Keys Reference",
    howToFollow: course.meta.howToFollow.minor,
    legend: course.meta.legend.minor,
  },
  keys: course.qualities.minor.keys,
};
writeFileSync(join(outDir, "caged-minor.json"), JSON.stringify(minorOnly, null, 2));
writeFileSync(
  join(outDir, "caged-minor.js"),
  `window.CAGED_DATA = ${JSON.stringify(minorOnly, null, 2)};\n`
);

console.log("Wrote data/caged.json + caged.js (major & minor)");
for (const q of ["major", "minor"]) {
  console.log(`\n=== ${q} ===`);
  for (const k of KEYS) {
    const key = course.qualities[q].keys[k];
    console.log(
      `${k}: ${key.neckOrder.join("→")} | ${key.shapesInNeckOrder
        .map((s) => `${s.id}@s${s.rootStringNumber}f${s.rootFret}`)
        .join(", ")}`
    );
  }
}

// Spot-check open minor chords
console.log("\n=== minor chord spot-check ===");
for (const [keyName, shapeId] of [
  ["A", "A"],
  ["E", "E"],
  ["D", "D"],
  ["C", "C"],
  ["G", "G"],
]) {
  const s = course.qualities.minor.keys[keyName].shapes[shapeId];
  const chord = s.chord
    .map((n) => `s${n.stringNumber}@${n.fret}(${n.note}/${n.degree})`)
    .join(" ");
  console.log(`${keyName}m ${shapeId}-shape: ${chord}`);
}
