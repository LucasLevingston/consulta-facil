import { describe, expect, it } from "vitest";
import { bloodTypeSchema, medicalRecordSchema } from "./medical-record.schema";

describe("bloodTypeSchema", () => {
	it("should parse valid positive blood types", () => {
		const types = ["A_POSITIVE", "B_POSITIVE", "AB_POSITIVE", "O_POSITIVE"];
		types.forEach((type) => {
			const result = bloodTypeSchema.safeParse(type);
			expect(result.success).toBe(true);
			if (result.success) {
				expect(result.data).toBe(type);
			}
		});
	});

	it("should parse valid negative blood types", () => {
		const types = ["A_NEGATIVE", "B_NEGATIVE", "AB_NEGATIVE", "O_NEGATIVE"];
		types.forEach((type) => {
			const result = bloodTypeSchema.safeParse(type);
			expect(result.success).toBe(true);
			if (result.success) {
				expect(result.data).toBe(type);
			}
		});
	});

	it("should reject invalid blood type", () => {
		const result = bloodTypeSchema.safeParse("C_POSITIVE");
		expect(result.success).toBe(false);
	});

	it("should reject empty string", () => {
		const result = bloodTypeSchema.safeParse("");
		expect(result.success).toBe(false);
	});
});

describe("medicalRecordSchema", () => {
	it("should parse empty medical record", () => {
		const result = medicalRecordSchema.safeParse({});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toEqual({});
		}
	});

	it("should parse complete medical record", () => {
		const data = {
			id: "mr-1",
			allergies: "Penicillin",
			currentMedication: "Aspirin",
			familyMedicalHistory: "Diabetes",
			pastMedicalHistory: "Broken arm in 2020",
			privacyConsent: true,
			treatmentConsent: true,
			disclosureConsent: false,
			bloodType: "O_POSITIVE" as const,
			height: 180,
			weight: 75,
			createdAt: "2026-01-01T00:00:00Z",
			updatedAt: "2026-06-01T00:00:00Z",
		};
		const result = medicalRecordSchema.safeParse(data);
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.id).toBe("mr-1");
			expect(result.data.bloodType).toBe("O_POSITIVE");
			expect(result.data.height).toBe(180);
			expect(result.data.weight).toBe(75);
		}
	});

	it("should parse medical record with nullable fields", () => {
		const data = {
			id: "mr-2",
			allergies: null,
			currentMedication: null,
			familyMedicalHistory: null,
			pastMedicalHistory: null,
			privacyConsent: null,
			treatmentConsent: null,
			disclosureConsent: null,
			bloodType: null,
			height: null,
			weight: null,
		};
		const result = medicalRecordSchema.safeParse(data);
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.allergies).toBeNull();
			expect(result.data.bloodType).toBeNull();
		}
	});

	it("should parse medical record with partial data", () => {
		const data = {
			id: "mr-3",
			allergies: "Shellfish",
			bloodType: "A_NEGATIVE" as const,
			height: 165,
		};
		const result = medicalRecordSchema.safeParse(data);
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.allergies).toBe("Shellfish");
			expect(result.data.bloodType).toBe("A_NEGATIVE");
			expect(result.data.height).toBe(165);
		}
	});

	it("should accept valid blood type enum values", () => {
		const result = medicalRecordSchema.safeParse({
			bloodType: "AB_POSITIVE",
		});
		expect(result.success).toBe(true);
	});

	it("should reject invalid blood type", () => {
		const result = medicalRecordSchema.safeParse({
			bloodType: "INVALID_TYPE",
		});
		expect(result.success).toBe(false);
	});

	it("should accept numeric height and weight", () => {
		const data = {
			height: 175.5,
			weight: 72.3,
		};
		const result = medicalRecordSchema.safeParse(data);
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.height).toBe(175.5);
			expect(result.data.weight).toBe(72.3);
		}
	});

	it("should accept string dates for timestamps", () => {
		const data = {
			createdAt: "2026-01-01T00:00:00Z",
			updatedAt: "2026-06-01T00:00:00Z",
		};
		const result = medicalRecordSchema.safeParse(data);
		expect(result.success).toBe(true);
	});
});
