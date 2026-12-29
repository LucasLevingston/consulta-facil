import { describe, expect, it } from "vitest";
import { getSafeRedirect } from "./get-safe-redirect";

describe("getSafeRedirect", () => {
	it("mantém um caminho interno com busca", () => {
		expect(getSafeRedirect("/dashboard/appointments?tab=1", "/dashboard")).toBe(
			"/dashboard/appointments?tab=1",
		);
	});

	it.each([
		null,
		"",
		"https://example.com",
		"//example.com",
		"/\\example.com",
		"/\t/example.com",
		"javascript:alert(1)",
		"/..//example.com",
		"/%2e%2e//example.com",
		"/./\\example.com",
	])("usa o padrão para %s", (value) => {
		expect(getSafeRedirect(value, "/dashboard")).toBe("/dashboard");
	});
});
