import Image from "next/image";
import type { ReactNode } from "react";
import { brandAssets } from "@/shared/ui/lib/brand-assets";
import styles from "./auth-layout.module.css";
import { SolarSystem } from "./solar-system";

/**
 * Every auth screen: the decorative hero on the left (identical everywhere) and the card on
 * the right, whose contents change per screen. Below 960 px only the card shows.
 */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <aside className={styles.hero}>
        {brandAssets.heroLogoWhite && (
          <Image
            src={brandAssets.heroLogoWhite}
            alt="CoPoint AI"
            width={132}
            height={40}
            className={styles.heroLogo}
          />
        )}
        <SolarSystem />
        <h2 className={styles.headline}>
          Everyone in your orbit,
          <br />
          in one place.
        </h2>
        <p className={styles.subline}>Your notes stay yours — only you can see them.</p>
        <p className={styles.footer}>© 2026 CoPoint AI</p>
      </aside>
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles.brandRow}>
            <Image
              src={brandAssets.mark}
              alt="CoPoint AI"
              width={46}
              height={46}
              className={styles.brandMark}
            />
            <div>
              <p className={styles.product}>CoLink</p>
              <p className={styles.company}>CoPoint AI</p>
            </div>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
