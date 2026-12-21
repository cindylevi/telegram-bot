import { describe, expect, it } from "vitest";
import { expectedDay, puzzleDay } from "../src/puzzleDay";

const chainle = [
  { puzzle: "107", day: "2026-12-04" },
  { puzzle: "108", day: "2026-12-05" },
  { puzzle: "108", day: "2026-12-05" },
  { puzzle: "108", day: "2026-12-06" },
];
const game = {};
// Hora argentina (UTC-3) del día dado.
const at = (day: number, hour: number, minute = 0) => Date.UTC(2026, 11, day, hour + 3, minute) / 1000;

describe("expectedDay", () => {
  it("sale del desfasaje más repetido, aunque alguien lo haya anotado mal", () => {
    expect(expectedDay("108", chainle)).toBe("2026-12-05");
    expect(expectedDay("109", chainle)).toBe("2026-12-06");
  });

  it("sin historial o con un puzzle que no es número no se sabe", () => {
    expect(expectedDay("108", [])).toBeNull();
    expect(expectedDay("2026-12-05", chainle)).toBeNull();
  });
});

describe("puzzleDay", () => {
  it("sin historial vale el día de envío", () => {
    expect(puzzleDay(game, "108", at(6, 10), [])).toEqual({ day: "2026-12-06" });
  });

  it("el número de hoy es de hoy", () => {
    expect(puzzleDay(game, "109", at(6, 10), chainle)).toEqual({ day: "2026-12-06" });
  });

  it("el de ayer cuenta para ayer hasta las 3", () => {
    expect(puzzleDay(game, "108", at(6, 0, 38), chainle)).toEqual({ day: "2026-12-05" });
    expect(puzzleDay(game, "108", at(6, 2, 59), chainle)).toEqual({ day: "2026-12-05" });
  });

  it("el de ayer después de las 3 no cuenta", () => {
    expect(puzzleDay(game, "108", at(6, 3, 1), chainle)).toEqual({ rejected: "2026-12-05" });
  });

  it("el de mañana cuenta para mañana desde las 21", () => {
    expect(puzzleDay(game, "109", at(5, 21, 1), chainle)).toEqual({ day: "2026-12-06" });
    expect(puzzleDay(game, "109", at(5, 20, 59), chainle)).toEqual({ rejected: "2026-12-06" });
  });

  it("uno de hace varios días no cuenta", () => {
    expect(puzzleDay(game, "100", at(6, 10), chainle)).toEqual({ rejected: "2026-11-27" });
  });

  it("si da a más de un mes es que el juego renumeró: vale el día de envío", () => {
    expect(puzzleDay(game, "1", at(6, 10), chainle)).toEqual({ day: "2026-12-06" });
  });

  it("en Pedantle el margen es alrededor de las 16, cuando cambia", () => {
    const pedantle = { dayStartsAt: 16 };
    const recent = [{ puzzle: "1660", day: "2026-12-05" }];
    expect(puzzleDay(pedantle, "1660", at(5, 17), recent)).toEqual({ day: "2026-12-05" });
    expect(puzzleDay(pedantle, "1660", at(5, 20), recent)).toEqual({ rejected: "2026-12-05" });
  });

  it("con número fijado por fecha no mira el historial", () => {
    // Magnitudle: desde el 14/12/2026 el número coincide con la fecha (#299 = 20/12), pero el historial dice
    // que el #299 es del 21/12.
    const magnitudle = { puzzleAnchor: { puzzle: 299, day: "2026-12-20" } };
    const stale = [
      { puzzle: "291", day: "2026-12-13" },
      { puzzle: "292", day: "2026-12-14" },
    ];
    expect(puzzleDay(magnitudle, "300", at(21, 10), stale)).toEqual({ day: "2026-12-21" });
    expect(puzzleDay(magnitudle, "299", at(21, 2), stale)).toEqual({ day: "2026-12-20" });
    expect(puzzleDay(magnitudle, "298", at(21, 10), stale)).toEqual({ rejected: "2026-12-19" });
  });
});
