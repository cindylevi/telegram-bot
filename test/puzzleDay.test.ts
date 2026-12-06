import { describe, expect, it } from "vitest";
import { puzzleDay } from "../src/puzzleDay";

const chainle = [
  { puzzle: "107", day: "2026-12-04" },
  { puzzle: "108", day: "2026-12-05" },
  { puzzle: "108", day: "2026-12-05" },
  { puzzle: "108", day: "2026-12-06" },
];

describe("puzzleDay", () => {
  it("sin historial vale el día de envío", () => {
    expect(puzzleDay("108", "2026-12-06", [])).toBe("2026-12-06");
  });

  it("el número de ayer cuenta para ayer, aunque alguien ya lo haya anotado mal", () => {
    expect(puzzleDay("108", "2026-12-06", chainle)).toBe("2026-12-05");
  });

  it("el número de mañana mandado antes de las 00 cuenta para mañana", () => {
    expect(puzzleDay("109", "2026-12-05", chainle)).toBe("2026-12-06");
  });

  it("un número que daría más lejos de un día vale el día de envío", () => {
    expect(puzzleDay("100", "2026-12-06", chainle)).toBe("2026-12-06");
  });

  it("los puzzles que no son números (fechas) no se tocan", () => {
    expect(puzzleDay("2026-12-05", "2026-12-06", chainle)).toBe("2026-12-06");
  });
});
