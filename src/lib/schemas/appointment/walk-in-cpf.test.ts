import { describe, expect, it } from "vitest";
import { isValidCpf } from "./walk-in-cpf";

describe("isValidCpf", () => {
	it("aceita CPF com dígitos verificadores corretos, com ou sem máscara", () => {
		expect(isValidCpf("529.982.247-25")).toBe(true);
		expect(isValidCpf("52998224725")).toBe(true);
	});

	it("recusa sequências repetidas e dígitos errados", () => {
		expect(isValidCpf("111.111.111-11")).toBe(false);
		expect(isValidCpf("529.982.247-26")).toBe(false);
		expect(isValidCpf("123")).toBe(false);
	});
});
