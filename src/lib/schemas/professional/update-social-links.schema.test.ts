import { describe, expect, it } from "vitest";
import { updateSocialLinksSchema } from "./update-social-links.schema";

describe("updateSocialLinksSchema", () => {
	it("should parse empty object", () => {
		const result = updateSocialLinksSchema.safeParse({});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.instagramUrl).toBeUndefined();
			expect(result.data.linkedinUrl).toBeUndefined();
			expect(result.data.websiteUrl).toBeUndefined();
			expect(result.data.facebookUrl).toBeUndefined();
		}
	});

	it("should parse valid https URL", () => {
		const result = updateSocialLinksSchema.safeParse({
			instagramUrl: "https://instagram.com/username",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.instagramUrl).toBe("https://instagram.com/username");
		}
	});

	it("should parse valid http URL", () => {
		const result = updateSocialLinksSchema.safeParse({
			linkedinUrl: "http://linkedin.com/in/username",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.linkedinUrl).toBe("http://linkedin.com/in/username");
		}
	});

	it("should parse all social links", () => {
		const result = updateSocialLinksSchema.safeParse({
			instagramUrl: "https://instagram.com/user",
			linkedinUrl: "https://linkedin.com/in/user",
			websiteUrl: "https://example.com",
			facebookUrl: "https://facebook.com/user",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.instagramUrl).toBe("https://instagram.com/user");
			expect(result.data.linkedinUrl).toBe("https://linkedin.com/in/user");
			expect(result.data.websiteUrl).toBe("https://example.com");
			expect(result.data.facebookUrl).toBe("https://facebook.com/user");
		}
	});

	it("should accept null URL", () => {
		const result = updateSocialLinksSchema.safeParse({
			instagramUrl: null,
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.instagramUrl).toBeNull();
		}
	});

	it("should accept empty string URL", () => {
		const result = updateSocialLinksSchema.safeParse({
			linkedinUrl: "",
		});

		expect(result.success).toBe(true);
	});

	it("should reject URL without http or https", () => {
		const result = updateSocialLinksSchema.safeParse({
			instagramUrl: "instagram.com/user",
		});

		expect(result.success).toBe(false);
	});

	it("should reject URL with ftp protocol", () => {
		const result = updateSocialLinksSchema.safeParse({
			websiteUrl: "ftp://example.com",
		});

		expect(result.success).toBe(false);
	});

	it("should reject partial http URL", () => {
		const result = updateSocialLinksSchema.safeParse({
			linkedinUrl: "http",
		});

		expect(result.success).toBe(false);
	});

	it("should accept URL with complex path", () => {
		const result = updateSocialLinksSchema.safeParse({
			linkedinUrl: "https://linkedin.com/in/username/detail?param=value",
		});

		expect(result.success).toBe(true);
	});

	it("should accept URL with port", () => {
		const result = updateSocialLinksSchema.safeParse({
			websiteUrl: "https://example.com:8080/path",
		});

		expect(result.success).toBe(true);
	});

	it("should reject non-string URL", () => {
		const result = updateSocialLinksSchema.safeParse({
			instagramUrl: 123,
		});

		expect(result.success).toBe(false);
	});

	it("should reject array URL", () => {
		const result = updateSocialLinksSchema.safeParse({
			linkedinUrl: ["https://linkedin.com"],
		});

		expect(result.success).toBe(false);
	});

	it("should accept URL with trailing slash", () => {
		const result = updateSocialLinksSchema.safeParse({
			facebookUrl: "https://facebook.com/user/",
		});

		expect(result.success).toBe(true);
	});

	it("should accept multiple social links with mixed null values", () => {
		const result = updateSocialLinksSchema.safeParse({
			instagramUrl: "https://instagram.com/user",
			linkedinUrl: null,
			websiteUrl: "https://example.com",
			facebookUrl: null,
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.instagramUrl).toBe("https://instagram.com/user");
			expect(result.data.linkedinUrl).toBeNull();
			expect(result.data.websiteUrl).toBe("https://example.com");
			expect(result.data.facebookUrl).toBeNull();
		}
	});
});
