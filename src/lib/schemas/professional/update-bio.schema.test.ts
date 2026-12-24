import { describe, expect, it } from "vitest";
import { updateBioSchema } from "./update-bio.schema";

describe("updateBioSchema", () => {
	it("should parse empty object", () => {
		const result = updateBioSchema.safeParse({});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.bio).toBeUndefined();
		}
	});

	it("should parse valid bio string", () => {
		const result = updateBioSchema.safeParse({
			bio: "I am a licensed physician with 10 years of experience",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.bio).toBe(
				"I am a licensed physician with 10 years of experience",
			);
		}
	});

	it("should parse empty string bio", () => {
		const result = updateBioSchema.safeParse({
			bio: "",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.bio).toBe("");
		}
	});

	it("should parse null bio", () => {
		const result = updateBioSchema.safeParse({
			bio: null,
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.bio).toBeNull();
		}
	});

	it("should accept bio with exactly 1000 characters", () => {
		const bioWith1000Chars = "a".repeat(1000);
		const result = updateBioSchema.safeParse({
			bio: bioWith1000Chars,
		});

		expect(result.success).toBe(true);
	});

	it("should reject bio with more than 1000 characters", () => {
		const bioWith1001Chars = "a".repeat(1001);
		const result = updateBioSchema.safeParse({
			bio: bioWith1001Chars,
		});

		expect(result.success).toBe(false);
	});

	it("should accept bio with special characters", () => {
		const result = updateBioSchema.safeParse({
			bio: "Médico especialista em cardiologia - CRM: 123456 - Fone: (11) 9999-9999",
		});

		expect(result.success).toBe(true);
	});

	it("should accept bio with line breaks", () => {
		const result = updateBioSchema.safeParse({
			bio: "Line 1\nLine 2\nLine 3",
		});

		expect(result.success).toBe(true);
	});

	it("should accept bio with unicode characters", () => {
		const result = updateBioSchema.safeParse({
			bio: "Especialista em Clínica Geral 🏥 - Atendimento Online",
		});

		expect(result.success).toBe(true);
	});

	it("should reject non-string bio", () => {
		const result = updateBioSchema.safeParse({
			bio: 12345,
		});

		expect(result.success).toBe(false);
	});

	it("should reject array bio", () => {
		const result = updateBioSchema.safeParse({
			bio: ["bio1", "bio2"],
		});

		expect(result.success).toBe(false);
	});

	it("should reject object bio", () => {
		const result = updateBioSchema.safeParse({
			bio: { text: "bio" },
		});

		expect(result.success).toBe(false);
	});
});
