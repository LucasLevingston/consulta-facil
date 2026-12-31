import { describe, expect, it } from "vitest";
import { z } from "zod";
import "./pt-br";
import { updateBillingSettingsSchema } from "@/lib/schemas/billing/billing-settings.schema";
import { professionalEducationSchema } from "@/lib/schemas/professional/professional-education.schema";

describe("mensagens de erro do Zod em pt-BR", () => {
	it("traduz restrições sem mensagem explícita", () => {
		const result = z.string().min(5).safeParse("abc");
		expect(result.success).toBe(false);
		expect(result.error?.issues[0]?.message).toBe(
			"Muito pequeno: esperado que string tivesse >=5 caracteres",
		);
	});

	it("usa a mensagem em pt-BR do schema de formação", () => {
		const result = professionalEducationSchema.safeParse({
			degree: "Graduação",
			institution: "UEPB",
			graduationYear: 1800,
		});
		expect(result.success).toBe(false);
		expect(result.error?.issues[0]?.message).toBe(
			"Ano inválido: informe entre 1900 e 2100",
		);
	});

	it("usa a mensagem em pt-BR do schema de faturamento", () => {
		const result = updateBillingSettingsSchema.safeParse({
			defaultCurrency: "BRLX",
		});
		expect(result.success).toBe(false);
		expect(result.error?.issues[0]?.message).toBe(
			"Informe a moeda com 3 letras (ex.: BRL)",
		);
	});
});
