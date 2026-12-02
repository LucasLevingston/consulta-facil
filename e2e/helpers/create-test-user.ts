import { apiRequest } from "./api";
import { E2E_PREFIX } from "./test-data.constants";
import { asObject } from "./as-object";
import { asString } from "./as-string";
import { generateEmail } from "./generate-email";
import { generateCpf } from "./generate-cpf";

type TestUserRole = "patient" | "professional" | "admin";

interface TestUser {
	email: string;
	password: string;
	id: string;
}

/**
 * Creates a test user via the public /auth/register endpoint.
 *
 * LIMITATIONS:
 * - Only the "patient" role is supported through the public registration flow.
 *   The backend /auth/register endpoint creates users with PATIENT role only.
 * - "professional" and "admin" roles require privileged endpoints that are not
 *   exposed through the frontend API layer. For those roles, pre-seed the
 *   database directly (e.g., via Flyway test migration or admin CLI) and use
 *   the existing E2E_PROFESSIONAL_EMAIL / E2E_ADMIN_EMAIL env vars with loginAs().
 *
 * @throws {Error} when the registration request fails or returns a non-2xx status.
 */
export async function createTestUser(role: TestUserRole): Promise<TestUser> {
	if (role !== "patient") {
		throw new Error(
			`createTestUser: role "${role}" is not supported through the public API. ` +
				"Pre-seed professional and admin accounts in the database and reference " +
				"them via E2E_PROFESSIONAL_EMAIL / E2E_ADMIN_EMAIL environment variables.",
		);
	}

	const email = generateEmail(role);
	const password = "Test@1234!";

	const response = await apiRequest("POST", "/auth/register", {
		name: `${E2E_PREFIX}${role}`,
		email,
		password,
		confirmPassword: password,
		cpf: generateCpf(),
	});

	if (!response.ok) {
		const text = await response.text();
		throw new Error(
			`createTestUser: registration failed (${response.status}): ${text}`,
		);
	}

	const body: unknown = await response.json();
	const data = asObject(body);
	const id = asString(data["userId"] ?? data["id"]);

	if (!id) {
		throw new Error(
			"createTestUser: response did not contain a user id. " +
				`Response body: ${JSON.stringify(body)}`,
		);
	}

	return { email, password, id };
}
