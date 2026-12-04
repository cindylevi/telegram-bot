import type { Game } from "./types";

// "🎨 Huedle #338\n📅 4 Dec 2026\n⭐ 894 / 1000\n⏱️ 0:24\n🔀 11 moves": puntaje sobre 1000; a igual puntaje
// gana el que tardó menos.
const RESULT = /Huedle\s*#(\d+)[\s\S]*?⭐\s*(\d+)\s*\/\s*(\d+)/iu;
const TIME = /⏱️?\s*((?:\d+:)?\d{1,2}:\d{2})/u;
const MOVES = /🔀\s*(\d+)\s*moves?/iu;

export const huedle: Game = {
  id: "huedle",
  name: "Huedle",
  emoji: "🎨",
  url: "https://www.huedle.uk",
  direction: "higher",
  grid: false,
  parse(text) {
    const match = text.match(RESULT);
    if (!match) return null;
    const [, puzzle, score] = match;
    const time = text.match(TIME)?.[1];
    const moves = text.match(MOVES)?.[1];
    const tiebreak = time ? time.split(":").reduce((total, part) => total * 60 + Number(part), 0) : null;
    const display = [score, time, moves && `${moves} mov.`].filter(Boolean).join(" · ");
    return { puzzle, score: Number(score), display, tiebreak };
  },
};
