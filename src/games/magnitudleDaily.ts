import type { Game } from "./types";

// "Magnitudle — Daily Question S20 · Q02\n\nScore: 70/100"; desde noviembre de 2026 la temporada y la
// pregunta vienen en su propio renglón, después de la fecha: "2026-11-03 · S24 · Q02". Desde el 15 de noviembre
// sin "Magnitudle" y con un número en lugar de temporada y pregunta: "Daily Question\n#265\n\nScore: 83/100".
// Desde fines de diciembre el número viene en el mismo renglón: "Daily Question #310".
// El 14 de diciembre el juego renumeró: el número pasó a ser el de la fecha local (#299 = 20/12) y el bot, que
// deducía el día del historial, rechazó los resultados del 15 al 20 (por eso la pausa de racha).
export const magnitudleDaily: Game = {
  id: "magnitudle",
  name: "Magnitudle Daily",
  emoji: "📏",
  url: "https://magnitudle.com/daily",
  direction: "higher",
  grid: false,
  puzzleAnchor: { puzzle: 299, day: "2026-12-20" },
  streakPauses: [
    { from: "2026-11-15", to: "2026-11-16" },
    { from: "2026-12-15", to: "2026-12-20" },
  ],
  parse(text) {
    const numbered = text.match(/^\s*Daily Question\s*#(\d+)\s*Score:\s*(\d+)\s*\/\s*100/im);
    if (numbered) return { puzzle: numbered[1], score: Number(numbered[2]), display: `${numbered[2]}/100` };
    const match = text.match(
      /Magnitudle\s*[—–-]\s*Daily Question\s+(?:\d{4}-\d{2}-\d{2}\s*[·.•]\s*)?(S\d+)\s*[·.•]\s*(Q\d+)\s*Score:\s*(\d+)\s*\/\s*100/i,
    );
    if (!match) return null;
    return {
      puzzle: `${match[1].toUpperCase()}-${match[2].toUpperCase()}`,
      score: Number(match[3]),
      display: `${match[3]}/100`,
    };
  },
};
