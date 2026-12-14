import { describe, expect, it } from "vitest";
import { createDependentSchema } from "./create-dependent.schema";

describe("createDependentSchema", () => {
	it("accepts valid data", () => {
		const result = createDependentSchema.safeParse({
			name: "Child Name",
			relationship: "CHILD",
		});
		expect(result.success).toBe(true);
	});
	it("accepts empty string cpf (alternative to optional)", () => {
		const result = createDependentSchema.safeParse({
			name: "Child Name",
			relationship: "SPOUSE",
			cpf: "",
		});
		expect(result.success).toBe(true);
	});
	it("aceita CPF válido com dígitos verificadores corretos", () => {
		// 529.982.247-25 é um CPF válido para testes
		const result = createDependentSchema.safeParse({
			name: "Child Name",
			relationship: "PARENT",
			cpf: "529.982.247-25",
		});
		expect(result.success).toBe(true);
	});
	it("rejeita CPF com dígitos verificadores incorretos", () => {
		expect(
			createDependentSchema.safeParse({
				name: "Child Name",
				relationship: "CHILD",
				cpf: "123.456.789-00",
			}).success,
		).toBe(false);
	});
	it("rejects name too short (min 2)", () => {
		expect(
			createDependentSchema.safeParse({ name: "A", relationship: "CHILD" })
				.success,
		).toBe(false);
	});
	it("rejects invalid cpf format", () => {
		expect(
			createDependentSchema.safeParse({
				name: "Child Name",
				relationship: "CHILD",
				cpf: "12345678900",
			}).success,
		).toBe(false);
	});
	it("rejects missing relationship", () => {
		expect(
			createDependentSchema.safeParse({ name: "Child Name" }).success,
		).toBe(false);
	});
	it("rejects invalid relationship value", () => {
		expect(
			createDependentSchema.safeParse({
				name: "Child Name",
				relationship: "FRIEND",
			}).success,
		).toBe(false);
	});
});
