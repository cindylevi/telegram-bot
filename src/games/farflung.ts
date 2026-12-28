import type { Game } from "./types";

// "Farflung #85 · 473/500 km★★★\nElusive · Elusive · Uncommon · Rare · Uncommon": los km de los cinco pines. Las
// estrellas son por jugar en difícil (sin nombres, sin bordes o con reloj), que además suma km: puede pasar los 500.
// "Farflung · Learn Countries" es práctica, no trae número y no cuenta.
const RESULT = /Farflung\s*#(\d+)\s*[·.•]\s*(\d+)\s*\/\s*\d+\s*km[^\S\n]*((?:[★⭐]\uFE0F?[^\S\n]*)*)(?:\n([^\n]*))?/iu;
const ROUNDS = /^(?:Miss|Common|Uncommon|Rare|Elusive|Farflung)(?:\s*[·•]\s*(?:Miss|Common|Uncommon|Rare|Elusive|Farflung))+$/i;

export const farflung: Game = {
  id: "farflung",
  name: "Farflung",
  emoji: "📍",
  url: "https://farflung.game",
  direction: "higher",
  // Cambia a la medianoche local y deja jugar los de la última semana: con el número fijado, esos no cuentan para hoy.
  puzzleAnchor: { puzzle: 85, day: "2026-12-28" },
  parse(text) {
    const match = text.match(RESULT);
    if (!match) return null;
    const [, puzzle, km, stars, next] = match;
    // La rareza de cada pin: el detalle del MEGA matchi matchi.
    const rounds = next?.trim() ?? "";
    const earned = "★".repeat(stars.match(/[★⭐]/gu)?.length ?? 0);
    return {
      puzzle,
      score: Number(km),
      display: earned ? `${km} km ${earned}` : `${km} km`,
      pattern: ROUNDS.test(rounds) ? rounds : "",
    };
  },
};
