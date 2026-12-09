/** Port: is this password known from public breaches? Implemented in infrastructure (HIBP). */
export interface BreachedPasswordChecker {
  /** `true` when breached. Implementations must not block sign-up on an outage — return `false`. */
  isBreached(password: string): Promise<boolean>;
}
