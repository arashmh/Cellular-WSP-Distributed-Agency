// 8-orientation SAT physics benchmark for the 12-channel, 262-weight Neural Ants NCA (default N=157 ants).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AntsEnv } from '../demo/ants_env.js';
import { MinimalAntRunner } from '../demo/ants_ca_runner.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const modelsDir = path.join(__dirname, '..', 'models');

const meta = JSON.parse(fs.readFileSync(path.join(modelsDir, 'model.json'), 'utf8'));
const wRaw = fs.readFileSync(path.join(modelsDir, 'weights.bin'));
const wbuf = new Float32Array(wRaw.buffer, wRaw.byteOffset, wRaw.byteLength / 4);
const sRaw = fs.readFileSync(path.join(modelsDir, 'scene.bin'));
const scene = new Float32Array(sRaw.buffer, sRaw.byteOffset, sRaw.byteLength / 4);

const ANT_COUNT = Number(process.argv[2] || 157);
console.log(
  `[ants] N=${ANT_COUNT} ants | C=${meta.C}, H1=${meta.H1}, H2=${meta.H2}, ` +
  `nonzeros=${meta.nonzeros}, K=${meta.P.K}, channels=[${meta.names.join(',')}]`
);

const runner = new MinimalAntRunner(meta, wbuf, scene);

const trials = [
  { name: '0°   (seed 7)',  seed: 7,  angle: 0,                 maxMoves: 1200 },
  { name: '0°   (seed 42)', seed: 42, angle: 0,                 maxMoves: 1200 },
  { name: '+45° (seed 11)', seed: 11, angle: Math.PI / 4,       maxMoves: 1200 },
  { name: '−45° (seed 42)', seed: 42, angle: -Math.PI / 4,      maxMoves: 1200 },
  { name: '90°  (seed 42)', seed: 42, angle: Math.PI / 2,       maxMoves: 1200 },
  { name: '−90° (seed 21)', seed: 21, angle: -Math.PI / 2,      maxMoves: 1400 },
  { name: '135° (seed 33)', seed: 33, angle: (3 * Math.PI) / 4, maxMoves: 1200 },
  { name: '180° (seed 42)', seed: 42, angle: Math.PI,           maxMoves: 1200 },
];

let solved = 0;
let clean = true;
for (const tr of trials) {
  const env = new AntsEnv({
    seed: tr.seed,
    start: { x: 720 * 0.25, y: 408 * 0.5, angle: tr.angle },
    cfg: { antCount: ANT_COUNT },
  });
  runner.restart();
  const t0 = performance.now();
  let solveMove = -1;
  let maxX = env.body.x;
  for (let m = 1; m <= tr.maxMoves; m++) {
    const res = runner.stepMove(env);
    if (env.body.x > maxX) maxX = env.body.x;
    if (res.solved) { solveMove = m; break; }
  }
  const dt = performance.now() - t0;
  const run = solveMove > 0 ? solveMove : tr.maxMoves;
  const okPhys = env.maxPenetration < 1.5 && env.maxJump < 2.5;
  if (!okPhys) clean = false;
  if (solveMove > 0 && okPhys) solved++;
  console.log(
    `  ${tr.name.padEnd(15)} | nest=${solveMove > 0 ? String(solveMove).padStart(4) + 'm' : '   NO'} | ` +
    `w1=${env.passedWall1 ? 'Y' : 'N'} w2=${env.passedWall2 ? 'Y' : 'N'} | maxX=${maxX.toFixed(0).padStart(3)} | ` +
    `${(dt / run).toFixed(2)}ms/m | pen=${env.maxPenetration.toFixed(2)} jmp=${env.maxJump.toFixed(2)}`
  );
}
console.log(`Result: ${solved}/${trials.length} solved | physics=${clean ? 'PASS' : 'FAIL'}`);
if (solved !== trials.length || !clean) process.exit(1);
