const API_BASE_URL =
	process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export async function apiRequest(
	method: "GET" | "POST" | "PUT" | "DELETE",
	path: string,
	body?: unknown,
	token?: string,
): Promise<Response> {
	const url = `${API_BASE_URL}${path}`;

	const headers: Record<string, string> = {
		"Content-Type": "application/json",
	};

	if (token !== undefined) {
		headers["Authorization"] = `Bearer ${token}`;
	}

	const init: RequestInit = {
		method,
		headers,
	};

	if (body !== undefined) {
		init.body = JSON.stringify(body);
	}

	return fetch(url, init);
}
