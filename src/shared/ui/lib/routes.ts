/**
 * Every API path, defined once (code-structure §2). Contexts add their section here as they land.
 */
export const apiRoutes = {
  me: () => "/api/me",
  auth: {
    base: () => "/api/auth",
    signUp: () => "/api/auth/sign-up/email",
    logIn: () => "/api/auth/sign-in/email",
    logOut: () => "/api/auth/sign-out",
    resendVerification: () => "/api/auth/send-verification-email",
    requestPasswordReset: () => "/api/auth/request-password-reset",
    resetPassword: () => "/api/auth/reset-password",
  },
} as const;

/** Every page path the UI links or redirects to, defined once. */
export const pageRoutes = {
  home: () => "/",
  signUp: () => "/sign-up",
  logIn: () => "/log-in",
  verifyEmail: (email?: string) => withQuery("/verify-email", { email }),
  resetPassword: () => "/reset-password",
  newPassword: () => "/new-password",
} as const;

export const withQuery = (path: string, query: Record<string, string | number | undefined>) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
};

/** Encode a path segment (ids are UUIDs, but never trust that at the boundary). */
export const encodeSegment = encodeURIComponent;
