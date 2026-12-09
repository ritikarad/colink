import type { WireError, WireErrorCode } from "../../http/api-error";

/** The only module in the browser that calls fetch (code-structure §2). */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: WireErrorCode,
    message: string,
    readonly field?: string,
    /** Provider-specific reason (Better Auth `code`, e.g. EMAIL_NOT_VERIFIED); copy maps it. */
    readonly reason?: string,
  ) {
    super(message);
  }
}

const CODE_BY_STATUS: Record<number, WireErrorCode> = {
  401: "unauthenticated",
  403: "forbidden",
  404: "not_found",
  409: "conflict",
  422: "validation",
};

type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

async function request<T>(method: Method, path: string, body?: unknown): Promise<T> {
  const response = await fetch(path, {
    method,
    credentials: "same-origin",
    headers:
      body === undefined
        ? { Accept: "application/json" }
        : { Accept: "application/json", "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 204) return undefined as T;
  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) throw toApiError(response.status, payload);
  return payload as T;
}

function toApiError(status: number, payload: unknown): ApiError {
  const wire = (payload as WireError | null)?.error;
  if (wire?.code && wire.message) return new ApiError(status, wire.code, wire.message, wire.field);
  // Better Auth (/api/auth/*) answers with a flat { code, message, field? } body.
  const flat = payload as { code?: unknown; message?: unknown; field?: unknown } | null;
  if (typeof flat?.message === "string" && flat.message) {
    return new ApiError(
      status,
      CODE_BY_STATUS[status] ?? "internal",
      flat.message,
      typeof flat.field === "string" ? flat.field : undefined,
      typeof flat.code === "string" ? flat.code : undefined,
    );
  }
  if (status === 429) {
    return new ApiError(
      status,
      "conflict",
      "Too many attempts. Wait a minute, then try again.",
      undefined,
      "TOO_MANY_REQUESTS",
    );
  }
  return new ApiError(
    status,
    "internal",
    "Something went wrong on our side. Try again in a moment.",
  );
}

export const apiClient = {
  get: <T>(path: string) => request<T>("GET", path),
  post: <T>(path: string, body?: unknown) => request<T>("POST", path, body ?? {}),
  patch: <T>(path: string, body: unknown) => request<T>("PATCH", path, body),
  put: <T>(path: string, body?: unknown) => request<T>("PUT", path, body ?? {}),
  delete: <T = void>(path: string) => request<T>("DELETE", path),
};
