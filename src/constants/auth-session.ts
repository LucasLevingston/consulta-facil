export const MS_PER_DAY = 86_400_000;

/** Fallback when the login response carries no expiresIn. The API sends milliseconds. */
export const DEFAULT_SESSION_EXPIRES_IN_MS = MS_PER_DAY;
