import type { Game } from "./types";

// "🍬 Palitle 1/29\n⭐ 55/100\n🎯 2 intentos · 💡 3 pistas\n🟥💡💡🟩": 🟥 es un error, 💡 una pista pedida y 🟩 el
// acierto. No hay tope de intentos: con muchos errores el puntaje puede ser negativo.
const RESULT = /Palitle\s+\d+\/\d+\s*\n\s*⭐\uFE0F?\s*(-?\d+)\/100\s*\n[^\n]*intentos?[^\n]*\n\s*((?:🟥|💡|🟩)+)/iu;

export const palitle: Game = {
  id: "palitle",
  name: "Palitle",
  emoji: "🍬",
  url: "https://palitle.pages.dev",
  direction: "higher",
  // Un solo renglón corto, como GuessTheGame: coincidir es fácil.
  mega: false,
  commonByPattern: true,
  parse(text) {
    const match = text.match(RESULT);
    if (!match) return null;
    const [, score, pattern] = match;
    // El número vuelve a 1 en cada vuelta de animales, así que no identifica al puzzle: se usa el día de envío.
    return { puzzle: null, score: Number(score), display: `${score}/100`, pattern };
  },
};
