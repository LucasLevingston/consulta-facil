import { ACCOUNTS, type Credentials, type SeedRole } from "./accounts";

export const API_URL =
	process.env.E2E_API_URL ??
	process.env.NEXT_PUBLIC_API_URL ??
	"http://localhost:8080/v1";

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export async function apiRequest(
	method: Method,
	path: string,
	body?: unknown,
	token?: string,
): Promise<Response> {
	const headers: Record<string, string> = {
		"Content-Type": "application/json",
	};
	if (token) headers.Authorization = `Bearer ${token}`;
	return fetch(`${API_URL}${path}`, {
		method,
		headers,
		body: body === undefined ? undefined : JSON.stringify(body),
	});
}

/** Calls the API and fails loudly (with the response body) on a non-2xx status. */
export async function apiJson<T>(
	method: Method,
	path: string,
	body?: unknown,
	token?: string,
): Promise<T> {
	const response = await apiRequest(method, path, body, token);
	const text = await response.text();
	if (!response.ok) {
		throw new Error(`${method} ${path} -> ${response.status}: ${text}`);
	}
	return (text ? JSON.parse(text) : undefined) as T;
}

const tokens = new Map<string, string>();

export async function tokenFor(who: SeedRole | Credentials): Promise<string> {
	const { email, password } = typeof who === "string" ? ACCOUNTS[who] : who;
	const cached = tokens.get(email);
	if (cached) return cached;
	const { token } = await apiJson<{ token: string }>("POST", "/auth/login", {
		email,
		password,
	});
	tokens.set(email, token);
	return token;
}

export function forgetToken(email: string): void {
	tokens.delete(email);
}
