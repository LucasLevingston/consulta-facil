import { describe, expect, it } from "vitest";
import { getBmiLabel } from "./bmi.service";

describe("bmi.service", () => {
	describe("getBmiLabel", () => {
		describe("boundary conditions", () => {
			it("retorna 'Abaixo do peso' para BMI < 18.5", () => {
				expect(getBmiLabel(18.4)).toBe("Abaixo do peso");
				expect(getBmiLabel(17.0)).toBe("Abaixo do peso");
				expect(getBmiLabel(10.0)).toBe("Abaixo do peso");
			});

			it("retorna 'Abaixo do peso' para BMI muito baixo", () => {
				expect(getBmiLabel(1.0)).toBe("Abaixo do peso");
				expect(getBmiLabel(0.1)).toBe("Abaixo do peso");
			});

			it("retorna 'Normal' exatamente em 18.5 (limite inferior)", () => {
				expect(getBmiLabel(18.5)).toBe("Normal");
			});

			it("retorna 'Normal' para BMI entre 18.5 e 25", () => {
				expect(getBmiLabel(21.0)).toBe("Normal");
				expect(getBmiLabel(22.5)).toBe("Normal");
				expect(getBmiLabel(24.9)).toBe("Normal");
			});

			it("retorna 'Normal' exatamente em 24.9 (antes de 25)", () => {
				expect(getBmiLabel(24.9)).toBe("Normal");
			});

			it("retorna 'Sobrepeso' exatamente em 25 (limite inferior)", () => {
				expect(getBmiLabel(25.0)).toBe("Sobrepeso");
			});

			it("retorna 'Sobrepeso' para BMI entre 25 e 30", () => {
				expect(getBmiLabel(25.1)).toBe("Sobrepeso");
				expect(getBmiLabel(27.5)).toBe("Sobrepeso");
				expect(getBmiLabel(29.9)).toBe("Sobrepeso");
			});

			it("retorna 'Sobrepeso' exatamente em 29.9 (antes de 30)", () => {
				expect(getBmiLabel(29.9)).toBe("Sobrepeso");
			});

			it("retorna 'Obesidade' exatamente em 30 (limite inferior)", () => {
				expect(getBmiLabel(30.0)).toBe("Obesidade");
			});

			it("retorna 'Obesidade' para BMI > 30", () => {
				expect(getBmiLabel(30.1)).toBe("Obesidade");
				expect(getBmiLabel(35.0)).toBe("Obesidade");
				expect(getBmiLabel(40.0)).toBe("Obesidade");
			});

			it("retorna 'Obesidade' para BMI muito alto", () => {
				expect(getBmiLabel(50.0)).toBe("Obesidade");
				expect(getBmiLabel(100.0)).toBe("Obesidade");
			});
		});

		describe("edge cases", () => {
			it("retorna 'Abaixo do peso' para BMI zero", () => {
				expect(getBmiLabel(0)).toBe("Abaixo do peso");
			});

			it("retorna 'Abaixo do peso' para BMI negativo", () => {
				expect(getBmiLabel(-5)).toBe("Abaixo do peso");
				expect(getBmiLabel(-100)).toBe("Abaixo do peso");
			});

			it("retorna 'Obesidade' para BMI muito grande", () => {
				expect(getBmiLabel(999.9)).toBe("Obesidade");
				expect(getBmiLabel(1000)).toBe("Obesidade");
			});

			it("funciona com números decimais com muitas casas", () => {
				expect(getBmiLabel(18.49999)).toBe("Abaixo do peso");
				expect(getBmiLabel(18.50001)).toBe("Normal");
				expect(getBmiLabel(24.99999)).toBe("Normal");
				expect(getBmiLabel(25.00001)).toBe("Sobrepeso");
				expect(getBmiLabel(29.99999)).toBe("Sobrepeso");
				expect(getBmiLabel(30.00001)).toBe("Obesidade");
			});

			it("funciona com números inteiros", () => {
				expect(getBmiLabel(18)).toBe("Abaixo do peso");
				expect(getBmiLabel(22)).toBe("Normal");
				expect(getBmiLabel(28)).toBe("Sobrepeso");
				expect(getBmiLabel(35)).toBe("Obesidade");
			});
		});

		describe("realistic BMI values", () => {
			it("retorna 'Normal' para BMI típico de pessoa saudável", () => {
				expect(getBmiLabel(21.5)).toBe("Normal");
			});

			it("retorna 'Sobrepeso' para BMI típico de sobrepeso", () => {
				expect(getBmiLabel(27.5)).toBe("Sobrepeso");
			});

			it("retorna 'Obesidade' para BMI típico de obesidade", () => {
				expect(getBmiLabel(32.0)).toBe("Obesidade");
			});

			it("retorna 'Abaixo do peso' para BMI típico de magreza", () => {
				expect(getBmiLabel(16.5)).toBe("Abaixo do peso");
			});
		});
	});
});
