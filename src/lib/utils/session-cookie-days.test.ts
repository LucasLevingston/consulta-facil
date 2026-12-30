import { describe, expect, it } from "vitest";
import { sessionCookieDays } from "./session-cookie-days";

describe("sessionCookieDays", () => {
	it("converte 24h em ms (valor real da API) para 1 dia", () => {
		expect(sessionCookieDays(86_400_000)).toBe(1);
	});

	it("converte 1h em ms para 1/24 de dia", () => {
		expect(sessionCookieDays(3_600_000)).toBeCloseTo(1 / 24);
	});

	it("usa 1 dia quando expiresIn não vem", () => {
		expect(sessionCookieDays(undefined)).toBe(1);
		expect(sessionCookieDays(null)).toBe(1);
	});
});
