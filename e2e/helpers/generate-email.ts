import { E2E_PREFIX } from "./test-data.constants";

type TestUserRole = "patient" | "professional" | "admin";

/**
 * Generates a unique e-mail prefixed with E2E_PREFIX so cleanup is unambiguous.
 */
export function generateEmail(role: TestUserRole): string {
	return `${E2E_PREFIX}${role}_${Date.now()}@test.com`;
}
