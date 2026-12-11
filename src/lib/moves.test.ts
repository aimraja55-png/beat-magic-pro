import { describe, expect, test } from "bun:test";
import { MOVES, applyMove } from "./moves";

describe("movement entry stability", () => {
  test("all 400 presets settle into a fixed frame with no residual drift", () => {
    expect(MOVES.length).toBe(400);

    for (const move of MOVES) {
      const settled = applyMove(move, 1, 1080, 1920);
      expect(settled.dx).toBe(0);
      expect(settled.dy).toBe(0);
      expect(settled.scaleMul).toBe(1);
      expect(settled.rot).toBe(0);
      expect(settled.blur).toBe(0);
    }
  });
});