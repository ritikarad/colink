import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { brandAssets } from "@/shared/ui/lib/brand-assets";
import { type Orbit, planetAngle, SOLAR_ORBITS } from "./solar-config";
import styles from "./solar-system.module.css";

type Vars = CSSProperties & Record<`--${string}`, string>;

/**
 * Decorative only (aria-hidden, no interaction). CSS transforms animate it; with
 * prefers-reduced-motion the stylesheet stops every animation and shows a static frame.
 */
export function SolarSystem() {
  return (
    <div className={styles.system} aria-hidden="true">
      {SOLAR_ORBITS.map((orbit) => (
        <OrbitRing key={orbit.diameter} orbit={orbit} />
      ))}
      <div className={styles.sun}>
        <Image src={brandAssets.mark} alt="" width={66} height={66} className={styles.sunMark} />
      </div>
    </div>
  );
}

function OrbitRing({ orbit }: { orbit: Orbit }) {
  const ringVars: Vars = {
    "--d": `${orbit.diameter}px`,
    "--t": `${orbit.turnSeconds}s`,
    "--dl": `${orbit.startOffsetSeconds}s`,
  };
  return (
    <div className={styles.ring} style={ringVars}>
      <div className={styles.trail} />
      {orbit.planets.map((planet, index) => (
        <Arm key={planet.initials} angle={planetAngle(index, orbit.planets.length)}>
          <span className={planet.soft ? `${styles.planet} ${styles.soft}` : styles.planet}>
            {planet.initials}
          </span>
        </Arm>
      ))}
      {orbit.moonAngles.map((angle) => (
        <Arm key={`moon-${angle}`} angle={angle}>
          <span className={styles.moon} />
        </Arm>
      ))}
    </div>
  );
}

/** Places a body on the ring at `angle` and counter-rotates it so initials stay upright. */
function Arm({ angle, children }: { angle: number; children: ReactNode }) {
  const armVars: Vars = { "--a": `${angle}deg` };
  return (
    <div className={styles.arm} style={armVars}>
      <div className={styles.body}>
        <span className={styles.upright}>{children}</span>
      </div>
    </div>
  );
}
