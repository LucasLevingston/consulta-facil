import { describe, expect, it } from "vitest";
import { emailSchema } from "./email.schema";

describe("emailSchema", () => {
	it("should parse valid email", () => {
		const result = emailSchema.safeParse({ email: "user@example.com" });
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.email).toBe("user@example.com");
		}
	});

	it("should parse valid email with subdomain", () => {
		const result = emailSchema.safeParse({ email: "user@mail.example.com" });
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.email).toBe("user@mail.example.com");
		}
	});

	it("should reject invalid email without domain", () => {
		const result = emailSchema.safeParse({ email: "user@" });
		expect(result.success).toBe(false);
	});

	it("should reject invalid email without at symbol", () => {
		const result = emailSchema.safeParse({ email: "userexample.com" });
		expect(result.success).toBe(false);
	});

	it("should reject empty email string", () => {
		const result = emailSchema.safeParse({ email: "" });
		expect(result.success).toBe(false);
	});

	it("should reject missing email field", () => {
		const result = emailSchema.safeParse({});
		expect(result.success).toBe(false);
	});

	it("should reject null email value", () => {
		const result = emailSchema.safeParse({ email: null });
		expect(result.success).toBe(false);
	});

	it("should reject email with spaces", () => {
		const result = emailSchema.safeParse({ email: "user @example.com" });
		expect(result.success).toBe(false);
	});

	it("should accept extra properties (Zod allows extra fields by default)", () => {
		const result = emailSchema.safeParse({
			email: "user@example.com",
			name: "John",
		});
		expect(result.success).toBe(true);
	});
});
