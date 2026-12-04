import type { Game } from "./types";

// "The Daily Set 🎯 Dec 4\n\n🟩7s 🟨18s ... → ⏱️ 4:33\n\nhttps://setpuzzle.com/share/2026-12-04/4-33/regular":
// el puntaje es el tiempo total; la fecha completa sale del link.
const RESULT = /The Daily Set[\s\S]*?\n([^\n]*?)→\s*⏱️?\s*((?:\d+:)?\d{1,2}:\d{2})[\s\S]*?setpuzzle\.com\/share\/(\d{4}-\d{2}-\d{2})/iu;
const COLORS = /\p{Extended_Pictographic}/gu;

export const dailySet: Game = {
  id: "daily-set",
  name: "The Daily Set",
  emoji: "🎯",
  url: "https://setpuzzle.com",
  direction: "lower",
  parse(text) {
    const match = text.match(RESULT);
    if (!match) return null;
    const [, sets, time, puzzle] = match;
    const seconds = time.split(":").reduce((total, part) => total * 60 + Number(part), 0);
    // El color de cada set (sin los segundos): el detalle del MEGA matchi matchi.
    const pattern = (sets.match(COLORS) ?? []).join("");
    return { puzzle, score: seconds, display: time, pattern };
  },
};
