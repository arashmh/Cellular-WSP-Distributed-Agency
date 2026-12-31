<div align="center">

# Distributed Agency
### Shared Stress as Cognitive Glue in a Neural Ant Colony

**Arash Moaddel**
<br>
comp-minds research · ibiLAB, Copenhagen

[🌐 **Online demo**](https://cellular-wsp-distributed-agency.onrender.com/demo/) &nbsp;·&nbsp;
[📄 **Interactive article**](https://comp-minds-research.onrender.com/ants/ants.html) &nbsp;·&nbsp;
[📝 **Citation**](#-citation)

</div>

---

Without a leader, map, or global plan, blind locally sensing ants self-organize into a unified collective solver—bound together by shared local stress acting as cognitive glue. Above a critical colony size, propagating stall stress breaks greedy deadlocks and coordinates indirect pheromone trails and body-wide torque to maneuver an awkward `80 × 134.6 px` T/I-shaped rigid body through **two `55 px` barrier slits** into a circular `r = 30 px` nest under an exact sub-stepped **Separating Axis Theorem (SAT)** rigid-body physics engine; removing that stress collapses delivery to zero.

Every ant evaluates **one compiled `3 × 3` ReLU neural cellular automaton** (**262 non-zero `float32` weights** across **12 channels**, `K = 4` ticks/move; **zero training**, **zero global clock**, **zero leader cell**, **zero coordinates**, **zero hard-coded dimensions**, **100% passive grid**) strictly at ant-occupied positions.

Inspired by Dreyer, Feinerman et al. (*PNAS*, 2025) on longhorn crazy ants (*Paratrechina longicornis*) vs. humans and Shreesha & Levin (*BBRC*, 2024) on **stress sharing as cognitive glue**, sweeping colony size across 264 trials reveals a sharp **emergent phase transition**: small groups (`N = 20–40`) fail completely (`0%`), while at the critical minimum of **`N = 157` ants** (~79–80 attached carriers), the colony achieves **`8 / 8` (100%)** orientation delivery (**`24 / 24`** multi-seed), parks calmly at the nest center (`11.4 px`, `ST = 0`), and reunites `97.5%` of ants at the nest. Surgical weight-space lesions prove causal necessity: zeroing either excitable stress (`ST = RF = 0`) or emergent center-of-mass torque (`RX = RY = 0`) collapses delivery from **`8 / 8`** to **`0 / 8`**.

<p align="center"><img src="assets/ants-distributed-agency-card.gif" width="100%" alt="Distributed Agency: Shared Stress as Cognitive Glue — 157 blind local ants solving the two-slit T-shape piano-mover's puzzle"></p>

<p align="center"><img src="assets/02-square-pain-ablation.gif" width="76%" alt="Surgical Lesion Test: Intact (8/8 delivered) vs. Stress Lesion ST=RF=0 (0/8 delivered, jammed at Wall 1)"><br>
<sub><b>Shared Stress as Cognitive Glue.</b> Same 157 ants, same passive grid, same SAT rigid-body physics—zeroing the excitable stress weights (<code>ST = RF = 0</code>) drops delivery from <b>8/8</b> to <b>0/8</b>.</sub></p>

## ✨ Key Results

| | |
|---|---|
| 🐜 **Critical Colony Size** | Sharp percolation phase transition across 264 trials: `0%` (`N = 20–40`) → `12.5%` (`60`) → `41.7%` (`100`) → `70.8%` (`120`) → **`100%` (`24/24` at `N_min = 157` ants, ~79 carriers)**. Live demo slider supports `20–500` ants. |
| 🔢 **Compact Local Network** | `12` channels → `Conv 3×3 (54)` + ReLU → `1×1 (21)` + ReLU → `1×1 (11)` residual deltas; **262 non-zero `float32` weights** (`3.60%` density, `28.4 KB`, `K = 4`, `0` training, zero clock, zero leader cell) |
| 🌿 **100% Passive Grid** | Empty cells never run the neural network and never diffuse through walls (scalar evaporation only). `ca.stepCells()` evaluates strictly at ant-occupied cells (`~38` attached + `~49` free of `2,432` cells, **`~0.85 ms/move`**) |
| 🧠 **Surgical Lesions** | **Intact (`157` ants): `8 / 8` (100%)** delivered (`0°`, `+45°`, `−45°`, `90°`, `−90°`, `135°`, `180°`). **Analgesia (`ST = RF = 0`): `0 / 8`**. **No CoM Torque (`RX = RY = 0`): `0 / 8`** |
| 📐 **Zero-Sum CoM Torque** | Shifted Neumann Laplacian `(RX, RY)` on `AT = 1` converges to exact `(x − x_cm, y − y_cm)` with machine-zero net force (`2 × 10⁻¹²`) and maximum tip torque—no coordinates or bounding box |
| ⚙️ **Exact SAT Physics** | Sub-stepped OBB-vs-AABB sequential impulses (`4 × 6` iterations, `r × J` corner-pivoting torque) guarantee zero wall tunneling (`maxPen ≤ 0.76 px`, `maxJump ≤ 0.52 px` across all 24 lesion-bench runs) |

## 🚀 Run Locally

```bash
# 1. Serve the interactive browser demo (default N=157 ants; slider 20..500)
python -m http.server 8000   # open http://localhost:8000/demo/

# 2. Run end-to-end 8-orientation SAT physics benchmark (default N=157; pass any N)
node tools/eval_ants.mjs
node tools/eval_ants.mjs 320
```

## 📁 Repository Layout

```text
.
├── index.html               landing hub linking to the live demo and article
├── demo/
│   ├── index.html           live interactive browser simulation (20–500 ants slider)
│   ├── demo.js              canvas renderer, controls, overlays, mouse drag
│   ├── ca.js                sparse float32 CSR runtime (stepCells at ant positions)
│   ├── ants_ca_runner.js    passive grid evaporation, odometry exchange & NCA driver
│   └── ants_env.js          sub-stepped SAT rigid-body solver & ant colony dynamics
├── models/
│   ├── weights.bin          compiled float32 weights (262 non-zeros of 7,283; 28.4 KB)
│   ├── model.json           tensor layout and 12-channel metadata
│   ├── scene.bin            initial grid state
│   └── model-data.js        channel map and subsystem summary
├── tools/
│   └── eval_ants.mjs        8-orientation SAT benchmark suite
├── assets/                  share card GIF, lesion ablation GIF, hero PNG, favicon
├── CITATION.cff             citation metadata
├── llms.txt                 agent-readable summary
├── robots.txt               crawler policy
└── sitemap.xml              XML sitemap
```

## 📝 Citation

```bibtex
@misc{moaddel2026ants,
  title  = {{Distributed Agency: Shared Stress as Cognitive Glue in a Neural Ant Colony}},
  author = {Moaddel, Arash},
  year   = {2026},
  month  = dec,
  note   = {comp-minds research, ibiLAB, Copenhagen},
  url    = {https://comp-minds-research.onrender.com/ants/ants.html}
}
```
