import { commonByPattern, hasCommon, hasMega, inStreakPause, nextStreakDay, previousStreakDay } from "./games";
import type { Direction } from "./games/types";
import type { StoredResult } from "./store";

export interface Placement {
  score: number;
  tiebreak: number | null;
  names: string[];
  display: string;
}

export interface Streak {
  names: string[];
  days: number;
}

export interface RankingEntry {
  names: string[];
  games: number;
}

export function comparePuzzles(a: string, b: string): number {
  if (/^\d+$/.test(a) && /^\d+$/.test(b)) return Number(a) - Number(b);
  return a < b ? -1 : a > b ? 1 : 0;
}

export function validResults(rows: StoredResult[]): StoredResult[] {
  const counts = new Map<string, Map<string, number>>();
  for (const row of rows) {
    const key = `${row.game}|${row.day}`;
    const puzzles = counts.get(key) ?? new Map<string, number>();
    puzzles.set(row.puzzle, (puzzles.get(row.puzzle) ?? 0) + 1);
    counts.set(key, puzzles);
  }

  const mainPuzzle = new Map<string, string>();
  for (const [key, puzzles] of counts) {
    let best: [string, number] | undefined;
    for (const entry of puzzles) {
      if (!best || entry[1] > best[1] || (entry[1] === best[1] && comparePuzzles(entry[0], best[0]) > 0)) {
        best = entry;
      }
    }
    mainPuzzle.set(key, best![0]);
  }

  return rows.filter((row) => mainPuzzle.get(`${row.game}|${row.day}`) === row.puzzle);
}

// Menor tiebreak gana; sin tiebreak va después de los que lo tienen.
function compareTiebreaks(a: StoredResult, b: StoredResult): number {
  if (a.tiebreak === b.tiebreak) return 0;
  if (a.tiebreak === null) return 1;
  if (b.tiebreak === null) return -1;
  return a.tiebreak - b.tiebreak;
}

export function podium(rows: StoredResult[], direction: Direction, size: number): Placement[] {
  const solved = rows
    .filter((row): row is StoredResult & { score: number } => row.score !== null)
    .sort((a, b) => (direction === "higher" ? b.score - a.score : a.score - b.score) || compareTiebreaks(a, b));

  const placements: Placement[] = [];
  for (const row of solved) {
    const last = placements.at(-1);
    if (last && last.score === row.score && last.tiebreak === row.tiebreak) {
      last.names.push(row.userName);
      continue;
    }
    if (placements.length === size) break;
    placements.push({ score: row.score, tiebreak: row.tiebreak, names: [row.userName], display: row.display });
  }
  return placements;
}

export function average(rows: StoredResult[]): number | null {
  const scores = rows.flatMap((row) => (row.score === null ? [] : [row.score]));
  if (scores.length === 0) return null;
  const mean = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return Math.round(mean * 10) / 10;
}

export function longestCurrentStreak(valid: StoredResult[], game: string, day: string): Streak | null {
  let best: Streak | null = null;
  for (const player of playersOf(valid, game).values()) {
    if (!player.days.has(day)) continue;
    const days = streakState(player.days, game, day).current;
    if (!best || days > best.days) best = { names: [player.name], days };
    else if (days === best.days) best.names.push(player.name);
  }
  return best && best.days >= 2 ? best : null;
}

export function historicalRanking(valid: StoredResult[], upToDay: string, size = 3): RankingEntry[] {
  const totals = new Map<number, { name: string; latest: number; games: number }>();
  for (const row of valid) {
    if (row.day > upToDay) continue;
    const entry = totals.get(row.userId) ?? { name: row.userName, latest: row.createdAt, games: 0 };
    entry.games += 1;
    if (row.createdAt >= entry.latest) {
      entry.name = row.userName;
      entry.latest = row.createdAt;
    }
    totals.set(row.userId, entry);
  }

  const sorted = [...totals.values()].sort((a, b) => b.games - a.games);
  const ranking: RankingEntry[] = [];
  for (const entry of sorted) {
    const last = ranking.at(-1);
    if (last && last.games === entry.games) {
      last.names.push(entry.name);
      continue;
    }
    if (ranking.length === size) break;
    ranking.push({ names: [entry.name], games: entry.games });
  }
  return ranking;
}

export interface Best {
  names: string[];
  display: string;
  day: string | null; // solo si lo tiene una sola persona
}

export interface HistoricStreak {
  names: string[];
  days: number;
  from: string | null; // solo si la tiene una sola persona
  to: string | null;
}

export interface CurrentStreak {
  name: string;
  days: number;
  pendingToday: boolean; // jugó hasta ayer y todavía no hoy
  recovering?: Recovering;
}

// Racha recuperable: con MIN_STREAK_TO_RECOVER días reales seguidos, perderse un día y jugar los
// RECOVERY_DAYS siguientes retoma la racha (el día perdido no suma).
export const MIN_STREAK_TO_RECOVER = 30;
export const RECOVERY_DAYS = 7;

export interface Recovering {
  base: number; // la racha que se retoma
  remaining: number; // días que faltan jugar para retomarla
}

export interface StreakState {
  current: number; // la racha que vale en `day` (si todavía no jugó, la de ayer)
  playedToday: boolean;
  recovering: Recovering | null;
  longest: { days: number; from: string; to: string }; // la más larga hasta `day`, la primera si hay empate
}

// Nombre más reciente y días jugados de cada persona en un juego.
function playersOf(valid: StoredResult[], game: string) {
  const players = new Map<number, { name: string; latest: number; days: Set<string> }>();
  for (const row of valid) {
    if (row.game !== game) continue;
    const player = players.get(row.userId) ?? { name: row.userName, latest: row.createdAt, days: new Set<string>() };
    player.days.add(row.day);
    if (row.createdAt >= player.latest) {
      player.name = row.userName;
      player.latest = row.createdAt;
    }
    players.set(row.userId, player);
  }
  return players;
}

export function bestEver(valid: StoredResult[], game: string, direction: Direction): Best | null {
  const gameRows = valid.filter((row) => row.game === game);
  const [top] = podium(gameRows, direction, 1);
  if (!top) return null;

  const winners = gameRows
    .filter((row) => row.score === top.score && row.tiebreak === top.tiebreak)
    .sort((a, b) => (a.day < b.day ? -1 : a.day > b.day ? 1 : 0));
  const players = playersOf(valid, game);
  const userIds = [...new Set(winners.map((row) => row.userId))];
  return {
    names: userIds.map((id) => players.get(id)!.name),
    display: top.display,
    day: userIds.length === 1 ? winners[0].day : null,
  };
}

// Recorre los días de racha de una persona en un juego (salteando las pausas) hasta `day`. Si en `day`
// todavía no jugó, la racha de ayer sigue viva: el recorrido llega hasta ayer.
export function streakState(days: Iterable<string>, game: string, day: string): StreakState {
  const played = new Set([...days].filter((d) => d <= day && !inStreakPause(game, d)));
  const playedToday = played.has(day);
  const longest = { days: 0, from: "", to: "" };
  if (played.size === 0) return { current: 0, playedToday, recovering: null, longest };

  const end = playedToday ? day : previousStreakDay(game, day);
  let run = 0;
  let from = "";
  let real = 0; // días seguidos jugados desde el último día perdido
  let recovery: { base: number; baseFrom: string; done: number } | null = null;

  for (let current = [...played].sort()[0]; current <= end; current = nextStreakDay(game, current)) {
    if (!played.has(current)) {
      // Con `real` en 30 o más el día anterior se jugó y no hay otra recuperación en curso.
      recovery = real >= MIN_STREAK_TO_RECOVER ? { base: run, baseFrom: from, done: 0 } : null;
      run = 0;
      real = 0;
      continue;
    }

    real += 1;
    if (recovery) {
      recovery.done += 1;
      if (recovery.done === 1) from = current;
      if (recovery.done === RECOVERY_DAYS) {
        run = recovery.base + recovery.done;
        from = recovery.baseFrom;
        recovery = null;
      } else {
        run = recovery.done;
      }
    } else {
      if (run === 0) from = current;
      run += 1;
    }
    if (run > longest.days) Object.assign(longest, { days: run, from, to: current });
  }

  return {
    current: run,
    playedToday,
    recovering: recovery ? { base: recovery.base, remaining: RECOVERY_DAYS - recovery.done } : null,
    longest,
  };
}

export function longestStreakEver(valid: StoredResult[], game: string): HistoricStreak | null {
  let best: { names: string[]; days: number; from: string; to: string } | null = null;

  for (const player of playersOf(valid, game).values()) {
    const lastDay = [...player.days].sort().at(-1)!;
    const { longest } = streakState(player.days, game, lastDay);

    if (!best || longest.days > best.days) best = { names: [player.name], ...longest };
    else if (longest.days === best.days) best.names.push(player.name);
  }

  if (!best || best.days < 2) return null;
  const single = best.names.length === 1;
  return { names: best.names, days: best.days, from: single ? best.from : null, to: single ? best.to : null };
}

export function currentStreaks(valid: StoredResult[], game: string, day: string): CurrentStreak[] {
  const streaks: CurrentStreak[] = [];

  for (const player of playersOf(valid, game).values()) {
    const { current, playedToday, recovering } = streakState(player.days, game, day);
    if (current < 2 && !recovering) continue;
    const streak: CurrentStreak = { name: player.name, days: current, pendingToday: !playedToday };
    if (recovering) streak.recovering = recovering;
    streaks.push(streak);
  }

  return streaks.sort((a, b) => b.days - a.days || Number(a.pendingToday) - Number(b.pendingToday));
}

export interface MedalEntry {
  names: string[];
  golds: number;
}

// Oros por persona en un juego: primeros puestos de cada día, y un empate en el primero le da oro a todos.
export function goldCounts(valid: StoredResult[], game: string, direction: Direction): Map<number, number> {
  const gameRows = valid.filter((row) => row.game === game);
  const golds = new Map<number, number>();
  for (const player of playersOf(valid, game).keys()) golds.set(player, 0);

  for (const day of new Set(gameRows.map((row) => row.day))) {
    const dayRows = gameRows.filter((row) => row.day === day);
    const [top] = podium(dayRows, direction, 1);
    if (!top) continue;
    const winners = new Set(
      dayRows.filter((row) => row.score === top.score && row.tiebreak === top.tiebreak).map((row) => row.userId),
    );
    for (const userId of winners) golds.set(userId, golds.get(userId)! + 1);
  }
  return golds;
}

export function goldMedals(valid: StoredResult[], game: string, direction: Direction): MedalEntry[] {
  const golds = goldCounts(valid, game, direction);
  const players = playersOf(valid, game);
  const sorted = [...golds].filter(([, count]) => count > 0).sort((a, b) => b[1] - a[1]);
  const medals: MedalEntry[] = [];
  for (const [userId, count] of sorted) {
    const last = medals.at(-1);
    if (last && last.golds === count) last.names.push(players.get(userId)!.name);
    else medals.push({ names: [players.get(userId)!.name], golds: count });
  }
  return medals;
}

// Matchi matchi: el mismo resultado. null = guardado antes de que existiera la grilla: no se compara.
// En los juegos sin común (Boludle) el único matchi es el MEGA; en la Trivia y en Poople hace falta además la misma grilla.
function matchKey(row: StoredResult): string | null {
  if (!hasCommon(row.game)) return megaKey(row);
  if (commonByPattern(row.game)) return row.pattern === null || row.pattern === "" ? null : `${row.pattern}=${row.display}`;
  return row.pattern === null ? null : row.display;
}

// MEGA: además el mismo detalle (grilla o rondas), en los juegos que lo admiten.
function megaKey(row: StoredResult): string | null {
  if (row.pattern === null || row.pattern === "" || !hasMega(row.game)) return null;
  return `${row.pattern}=${row.display}`;
}

function latestNames(valid: StoredResult[]): Map<number, string> {
  const names = new Map<number, { name: string; at: number }>();
  for (const row of valid) {
    const current = names.get(row.userId);
    if (!current || row.createdAt >= current.at) names.set(row.userId, { name: row.userName, at: row.createdAt });
  }
  return new Map([...names].map(([userId, { name }]) => [userId, name]));
}

// Grupos con la misma clave. Un ft solo (todos del mismo mensaje) no cuenta: hace falta otro mensaje.
function groupsBy(rows: StoredResult[], key: (row: StoredResult) => string | null): StoredResult[][] {
  const groups = new Map<string, StoredResult[]>();
  for (const row of rows) {
    const value = key(row);
    if (value !== null) groups.set(value, [...(groups.get(value) ?? []), row]);
  }
  return [...groups.values()].filter((group) => new Set(group.map((row) => row.messageId)).size > 1);
}

// Quienes coincidieron en un juego un día. Un común que es exactamente un MEGA se muestra solo como MEGA.
export function twinGroups(valid: StoredResult[], game: string, day: string): { mega: string[][]; common: string[][] } {
  const names = latestNames(valid);
  const rows = valid.filter((row) => row.game === game && row.day === day);
  const toNames = (group: StoredResult[]) => group.map((row) => names.get(row.userId)!);
  const allMega = (group: StoredResult[]) => {
    const key = megaKey(group[0]);
    return key !== null && group.every((row) => megaKey(row) === key);
  };
  return {
    mega: groupsBy(rows, megaKey).map(toNames),
    common: groupsBy(rows, matchKey).filter((group) => !allMega(group)).map(toNames),
  };
}

// Con quién coincidió cada resultado de una persona, y si fue MEGA.
function coincidences(valid: StoredResult[], userId: number, day?: string): { userId: number; game: string; mega: boolean }[] {
  const found: { userId: number; game: string; mega: boolean }[] = [];
  for (const mine of valid) {
    if (mine.userId !== userId || (day !== undefined && mine.day !== day)) continue;
    const key = matchKey(mine);
    if (key === null) continue;
    const mega = megaKey(mine);
    for (const other of valid) {
      if (
        other.userId !== userId &&
        other.messageId !== mine.messageId &&
        other.game === mine.game &&
        other.day === mine.day &&
        matchKey(other) === key
      ) {
        found.push({ userId: other.userId, game: mine.game, mega: mega !== null && megaKey(other) === mega });
      }
    }
  }
  return found;
}

export function twinsToday(
  valid: StoredResult[],
  userId: number,
  day: string,
): { name: string; games: { game: string; mega: boolean }[] }[] {
  const names = latestNames(valid);
  const byUser = new Map<number, { game: string; mega: boolean }[]>();
  for (const { userId: other, game, mega } of coincidences(valid, userId, day)) {
    byUser.set(other, [...(byUser.get(other) ?? []), { game, mega }]);
  }
  return [...byUser]
    .map(([other, games]) => ({ name: names.get(other)!, games }))
    .sort((a, b) => b.games.length - a.games.length);
}

export function historicTwin(valid: StoredResult[], userId: number): { names: string[]; times: number } | null {
  const names = latestNames(valid);
  const counts = new Map<number, number>();
  for (const { userId: other } of coincidences(valid, userId)) counts.set(other, (counts.get(other) ?? 0) + 1);
  const most = Math.max(0, ...counts.values());
  if (most === 0) return null;
  return { names: [...counts].filter(([, times]) => times === most).map(([other]) => names.get(other)!), times: most };
}
