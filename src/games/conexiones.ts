import type { Game } from "./types";

// "Boludle.com/conexiones\n\nDía #993\n🟪🟪🟪🟦\n🟪🟪🟪🟪\n...": cada renglón es un intento; si los cuatro
// son del mismo color acertó el grupo, si no es un error. Con cuatro errores pierde.
const RESULT = /boludle\.com\/conexiones\s*\n[\s\S]*?D[ií]a\s*#(\d+)((?:\s*\n\s*(?:\p{Extended_Pictographic}️?){4})+)/iu;
const MAX_MISTAKES = 4;

export const conexiones: Game = {
  id: "conexiones",
  name: "Conexiones Argentinas",
  emoji: "🟪",
  url: "https://boludle.com/conexiones",
  direction: "lower",
  // Sin errores es lo más común: coincidir el puntaje es trivial, el MEGA compara el orden de la grilla.
  common: false,
  parse(text) {
    const match = text.match(RESULT);
    if (!match) return null;
    const [, puzzle, grid] = match;
    const rows = grid.split("\n").map((row) => [...row.trim().replace(/️/g, "")]).filter((row) => row.length > 0);
    const mistakes = rows.filter((row) => new Set(row).size > 1).length;
    const solved = rows.length - mistakes === 4;
    if (!solved && mistakes < MAX_MISTAKES) return null;
    const display = !solved ? "X" : mistakes === 0 ? "sin errores" : mistakes === 1 ? "1 error" : `${mistakes} errores`;
    return { puzzle, score: solved ? mistakes : MAX_MISTAKES + 1, display };
  },
};
