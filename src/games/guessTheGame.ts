import type { Game } from "./types";

// "#GuessTheGame #1574\n\n🎮 🟥 🟨 🟥 🟨 🟩 ⬜": un cuadrado por intento, hasta seis. El verde es el acierto y los
// blancos, los intentos que sobraron; sin verde, perdió.
const RESULT = /#GuessTheGame\s+#(\d+)\s*\n\s*🎮\s*((?:[🟥🟨🟩⬜⬛]\uFE0F?[^\S\n]*){6})/iu;
const MAX_ATTEMPTS = 6;

export const guessTheGame: Game = {
  id: "guess-the-game",
  name: "GuessTheGame",
  emoji: "🎮",
  url: "https://guessthe.game",
  direction: "lower",
  // Un solo renglón de seis cuadrados, como la Trivia: coincidir es fácil.
  mega: false,
  commonByPattern: true,
  parse(text) {
    const match = text.match(RESULT);
    if (!match) return null;
    const [, puzzle, squares] = match;
    const grid = [...squares.replace(/[\s\uFE0F]/gu, "")];
    const attempts = grid.indexOf("🟩") + 1;
    return {
      puzzle,
      score: attempts || null,
      display: `${attempts || "X"}/${MAX_ATTEMPTS}`,
      pattern: grid.join(""),
    };
  },
};
