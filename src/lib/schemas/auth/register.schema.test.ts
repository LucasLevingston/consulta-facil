import { describe, expect, it } from "vitest";
import { registerSchema } from "./register.schema";

describe("registerSchema", () => {
	// 529.982.247-25 é um CPF válido para testes
	const valid = {
		name: "João Silva",
		email: "joao@test.com",
		password: "Senha@123",
		confirmPassword: "Senha@123",
		cpf: "52998224725",
	};

	it("aceita dados válidos completos", () => {
		expect(registerSchema.safeParse(valid).success).toBe(true);
	});

	it("aceita dados sem campos opcionais", () => {
		const { cpf, ...withoutCpf } = valid;
		const result = registerSchema.safeParse({ ...withoutCpf, cpf: "" });
		expect(result.success).toBe(true);
	});

	it("rejeita nome com menos de 3 caracteres", () => {
		const result = registerSchema.safeParse({ ...valid, name: "Jo" });
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.name).toBeDefined();
	});

	it("rejeita e-mail inválido", () => {
		const result = registerSchema.safeParse({ ...valid, email: "invalido" });
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.email).toBeDefined();
	});

	it("rejeita senha com menos de 8 caracteres", () => {
		const result = registerSchema.safeParse({
			...valid,
			password: "1234567",
			confirmPassword: "1234567",
		});
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.password).toBeDefined();
	});

	it("rejeita senhas diferentes", () => {
		const result = registerSchema.safeParse({
			...valid,
			password: "Senha@123",
			confirmPassword: "SenhaDiferente@123",
		});
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.confirmPassword).toBeDefined();
	});

	it("rejeita CPF com menos de 11 dígitos", () => {
		const result = registerSchema.safeParse({ ...valid, cpf: "1234567890" });
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.cpf).toBeDefined();
	});

	it("rejeita CPF com letras", () => {
		const result = registerSchema.safeParse({ ...valid, cpf: "1234567890a" });
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.cpf).toBeDefined();
	});

	it("rejeita CPF com dígitos verificadores inválidos", () => {
		const result = registerSchema.safeParse({ ...valid, cpf: "12345678901" });
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.cpf).toBeDefined();
	});

	it("rejeita CPF com todos os dígitos iguais", () => {
		const result = registerSchema.safeParse({ ...valid, cpf: "11111111111" });
		expect(result.success).toBe(false);
		expect(result.error?.flatten().fieldErrors.cpf).toBeDefined();
	});

	it("aceita phone, birthDate e gender como opcionais", () => {
		const result = registerSchema.safeParse({
			...valid,
			phone: "11999990000",
			birthDate: "1990-01-01",
			gender: "MALE",
		});
		expect(result.success).toBe(true);
	});

	it("rejeita telefone com formato inválido", () => {
		const result = registerSchema.safeParse({
			...valid,
			phone: "abc",
		});
		expect(result.success).toBe(false);
	});
});
