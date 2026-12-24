import { describe, expect, it } from "vitest";
import {
	degreeTypeOptions,
	professionalEducationSchema,
} from "./professional-education.schema";

describe("professionalEducationSchema", () => {
	it("should parse valid education with required fields only", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "GRADUATION",
			institution: "University of São Paulo",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.degree).toBe("GRADUATION");
			expect(result.data.institution).toBe("University of São Paulo");
			expect(result.data.fieldOfStudy).toBeUndefined();
			expect(result.data.graduationYear).toBeUndefined();
		}
	});

	it("should parse valid education with all fields", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "MASTER",
			institution: "USP",
			fieldOfStudy: "Medical Science",
			graduationYear: 2020,
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.degree).toBe("MASTER");
			expect(result.data.institution).toBe("USP");
			expect(result.data.fieldOfStudy).toBe("Medical Science");
			expect(result.data.graduationYear).toBe(2020);
		}
	});

	it("should reject empty degree", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "",
			institution: "University",
		});

		expect(result.success).toBe(false);
	});

	it("should reject empty institution", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "SPECIALIZATION",
			institution: "",
		});

		expect(result.success).toBe(false);
	});

	it("should reject missing degree field", () => {
		const result = professionalEducationSchema.safeParse({
			institution: "University",
		});

		expect(result.success).toBe(false);
	});

	it("should reject missing institution field", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "PHD",
		});

		expect(result.success).toBe(false);
	});

	it("should accept null fieldOfStudy", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "OTHER",
			institution: "Institute",
			fieldOfStudy: null,
		});

		expect(result.success).toBe(true);
	});

	it("should accept null graduationYear", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "GRADUATION",
			institution: "University",
			graduationYear: null,
		});

		expect(result.success).toBe(true);
	});

	it("should reject graduationYear before 1900", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "GRADUATION",
			institution: "University",
			graduationYear: 1899,
		});

		expect(result.success).toBe(false);
	});

	it("should reject graduationYear after 2100", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "GRADUATION",
			institution: "University",
			graduationYear: 2101,
		});

		expect(result.success).toBe(false);
	});

	it("should accept graduationYear 1900", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "GRADUATION",
			institution: "University",
			graduationYear: 1900,
		});

		expect(result.success).toBe(true);
	});

	it("should accept graduationYear 2100", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "GRADUATION",
			institution: "University",
			graduationYear: 2100,
		});

		expect(result.success).toBe(true);
	});

	it("should accept decimal graduationYear (Zod number type allows decimals)", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "GRADUATION",
			institution: "University",
			graduationYear: 2020.5,
		});

		expect(result.success).toBe(true);
	});

	it("degreeTypeOptions should contain all degree types", () => {
		expect(degreeTypeOptions).toHaveLength(5);
		expect(degreeTypeOptions[0].value).toBe("GRADUATION");
		expect(degreeTypeOptions[1].value).toBe("SPECIALIZATION");
		expect(degreeTypeOptions[2].value).toBe("MASTER");
		expect(degreeTypeOptions[3].value).toBe("PHD");
		expect(degreeTypeOptions[4].value).toBe("OTHER");
	});
});
