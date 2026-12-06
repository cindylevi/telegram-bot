// Los juegos numerados sacan un puzzle por día, pero no todos lo cambian a la medianoche argentina: Chainle
// cambia pasada la medianoche (el #108 mandado a las 00:38 es el de ayer) y Metazooa antes (a la noche ya está
// el de mañana). Cada juego tiene un desfasaje fijo entre número y día, y sale de lo que ya mandaron los demás.

export interface PuzzleOnDay {
  puzzle: string;
  day: string;
}

const NUMBERED = /^\d+$/;
const DAY_MS = 86_400_000;

function dayNumber(day: string): number {
  return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
}

function dayString(number: number): string {
  return new Date(number * DAY_MS).toISOString().slice(0, 10);
}

// El día del puzzle según el desfasaje más repetido en los resultados recientes del juego. Solo corre el
// resultado a ayer o a mañana: si da más lejos (alguien manda uno viejo, el juego renumeró), vale el día de envío.
export function puzzleDay(puzzle: string, sentDay: string, recent: PuzzleOnDay[]): string {
  if (!NUMBERED.test(puzzle)) return sentDay;
  const counts = new Map<number, number>();
  for (const row of recent) {
    if (!NUMBERED.test(row.puzzle)) continue;
    const offset = dayNumber(row.day) - Number(row.puzzle);
    counts.set(offset, (counts.get(offset) ?? 0) + 1);
  }
  if (counts.size === 0) return sentDay;
  const [offset] = [...counts].reduce((best, entry) => (entry[1] > best[1] ? entry : best));
  const expected = Number(puzzle) + offset;
  return Math.abs(expected - dayNumber(sentDay)) <= 1 ? dayString(expected) : sentDay;
}
