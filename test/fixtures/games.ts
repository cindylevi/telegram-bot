import type { ParsedResult } from "../../src/games/types";

export interface Fixture {
  id: string;
  text: string;
  expected: ParsedResult;
}

export const FIXTURES: Fixture[] = [
  {
    id: "4x3",
    text: `September 24, 2026
161 points • No mistakes
🌟🟦🟦
🌟🟪🟪
🌟🟨🟨
🌟🟩🟩
https://4x3.fun`,
    expected: { puzzle: "2026-09-24", score: 161, display: "161" },
  },
  {
    id: "4x3",
    text: `24 de septiembre de 2026
171 points • No mistakes
🌟🟪🟪
🌟🟦🟦
🌟🟨🟨
🌟🟩🟩
https://4x3.fun221:33`,
    expected: { puzzle: "2026-09-24", score: 171, display: "171" },
  },
  {
    id: "4x3",
    text: `September 24, 2026
Out of guesses • 3 mistakes
🟨🌟🟨
🟦🌟🟩
🟦🌟🟪
🟦🌟🟩
https://4x3.fun`,
    expected: { puzzle: "2026-09-24", score: null, display: "X" },
  },
  {
    id: "magnitudle",
    text: `Magnitudle — Daily Question S20 · Q02

Score: 70/100
🟥🟥🟥🟥🟥🟥🟥◻️◻️◻️ https://magnitudle.com/daily`,
    expected: { puzzle: "S20-Q02", score: 70, display: "70/100" },
  },
  {
    id: "magnitudle",
    text: `Magnitudle — Daily Question
2026-11-03 · S24 · Q02

Score: 86/100

🟥🟥🟥🟥⬜ 86 https://magnitudle.com/daily`,
    expected: { puzzle: "S24-Q02", score: 86, display: "86/100" },
  },
  {
    id: "magnitudle",
    text: `Daily Question
#265

Score: 83/100

🟥🟥🟥🟥⬜ 83

https://magnitudle.com/daily`,
    expected: { puzzle: "265", score: 83, display: "83/100" },
  },
  {
    id: "size-it-up",
    text: `Magnitudle — Size It Up
2026-11-11

Score: 368/500

🟥🟥🟥🟥⬜ 81
🟥🟥🟥⬜⬜ 61
🟥⬜⬜⬜⬜ 27
🟥🟥🟥🟥🟥 99
🟥🟥🟥🟥🟥 100

https://magnitudle.com/size-it-up`,
    expected: {
      puzzle: "2026-11-11",
      score: 368,
      display: "368",
      pattern: "🟥🟥🟥🟥⬜ 81\n🟥🟥🟥⬜⬜ 61\n🟥⬜⬜⬜⬜ 27\n🟥🟥🟥🟥🟥 99\n🟥🟥🟥🟥🟥 100",
    },
  },
  {
    id: "size-it-up",
    text: `Size It Up
#100

Score: 251/500

🟥🟥🟥⬜⬜ 69
🟥🟥⬜⬜⬜ 30
🟥🟥⬜⬜⬜ 46
🟥🟥🟥🟥⬜ 75
🟥🟥⬜⬜⬜ 31

https://magnitudle.com/size-it-up`,
    expected: {
      puzzle: "100",
      score: 251,
      display: "251",
      pattern: "🟥🟥🟥⬜⬜ 69\n🟥🟥⬜⬜⬜ 30\n🟥🟥⬜⬜⬜ 46\n🟥🟥🟥🟥⬜ 75\n🟥🟥⬜⬜⬜ 31",
    },
  },
  {
    id: "size-it-up",
    text: `Size It Up
Overall Score 185

🟥🟥⬜️⬜️⬜️ 43
🟥🟥🟥🟥⬜️ 74
🟥🟥⬜️⬜️⬜️ 30
🟥🟥⬜️⬜️⬜️ 30
⬜️⬜️⬜️⬜️⬜️ 8
https://magnitudle.com/size-it-up`,
    expected: {
      puzzle: null,
      score: 185,
      display: "185",
      pattern: "🟥🟥⬜⬜⬜ 43\n🟥🟥🟥🟥⬜ 74\n🟥🟥⬜⬜⬜ 30\n🟥🟥⬜⬜⬜ 30\n⬜⬜⬜⬜⬜ 8",
    },
  },
  {
    id: "magnitudle",
    text: `Daily Question #310

Score: 100/100

🟥🟥🟥🟥🟥 100

https://magnitudle.com/daily`,
    expected: { puzzle: "310", score: 100, display: "100/100" },
  },
  {
    id: "size-it-up",
    text: `Size It Up #144

Score: 213/500

🟥🟥🟥⬜⬜ 53
🟥🟥🟥🟥⬜ 80
🟥🟥🟥⬜⬜ 63
🟥⬜⬜⬜⬜ 10
⬜⬜⬜⬜⬜ 7`,
    expected: {
      puzzle: "144",
      score: 213,
      display: "213",
      pattern: "🟥🟥🟥⬜⬜ 53\n🟥🟥🟥🟥⬜ 80\n🟥🟥🟥⬜⬜ 63\n🟥⬜⬜⬜⬜ 10\n⬜⬜⬜⬜⬜ 7",
    },
  },
  {
    id: "krillion",
    text: `Krillion #70 🦐
385

🐟🦑🏮🦑🦑🦑🐟`,
    expected: { puzzle: "70", score: 385, display: "385" },
  },
  {
    id: "foximax",
    text: `🦊#FoxiMax #1488 6/8 (18 letters)
https://foximax.com/

🟩🟩🟩🟩🟩
🟩🟩🟩🟩🟩
🟩🟩🟩🟩🟩
🟩🟩🟩🟩🟩
⬜🟩🟩⬜🟩
🟩⬜🟩🟩🟩`,
    expected: { puzzle: "1488", score: 6, display: "6/8" },
  },
  {
    id: "foximax",
    text: `🦊#FoxiMax #1489 X/8 (18 letters)
https://foximax.com/`,
    expected: { puzzle: "1489", score: null, display: "X/8" },
  },
  {
    id: "trivia",
    text: `🎓 https://latriviadeldia.com/
23 de septiembre de 2026
🟩🟩🟩🟩🟥🟩🟥
5/7`,
    expected: { puzzle: "2026-09-23", score: 5, display: "5/7" },
  },
  {
    id: "poople",
    text: `Poople #405 6/5
⬜⬜⬜⬜
⬜⬜⬜⬜
⬜🟫⬜⬜
⬜🟫🟫⬜
⬜🟫🟫⬜
⬜🟫🟫🟫
🟫🟫🟫🟫

https://poople.io/`,
    expected: { puzzle: "405", score: 6, display: "6/5" },
  },
  {
    id: "metazooa",
    text: `🦫 Animal #1151 🦖
I figured it out in 6 guesses!
🟧🟧🟧🟧🟧🟩
🔥 1 | Avg. Guesses: 5.5

https://metazooa.com
#metazooa`,
    expected: { puzzle: "1151", score: 6, display: "6" },
  },
  {
    id: "boludle",
    text: `boludle.com #1683 4/6

⬜🟨⬜⬜🟨
⬜🟨⬜⬜🟩
⬜🟨🟩⬜🟩
🟩🟩🟩🟩🟩

#boludle`,
    expected: { puzzle: "1683", score: 4, display: "4/6" },
  },
  {
    id: "boludle",
    text: `boludle.com #1684 X/6

⬜🟨⬜⬜🟨

#boludle`,
    expected: { puzzle: "1684", score: null, display: "X/6" },
  },
  {
    id: "pedantle",
    text: `I found #pedantle #1585 in 89 guesses!
🟩🟩🟩🟩🟩🟧🟧🟧🟧🟧🟧🟥🟥🟥🟥🟥🟥🟥🟥🟥
https://pedantle.certitudes.org/`,
    expected: { puzzle: "1585", score: 89, display: "89" },
  },
  {
    id: "catfishing",
    text: `catfishing.net
#818 - 4.5/10
🐟🐟🐟🐟🥚
🐈🐟🐈🐈🐈`,
    expected: { puzzle: "818", score: 4.5, display: "4.5/10" },
  },
  {
    id: "minute-cryptic",
    text: `Minute Cryptic - 24 September, 2026
"The Godfather Part I" (3)
🟣🟣🟣🟣🟣🟣
🏆 0 hints – 1 under the community par (141,308 solvers so far).
https://www.minutecryptic.com/?utm_source=share`,
    expected: { puzzle: "2026-09-24", score: 0, display: "0 pistas", tiebreak: null, pattern: "🟣🟣🟣🟣🟣🟣" },
  },
  {
    id: "minute-cryptic",
    text: `Minute Cryptic - 23 September, 2026
"So, what anagram indicator can I ultimately use?" (1,4,4)
⚪️🟣🟣🟣🟣🟣🟣🟣🟣🟣🟣🟣
🏆 1 hints – 1 under the community par (154,463 solvers so far). Time: 24m 12s.
https://www.minutecryptic.com/?utm_source=share`,
    // El tiempo no cuenta para el ranking: solo para el MEGA matchi matchi, como parte del detalle.
    expected: { puzzle: "2026-09-23", score: 1, display: "1 pista", tiebreak: null, pattern: "⚪🟣🟣🟣🟣🟣🟣🟣🟣🟣🟣🟣\n24m 12s" },
  },
  {
    id: "maptap",
    text: `www.maptap.gg September 29
87🎓 92🏆 92🏆 82🌟 88🎉
Final score: 873`,
    expected: { puzzle: "09-29", score: 873, display: "873", pattern: "87🎓 92🏆 92🏆 82🌟 88🎉" },
  },
  {
    id: "chainle",
    text: `Chainle #41
3,595/5,000
🔗🔗▫️▫️▫️
🔗🔗▫️▫️▫️
🔗🔗🔗🔗🔗
🔗🔗▫️▫️▫️
🔗🔗🔗🔗🔗`,
    expected: { puzzle: "41", score: 3595, display: "3,595/5,000" },
  },
  {
    id: "chainle",
    text: `Chainle #42 · 2,421 🔗
Beat 18% of players
🟧🟥🟧🟨🟨
chainle.io`,
    expected: { puzzle: "42", score: 2421, display: "2,421" },
  },
  {
    id: "cluesbysam",
    text: `I solved the daily #CluesBySam, Oct 7th 2026 (Tricky), in 03:19
🟩🟩🟩🟩
🟩🟩🟩🟩
🟩🟩🟩🟩
🟩🟩🟩🟩
🟩🟩🟩🟩
https://cluesbysam.com`,
    expected: { puzzle: "2026-10-07", score: 0, display: "0 errores · 03:19", tiebreak: 199 },
  },
  {
    id: "cluesbysam",
    text: `I solved the daily #CluesBySam, Oct 6th 2026 (Medium), in less than 10 minutes
🟩🟩🟩🟩
🟩🟩🟩🟩
🟩🟨🟩🟩
🟩🟩🟩🟩
🟩🟩🟩🟩
https://cluesbysam.com`,
    expected: { puzzle: "2026-10-06", score: 1, display: "1 error · <10 min", tiebreak: 600 },
  },
  {
    id: "originle",
    text: `Originle #4 · 1,470
🟥🟥🟩 · 8/8 clues
https://originle.io/querubin/?day=4`,
    expected: { puzzle: "4", score: 1470, display: "1,470 · 8/8 pistas" },
  },
  {
    id: "originle",
    text: `Originle #3 · 0
🟥🏳️ · 5/8 clues
https://originle.io/mattias/?day=3`,
    expected: { puzzle: "3", score: 0, display: "0 · 5/8 pistas 🏳️" },
  },
  {
    id: "pedantango",
    text: `pedantango #1 · lo saqué en 12 intentos
🟩🟧🟧🟧🟧🟧🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥
https://pedantango.compil.ar`,
    expected: { puzzle: "1", score: 12, display: "12" },
  },
  {
    id: "smush",
    text: `hankgreen.com/smush · 25 oct
441 pts · ★★ pangram first · 5-day streak
🥞🥞🥞
🥞⭐🟨
🥞🥞🥞`,
    expected: { puzzle: "10-25", score: 441, display: "441 · ★★" },
  },
  {
    id: "smush",
    text: `hankgreen.com/smush · Oct 30
201 pts
🥞🟩🟨
🥞⭐🥞
🥞🥞🥞`,
    expected: { puzzle: "10-30", score: 201, display: "201" },
  },
  {
    id: "fermi",
    text: `Fermi · No. 95
01 1.23×
02 12.0×
03 87.5×
─────────
10.9× score · top 84%
<https://fermi.gg/s/daily>`,
    expected: { puzzle: "95", score: 10.9, display: "10.9×", pattern: "1.23× 12.0× 87.5×" },
  },
  {
    id: "perceptle",
    text: `Perceptle #116 - D (47)
🔢 9 🎯 0 📐 70 🥁 56 ✂️ 100
https://perceptle.com`,
    expected: { puzzle: "116", score: 47, display: "D · 47", pattern: "🔢 9 🎯 0 📐 70 🥁 56 ✂ 100" },
  },
  {
    id: "perceptle",
    text: `Perceptle #140 🃏 - A (88)
🔢 90 🎯 81 📐 100 🥁 77 ✂️ 90
https://perceptle.com416:28`,
    expected: { puzzle: "140", score: 88, display: "A · 88", pattern: "🔢 90 🎯 81 📐 100 🥁 77 ✂ 90" },
  },
  {
    id: "farflung",
    text: `Farflung #80 · 250/500 km
Rare · Rare · Common · Rare · Miss
https://farflung.game/s/vdgfwr?c=d23js46`,
    expected: { puzzle: "80", score: 250, display: "250 km", pattern: "Rare · Rare · Common · Rare · Miss" },
  },
  {
    id: "farflung",
    text: `Farflung #85 · 473/500 km★★★
Elusive · Elusive · Uncommon · Rare · Uncommon
https://farflung.game/s/dngw9v?c=6vjv9px`,
    expected: {
      puzzle: "85",
      score: 473,
      display: "473 km ★★★",
      pattern: "Elusive · Elusive · Uncommon · Rare · Uncommon",
    },
  },
  {
    id: "conexiones",
    text: `Boludle.com/conexiones

Día #993
🟪🟪🟪🟦
🟪🟪🟪🟪
🟦🟦🟦🟦
🟩🟩🟩🟩
🟨🟨🟨🟨

#ConexionesArgentinas14:41`,
    expected: { puzzle: "993", score: 1, display: "1 error" },
  },
  {
    id: "conexiones",
    text: `Boludle.com/conexiones

Día #994
🟪🟦🟪🟦
🟪🟪🟪🟪
🟩🟦🟦🟦
🟩🟨🟩🟩
🟨🟨🟦🟨
🟨🟩🟦🟨`,
    expected: { puzzle: "994", score: 5, display: "X" },
  },
  {
    id: "daily-set",
    text: `The Daily Set 🎯 Dec 4

🟩7s 🟨18s 🟨24s 🟨30s 🟩9s 🟥187s → ⏱️ 4:33

https://setpuzzle.com/share/2026-12-04/4-33/regular`,
    expected: { puzzle: "2026-12-04", score: 273, display: "4:33", pattern: "🟩🟨🟨🟨🟩🟥" },
  },
  {
    id: "huedle",
    text: `🎨 Huedle #338
📅 4 Dec 2026
⭐ 894 / 1000
⏱️ 0:24
🔀 11 moves

https://www.huedle.uk?ref=share`,
    expected: { puzzle: "338", score: 894, display: "894 · 0:24 · 11 mov.", tiebreak: 24, pattern: "" },
  },
  {
    id: "guess-the-game",
    text: `#GuessTheGame #1574

🎮 🟥 🟨 🟥 🟨 🟩 ⬜

#RookieGuesser
https://GuessThe.Game/p/157422:49`,
    expected: { puzzle: "1574", score: 5, display: "5/6", pattern: "🟥🟨🟥🟨🟩⬜" },
  },
  {
    id: "guess-the-game",
    text: `#GuessTheGame #1574

🎮 🟥 🟩 ⬜️ ⬜️ ⬜️ ⬜️

#RookieGuesser
https://GuessThe.Game/p/1574`,
    expected: { puzzle: "1574", score: 2, display: "2/6", pattern: "🟥🟩⬜⬜⬜⬜" },
  },
  {
    id: "guess-the-game",
    text: `#GuessTheGame #1574

🎮 🟥 🟥 🟨 🟥 🟥 🟥

#RookieGuesser
https://GuessThe.Game/p/1574`,
    expected: { puzzle: "1574", score: null, display: "X/6", pattern: "🟥🟥🟨🟥🟥🟥" },
  },
  {
    id: "palitle",
    text: `🍬 Palitle 1/29
⭐ 55/100
🎯 2 intentos · 💡 3 pistas
🟥💡💡🟩
https://palitle.pages.dev`,
    expected: { puzzle: null, score: 55, display: "55/100", pattern: "🟥💡💡🟩" },
  },
  {
    id: "palitle",
    text: `🍬 Palitle 12/29
⭐️ 100/100
🎯 1 intento · 💡 1 pista
🟩
https://palitle.pages.dev/`,
    expected: { puzzle: null, score: 100, display: "100/100", pattern: "🟩" },
  },
  {
    id: "palitle",
    text: `🍬 Palitle 3/30
⭐ -5/100
🎯 14 intentos · 💡 3 pistas
💡💡🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟩
https://palitle.pages.dev`,
    expected: { puzzle: null, score: -5, display: "-5/100", pattern: "💡💡🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥🟩" },
  },
];
