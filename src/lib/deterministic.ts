/** Deterministic unit value from numeric coordinates; avoids run-to-run model jitter. */
export function hashUnit(...values: number[]) {
  const value = values.reduce(
    (acc, item, index) => acc + Math.sin(item * (12.9898 + index * 4.1414) + index * 78.233) * 43758.5453,
    0,
  );
  return value - Math.floor(value);
}

/** Small deterministic LCG for procedural textures. */
export function seededRandom(seed: number) {
  let state = (Math.floor(seed) || 1) >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
