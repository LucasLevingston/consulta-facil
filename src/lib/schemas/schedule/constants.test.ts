import { describe, expect, it } from "vitest";
import { DAY_LABELS, DAYS_OF_WEEK } from "./constants";

describe("DAYS_OF_WEEK constant", () => {
	it("should be defined", () => {
		expect(DAYS_OF_WEEK).toBeDefined();
	});

	it("should be an array", () => {
		expect(Array.isArray(DAYS_OF_WEEK)).toBe(true);
	});

	it("should have 7 days", () => {
		expect(DAYS_OF_WEEK).toHaveLength(7);
	});

	it("should contain all days in correct order", () => {
		expect(DAYS_OF_WEEK).toEqual([
			"MONDAY",
			"TUESDAY",
			"WEDNESDAY",
			"THURSDAY",
			"FRIDAY",
			"SATURDAY",
			"SUNDAY",
		]);
	});

	it("should start with MONDAY", () => {
		expect(DAYS_OF_WEEK[0]).toBe("MONDAY");
	});

	it("should end with SUNDAY", () => {
		expect(DAYS_OF_WEEK[DAYS_OF_WEEK.length - 1]).toBe("SUNDAY");
	});

	it("should contain only uppercase strings", () => {
		DAYS_OF_WEEK.forEach((day) => {
			expect(day).toBe(day.toUpperCase());
		});
	});

	it("should not contain duplicates", () => {
		const uniqueDays = new Set(DAYS_OF_WEEK);
		expect(uniqueDays.size).toBe(DAYS_OF_WEEK.length);
	});
});

describe("DAY_LABELS constant", () => {
	it("should be defined", () => {
		expect(DAY_LABELS).toBeDefined();
	});

	it("should be an object", () => {
		expect(typeof DAY_LABELS).toBe("object");
		expect(DAY_LABELS !== null).toBe(true);
	});

	it("should have exactly 7 keys", () => {
		expect(Object.keys(DAY_LABELS)).toHaveLength(7);
	});

	it("should contain all days as keys", () => {
		DAYS_OF_WEEK.forEach((day) => {
			expect(day in DAY_LABELS).toBe(true);
		});
	});

	it("should map MONDAY to Segunda", () => {
		expect(DAY_LABELS.MONDAY).toBe("Segunda");
	});

	it("should map TUESDAY to Terça", () => {
		expect(DAY_LABELS.TUESDAY).toBe("Terça");
	});

	it("should map WEDNESDAY to Quarta", () => {
		expect(DAY_LABELS.WEDNESDAY).toBe("Quarta");
	});

	it("should map THURSDAY to Quinta", () => {
		expect(DAY_LABELS.THURSDAY).toBe("Quinta");
	});

	it("should map FRIDAY to Sexta", () => {
		expect(DAY_LABELS.FRIDAY).toBe("Sexta");
	});

	it("should map SATURDAY to Sábado", () => {
		expect(DAY_LABELS.SATURDAY).toBe("Sábado");
	});

	it("should map SUNDAY to Domingo", () => {
		expect(DAY_LABELS.SUNDAY).toBe("Domingo");
	});

	it("should have Portuguese labels with accents", () => {
		expect(DAY_LABELS.TUESDAY).toContain("ç");
		expect(DAY_LABELS.WEDNESDAY).toContain("a");
		expect(DAY_LABELS.SATURDAY).toContain("á");
	});

	it("should not have empty labels", () => {
		Object.values(DAY_LABELS).forEach((label) => {
			expect(label).toBeTruthy();
			expect(label.length).toBeGreaterThan(0);
		});
	});
});

describe("DayOfWeek type compatibility", () => {
	it("should allow valid day values", () => {
		const day1: "MONDAY" = "MONDAY";
		const day2: "FRIDAY" = "FRIDAY";
		const day3: "SUNDAY" = "SUNDAY";

		expect(DAYS_OF_WEEK).toContain(day1);
		expect(DAYS_OF_WEEK).toContain(day2);
		expect(DAYS_OF_WEEK).toContain(day3);
	});

	it("should allow accessing labels with any day", () => {
		DAYS_OF_WEEK.forEach((day) => {
			const label = DAY_LABELS[day];
			expect(label).toBeDefined();
			expect(typeof label).toBe("string");
		});
	});
});
