import { describe, expect, it } from "vitest";
import { appointmentModalitySchema } from "./appointment-modality.schema";

describe("appointmentModalitySchema", () => {
	it("should parse valid IN_PERSON modality", () => {
		const result = appointmentModalitySchema.safeParse("IN_PERSON");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("IN_PERSON");
		}
	});

	it("should parse valid ONLINE modality", () => {
		const result = appointmentModalitySchema.safeParse("ONLINE");
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data).toBe("ONLINE");
		}
	});

	it("should reject invalid modality value", () => {
		const result = appointmentModalitySchema.safeParse("HYBRID");
		expect(result.success).toBe(false);
	});

	it("should reject empty string", () => {
		const result = appointmentModalitySchema.safeParse("");
		expect(result.success).toBe(false);
	});

	it("should reject null value", () => {
		const result = appointmentModalitySchema.safeParse(null);
		expect(result.success).toBe(false);
	});

	it("should reject undefined value", () => {
		const result = appointmentModalitySchema.safeParse(undefined);
		expect(result.success).toBe(false);
	});

	it("should be case-sensitive", () => {
		const result = appointmentModalitySchema.safeParse("in_person");
		expect(result.success).toBe(false);
	});
});
