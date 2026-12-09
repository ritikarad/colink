/**
 * The auth hero's solar system (COLINK-SIGNIN-HANDOFF). Initials are fixed decoration for now;
 * change them here. Planets on one orbit are spaced evenly; `soft` picks the alternate fill.
 */
export interface Planet {
  initials: string;
  soft: boolean;
}

export interface Orbit {
  diameter: number; // px
  turnSeconds: number; // one full clockwise turn
  startOffsetSeconds: number; // negative delay, so the system starts mid-motion
  planets: Planet[];
  moonAngles: number[]; // degrees on the ring
}

const p = (initials: string, soft = false): Planet => ({ initials, soft });

export const SOLAR_ORBITS: Orbit[] = [
  {
    diameter: 440,
    turnSeconds: 120,
    startOffsetSeconds: -34,
    planets: [p("NS"), p("SB", true), p("RR"), p("US", true)],
    moonAngles: [45],
  },
  {
    diameter: 330,
    turnSeconds: 75,
    startOffsetSeconds: -52,
    planets: [p("KT", true), p("DB"), p("AK", true)],
    moonAngles: [300],
  },
  {
    diameter: 200,
    turnSeconds: 42,
    startOffsetSeconds: -9,
    planets: [p("SZ"), p("VG", true)],
    moonAngles: [],
  },
];

/** Angle of planet `index` of `count`, evenly spaced from 0°. */
export const planetAngle = (index: number, count: number): number => (360 / count) * index;
