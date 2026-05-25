// Keyboard layout definitions for the typing practice app

export type LayoutId = "qwerty" | "dvorak" | "colemak" | "gallium-v2" | string;

export interface KeyboardLayout {
  id: LayoutId;
  name: string;
  subtitle: string;
  description: string;
  rows: string[][];
  isCustom?: boolean;
}

// Physical QWERTY key order for the visual keyboard diagram
// Each entry: [physicalKey, label] — the physicalKey is the QWERTY scancode position
export const PHYSICAL_ROWS: string[][] = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
];

export const PRESET_LAYOUTS: KeyboardLayout[] = [
  {
    id: "qwerty",
    name: "QWERTY",
    subtitle: "STANDARD BASELINE",
    description: "Standard staggered alignment. Sholes matrix footprint (1873).",
    rows: [
      ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
      ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
      ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
    ],
  },
  {
    id: "dvorak",
    name: "DVORAK",
    subtitle: "ALTERNATING RHYTHM",
    description: "Vowels positioned on Left Home row. Minimizes lateral hand paths.",
    rows: [
      ["'", ",", ".", "p", "y", "f", "g", "c", "r", "l"],
      ["a", "o", "e", "u", "i", "d", "h", "t", "n", "s"],
      [";", "q", "j", "k", "x", "b", "m", "w", "v", "z"],
    ],
  },
  {
    id: "colemak",
    name: "COLEMAK",
    subtitle: "ERGONOMIC STANDARD",
    description: "Modern QWERTY optimization. Retains keyboard shortcut boundaries.",
    rows: [
      ["q", "w", "f", "p", "g", "j", "l", "u", "y", ";"],
      ["a", "r", "s", "t", "d", "h", "n", "e", "i", "o"],
      ["z", "x", "c", "v", "b", "k", "m", ",", ".", "/"],
    ],
  },
  {
    id: "gallium-v2",
    name: "GALLIUM v2",
    subtitle: "GALILEO OPTIMIZED",
    description: "Experimental layout optimizing English trigram glide streams.",
    rows: [
      ["b", "l", "d", "c", "v", "j", "f", "o", "u", ","],
      ["n", "r", "t", "s", "g", "y", "h", "a", "e", "i"],
      ["x", "q", "m", "w", "z", "k", "p", "'", ";", "."],
    ],
  },
];

// Build a lookup map: physical key → logical key for a given layout
export function buildKeyMap(layout: KeyboardLayout): Map<string, string> {
  const map = new Map<string, string>();
  for (let r = 0; r < PHYSICAL_ROWS.length; r++) {
    for (let c = 0; c < PHYSICAL_ROWS[r].length; c++) {
      const physical = PHYSICAL_ROWS[r][c];
      const logical = layout.rows[r]?.[c] ?? physical;
      map.set(physical, logical);
    }
  }
  
  // Add common symbol mappings for Dvorak
  if (layout.id === "dvorak") {
    map.set("-", "[");  // QWERTY - key → Dvorak [
    map.set("=", "]");  // QWERTY = key → Dvorak ]
    map.set("[", "-");  // QWERTY [ key → Dvorak -
    map.set("]", "=");  // QWERTY ] key → Dvorak =
  }
  
  return map;
}

// Map KeyboardEvent.code to QWERTY physical key
const CODE_TO_QWERTY: Record<string, string> = {
  // Letter rows
  KeyQ: "q", KeyW: "w", KeyE: "e", KeyR: "r", KeyT: "t",
  KeyY: "y", KeyU: "u", KeyI: "i", KeyO: "o", KeyP: "p",
  KeyA: "a", KeyS: "s", KeyD: "d", KeyF: "f", KeyG: "g",
  KeyH: "h", KeyJ: "j", KeyK: "k", KeyL: "l", Semicolon: ";",
  KeyZ: "z", KeyX: "x", KeyC: "c", KeyV: "v", KeyB: "b",
  KeyN: "n", KeyM: "m", Comma: ",", Period: ".", Slash: "/",
  Quote: "'",
  // Number row symbols (important for layouts that remap them)
  Minus: "-", Equal: "=",
  BracketLeft: "[", BracketRight: "]",
  Backslash: "\\",
  Backquote: "`",
};

// Translate a KeyboardEvent using the active layout
export function translateKey(
  event: { key: string; code: string; shiftKey: boolean },
  keyMap: Map<string, string>
): string {
  // Use code (physical position) to look up the QWERTY key, then map to layout
  const qwertyKey = CODE_TO_QWERTY[event.code];
  if (!qwertyKey) return event.key; // fallback to reported key for unmapped codes
  
  const mapped = keyMap.get(qwertyKey);
  if (!mapped) return event.key;
  
  return event.shiftKey && mapped.length === 1
    ? mapped.toUpperCase()
    : mapped;
}
