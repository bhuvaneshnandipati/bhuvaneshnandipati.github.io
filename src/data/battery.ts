/**
 * 4680-size cell thermal-runaway propagation study (independent, OpenFOAM v2512, laptop runs).
 * Numbers from the study's verified results file (all 13 cases finished 2026-11-28) and its
 * config/study.json. Heat input: Schöberl et al., J. Power Sources 668 (2026) 239206 (measured
 * 487.7 kJ per cell); body share 30 % from Walker et al., J. Power Sources 415 (2019) 207-218.
 */

/** Hottest point on any of the six neighbour cells (°C). */
export const layouts = [
  { id: 'foam', label: '2 mm potting foam (baseline)', short: 'Foam', q30: 97, q60: 169 },
  { id: 'cold', label: 'Stronger cold plate', short: 'Cold plate', q30: 94, q60: 163 },
  { id: 'gap', label: '4 mm gap', short: '4 mm gap', q30: 71, q60: 117 },
  { id: 'aerogel', label: '2 mm aerogel', short: 'Aerogel', q30: 51, q60: 77 },
];

/** Mesh and time-step check on the baseline, 60 % heat case. */
export const gridCheck = [
  { run: 'Coarse mesh', peak: 161, dip: 6.5 },
  { run: 'Medium mesh', peak: 169, dip: 5.2 },
  { run: 'Fine mesh', peak: 167, dip: 3.8 },
  { run: 'Medium, half time step', peak: 169, dip: null as number | null },
];
