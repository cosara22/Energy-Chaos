/**
 * Simple 3D pseudo-noise function based on sine waves.
 * Returns a value between -1 and 1.
 * Not as uniform as Perlin/Simplex, but sufficient for chaotic energy visual effects
 * and avoids large external dependencies.
 */
export const chaoticNoise = (x: number, y: number, z: number, time: number): number => {
  return (
    Math.sin(x * 2.0 + time) * 
    Math.cos(y * 1.5 + time * 1.2) * 
    Math.sin(z * 3.0 + time * 0.5) +
    Math.sin(x * 5.0 + time * 2.0) * 0.5 // High frequency detail
  );
};

/**
 * Interpolates between two colors.
 * t is between 0 and 1.
 */
export const lerpColor = (r1: number, g1: number, b1: number, r2: number, g2: number, b2: number, t: number) => {
  return [
    r1 + (r2 - r1) * t,
    g1 + (g2 - g1) * t,
    b1 + (b2 - b1) * t
  ];
};