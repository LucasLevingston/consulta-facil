import { describe, expect, it } from "vitest";
import { professionalExperienceSchema } from "./professional-experience.schema";

describe("professionalExperienceSchema", () => {
	it("should parse valid experience with all fields", () => {
		const data = {
			position: "Cardiologist",
			institution: "Hospital Central",
			startYear: 2015,
			endYear: 2020,
			description: "Specialized in cardiac care",
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.position).toBe("Cardiologist");
			expect(result.data.institution).toBe("Hospital Central");
		}
	});

	it("should parse experience without endYear", () => {
		const data = {
			position: "Current Doctor",
			institution: "Main Hospital",
			startYear: 2020,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.endYear).toBeUndefined();
		}
	});

	it("should parse experience with null endYear", () => {
		const data = {
			position: "Active Position",
			institution: "Hospital",
			startYear: 2022,
			endYear: null,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.endYear).toBeNull();
		}
	});

	it("should reject empty position", () => {
		const data = {
			position: "",
			institution: "Hospital",
			startYear: 2015,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should reject empty institution", () => {
		const data = {
			position: "Doctor",
			institution: "",
			startYear: 2015,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should reject missing position", () => {
		const data = {
			institution: "Hospital",
			startYear: 2015,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should reject missing institution", () => {
		const data = {
			position: "Doctor",
			startYear: 2015,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should reject missing startYear", () => {
		const data = {
			position: "Doctor",
			institution: "Hospital",
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should reject startYear below 1900", () => {
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: 1899,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should reject endYear below 1900", () => {
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: 2000,
			endYear: 1899,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should accept startYear of exactly 1900", () => {
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: 1900,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(true);
	});

	it("should accept current year as startYear", () => {
		const currentYear = new Date().getFullYear();
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: currentYear,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(true);
	});

	it("should parse description up to 500 characters", () => {
		const description = "x".repeat(500);
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: 2015,
			description,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(true);
	});

	it("should reject description over 500 characters", () => {
		const description = "x".repeat(501);
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: 2015,
			description,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should accept null description", () => {
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: 2015,
			description: null,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.description).toBeNull();
		}
	});

	it("should accept empty string description", () => {
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: 2015,
			description: "",
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(true);
	});

	it("should reject non-numeric year", () => {
		const data = {
			position: "Doctor",
			institution: "Hospital",
			startYear: "2015" as never,
		};
		const result = professionalExperienceSchema.safeParse(data);
		expect(result.success).toBe(false);
	});

	it("should handle multiple experience entries", () => {
		const experiences = [
			{
				position: "Junior Doctor",
				institution: "Hospital A",
				startYear: 2010,
				endYear: 2015,
			},
			{
				position: "Senior Doctor",
				institution: "Hospital B",
				startYear: 2015,
				endYear: 2020,
			},
		];
		experiences.forEach((exp) => {
			const result = professionalExperienceSchema.safeParse(exp);
			expect(result.success).toBe(true);
		});
	});
});
