export const authRoutes = "/auth";

// Tela de login: destino de logout e de acesso admin sem sessão. /auth não tem página própria.
export const loginRoute = "/auth/login";

export const DEFAULT_LOGIN_REDIRECT = "/dashboard";

export const publicRoutes = [
	"/",
	"/plans",
	"/trial",
	"/pricing",
	"/privacy-policy",
	"/terms-of-service",
];

export const publicRoutePrefixes = [
	"/professionals",
	"/clinics",
	"/laboratories",
	"/ref/",
];

export const protectedRoutes = "/dashboard";
