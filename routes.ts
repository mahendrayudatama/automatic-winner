/**
 * An array of public routes
 * Auth not required
 * @type {string[]}
 */
export const publicRoutes = [
  "/",
  "/auth/new-verification",
];

/**
 * An array of authentication routes
 * Will redirect authenticated user to /settings
 * @type {string[]}
 */
export const authRoutes = [
  "/auth/login",
  "/auth/register",
  "/auth/error",
  "/auth/reset",
  "/auth/new-password",
  
];

/**
 * An api auth routes
 * Used for API authentication
 * @type {string}
 */
export const apiAuthPrefix = "/api/auth";

/**
 * Default authenticated redirect
 * @type {string}
 */
export const DEFAULT_LOGIN_REDIRECT = "/dashboard";

export const DEFAULT_UNAUTORIZED_REDIRECT = "/auth/login";
