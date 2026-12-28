import { z } from "zod";

export const createClinicSchema = z.object({
	name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
	description: z.string().optional(),
	phone: z
		.string()
		.regex(/^\+?[\d\s\-().]{10,20}$/, "Telefone inválido")
		.or(z.literal(""))
		.optional(),
	address: z.string().optional(),
	city: z.string().optional(),
	state: z.string().optional(),
	zipCode: z
		.string()
		.regex(/^\d{5}-?\d{3}$/, "CEP inválido")
		.or(z.literal(""))
		.optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
	imageUrl: z.string().optional(),
});

export type CreateClinicInput = z.infer<typeof createClinicSchema>;
