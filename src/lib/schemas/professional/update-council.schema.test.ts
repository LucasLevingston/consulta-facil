import { describe, expect, it } from "vitest";
import {
	councilTypeOptions,
	updateCouncilSchema,
} from "./update-council.schema";

describe("updateCouncilSchema", () => {
	it("should parse empty object", () => {
		const result = updateCouncilSchema.safeParse({});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.councilType).toBeUndefined();
			expect(result.data.councilState).toBeUndefined();
		}
	});

	it("should parse valid councilType", () => {
		const result = updateCouncilSchema.safeParse({
			councilType: "CRM",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.councilType).toBe("CRM");
		}
	});

	it("should parse valid councilState with 2 characters", () => {
		const result = updateCouncilSchema.safeParse({
			councilState: "SP",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.councilState).toBe("SP");
		}
	});

	it("should parse both councilType and councilState", () => {
		const result = updateCouncilSchema.safeParse({
			councilType: "CRO",
			councilState: "RJ",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.councilType).toBe("CRO");
			expect(result.data.councilState).toBe("RJ");
		}
	});

	it("should reject councilState longer than 2 characters", () => {
		const result = updateCouncilSchema.safeParse({
			councilState: "SPP",
		});

		expect(result.success).toBe(false);
	});

	it("should accept null councilType", () => {
		const result = updateCouncilSchema.safeParse({
			councilType: null,
		});

		expect(result.success).toBe(true);
	});

	it("should accept null councilState", () => {
		const result = updateCouncilSchema.safeParse({
			councilState: null,
		});

		expect(result.success).toBe(true);
	});

	it("should accept both null values", () => {
		const result = updateCouncilSchema.safeParse({
			councilType: null,
			councilState: null,
		});

		expect(result.success).toBe(true);
	});

	it("should parse single character councilState", () => {
		const result = updateCouncilSchema.safeParse({
			councilState: "M",
		});

		expect(result.success).toBe(true);
	});

	it("should reject extra properties", () => {
		const result = updateCouncilSchema.strip().safeParse({
			councilType: "CRP",
			extraField: "should be removed",
		});

		expect(result.success).toBe(true);
		if (result.success) {
			expect("extraField" in result.data).toBe(false);
		}
	});

	it("councilTypeOptions should contain all council types", () => {
		expect(councilTypeOptions).toHaveLength(11);
		expect(councilTypeOptions[0].value).toBe("CRM");
		expect(councilTypeOptions[1].value).toBe("CRO");
		expect(councilTypeOptions[2].value).toBe("CRP");
		expect(councilTypeOptions[3].value).toBe("CREFITO");
		expect(councilTypeOptions[4].value).toBe("CFO");
		expect(councilTypeOptions[5].value).toBe("COREN");
		expect(councilTypeOptions[6].value).toBe("CFF");
		expect(councilTypeOptions[7].value).toBe("CFN");
		expect(councilTypeOptions[8].value).toBe("CFT");
		expect(councilTypeOptions[9].value).toBe("CFFA");
		expect(councilTypeOptions[10].value).toBe("OTHER");
	});

	it("councilTypeOptions should have Portuguese labels", () => {
		const otherOption = councilTypeOptions.find((o) => o.value === "OTHER");
		expect(otherOption?.label).toBe("Outro");
	});
});
