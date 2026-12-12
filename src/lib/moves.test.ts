import { MOVES, applyMove } from "./moves";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

assert(MOVES.length === 400, `Expected 400 moves, received ${MOVES.length}`);

for (const move of MOVES) {
  const settled = applyMove(move, 1, 1080, 1920);
  assert(Math.abs(settled.dx) < 1e-9, `${move.name} leaves horizontal drift`);
  assert(Math.abs(settled.dy) < 1e-9, `${move.name} leaves vertical drift`);
  assert(settled.scaleMul === 1, `${move.name} leaves a zoom offset`);
  assert(Math.abs(settled.rot) < 1e-9, `${move.name} leaves a rotation`);
  assert(settled.blur === 0, `${move.name} leaves blur`);
}

console.log("Passed: all 400 movement presets settle with no residual motion.");