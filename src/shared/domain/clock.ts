/** Time is injected so rules like "due", "new here" and "start date not in the future" are testable. */
export interface Clock {
  now(): Date;
}

export const systemClock: Clock = { now: () => new Date() };

export const fixedClock = (iso: string): Clock => {
  const at = new Date(iso);
  return { now: () => new Date(at) };
};
