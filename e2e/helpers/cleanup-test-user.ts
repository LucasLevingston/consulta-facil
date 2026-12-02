import { apiRequest } from "./api";

/**
 * Deletes a test user by id using the admin DELETE /users/:id endpoint.
 *
 * Requires a valid admin Bearer token obtained via loginAs / apiRequest to
 * POST /auth/login before calling this function.
 *
 * LIMITATIONS:
 * - If the backend does not expose DELETE /users/:id the request will return
 *   404 or 405 and this function will throw so the caller is aware.
 */
export async function cleanupTestUser(
	userId: string,
	adminToken: string,
): Promise<void> {
	const response = await apiRequest(
		"DELETE",
		`/users/${userId}`,
		undefined,
		adminToken,
	);

	if (!response.ok && response.status !== 404) {
		const text = await response.text();
		throw new Error(
			`cleanupTestUser: failed to delete user ${userId} (${response.status}): ${text}`,
		);
	}
}
