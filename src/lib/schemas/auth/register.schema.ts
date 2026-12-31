import { z } from "zod";
import { validateCPF } from "../validate-cpf";

export const registerSchema = z
	.object({
		name: z
			.string()
			.trim()
			.min(3, "Nome deve ter pelo menos 3 caracteres")
			.max(150, "Nome deve ter no máximo 150 caracteres"),
		email: z.string().email("E-mail inválido"),
		password: z
			.string()
			.min(8, "Senha deve ter pelo menos 8 caracteres")
			.max(256, "Senha deve ter no máximo 256 caracteres"),
		confirmPassword: z
			.string()
			.min(8, "Senha deve ter pelo menos 8 caracteres")
			.max(256, "Senha deve ter no máximo 256 caracteres"),
		cpf: z
			.string()
			.transform((val) => val.replace(/\D/g, ""))
			.pipe(
				z
					.string()
					.refine((val) => val === "" || validateCPF(val), "CPF inválido")
					.refine(
						(val) => val === "" || /^\d{11}$/.test(val),
						"CPF deve conter 11 dígitos",
					),
			),
		phone: z
			.string()
			.regex(/^\+?[\d\s\-().]{10,20}$/, "Telefone inválido")
			.optional()
			.nullable(),
		birthDate: z.string().optional().nullable(),
		gender: z
			.enum(["MALE", "FEMALE", "OTHER"], {
				error: "Selecione um gênero válido",
			})
			.optional()
			.nullable(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "As senhas não conferem",
		path: ["confirmPassword"],
	});

export type RegisterInput = z.infer<typeof registerSchema>;
