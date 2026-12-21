import { gameDay } from "./date";
import type { Game } from "./games/types";

// Los juegos numerados sacan un puzzle por día, pero no todos lo cambian a la medianoche argentina: Chainle
// cambia pasada la medianoche (el #108 mandado a las 00:38 es el de ayer) y Metazooa antes (desde las 21 ya está
// el de mañana). Cada juego tiene un desfasaje fijo entre número y día, y sale de lo que ya mandaron los demás.

export interface PuzzleOnDay {
  puzzle: string;
  day: string;
}

const NUMBERED = /^\d+$/;
const DAY_MS = 86_400_000;
// Margen alrededor del cambio de día: el de ayer vale hasta las 3 y el de mañana desde las 21.
const MARGIN_SECONDS = 3 * 3600;
// Más lejos que esto no es alguien atrasado: el juego renumeró y el historial todavía no se enteró.
const RENUMBERED_DAYS = 30;

function dayNumber(day: string): number {
  return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
}

function dayString(number: number): string {
  return new Date(number * DAY_MS).toISOString().slice(0, 10);
}

// El día que le toca al número según el desfasaje más repetido en los resultados recientes. null si no hay con
// qué saberlo (sin historial o puzzle que no es un número).
export function expectedDay(puzzle: string, recent: PuzzleOnDay[]): string | null {
  if (!NUMBERED.test(puzzle)) return null;
  const counts = new Map<number, number>();
  for (const row of recent) {
    if (!NUMBERED.test(row.puzzle)) continue;
    const offset = dayNumber(row.day) - Number(row.puzzle);
    counts.set(offset, (counts.get(offset) ?? 0) + 1);
  }
  if (counts.size === 0) return null;
  const [offset] = [...counts].reduce((best, entry) => (entry[1] > best[1] ? entry : best));
  return dayString(Number(puzzle) + offset);
}

// El día de un número a partir del número fijado del juego. null si el juego no tiene o el puzzle no es un número.
function anchoredDay(game: Pick<Game, "puzzleAnchor">, puzzle: string): string | null {
  if (!game.puzzleAnchor || !NUMBERED.test(puzzle)) return null;
  return dayString(dayNumber(game.puzzleAnchor.day) + Number(puzzle) - game.puzzleAnchor.puzzle);
}

export type PuzzleDay = { day: string } | { rejected: string };

// Día al que se anota el resultado, o rejected (con el día que le tocaba) si es de otro día y llegó fuera del margen.
export function puzzleDay(
  game: Pick<Game, "dayStartsAt" | "puzzleAnchor">,
  puzzle: string,
  sentAt: number,
  recent: PuzzleOnDay[],
): PuzzleDay {
  const sentDay = gameDay(game, sentAt);
  const expected = anchoredDay(game, puzzle) ?? expectedDay(puzzle, recent);
  if (!expected || expected === sentDay) return { day: sentDay };
  if (expected === gameDay(game, sentAt - MARGIN_SECONDS)) return { day: expected };
  if (expected === gameDay(game, sentAt + MARGIN_SECONDS)) return { day: expected };
  if (Math.abs(dayNumber(expected) - dayNumber(sentDay)) > RENUMBERED_DAYS) return { day: sentDay };
  return { rejected: expected };
}
