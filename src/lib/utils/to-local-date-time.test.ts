import { describe, expect, it } from "vitest";
import { toLocalDateTime } from "./to-local-date-time";

describe("toLocalDateTime", () => {
	it("formata data e hora locais sem fuso (sem Z)", () => {
		expect(toLocalDateTime(new Date(2026, 11, 29, 10, 5, 0))).toBe(
			"2026-12-29T10:05:00",
		);
	});
});
