import { z } from "zod";
import { parseBrlAmount } from "./parse-brl-amount";
import { isAcceptableBirthDate } from "./walk-in-birth-date";
import { isValidCpf } from "./walk-in-cpf";

export const walkInPaymentStatusSchema = z.enum([
	"UNPAID",
	"PENDING_PAYMENT",
	"PAID",
	"REFUNDED",
	"FREE",
]);

export const walkInPaymentMethodSchema = z.enum([
	"CASH",
	"PIX",
	"CARD",
	"HEALTH_PLAN",
	"OTHER",
]);

export const walkInFormSchema = z
	.object({
		patientName: z.string().trim().min(2, "Informe o nome do paciente"),
		patientCpf: z.string().refine(isValidCpf, "CPF inválido"),
		patientPhone: z.string().optional(),
		patientBirthDate: z
			.string()
			.refine(isAcceptableBirthDate, "Data de nascimento inválida"),
		professionalId: z.string().min(1, "Escolha o profissional"),
		performedAt: z
			.string()
			.min(1, "Informe data e hora")
			.refine((v) => new Date(v).getTime() <= Date.now(), {
				message: "O atendimento não pode estar no futuro",
			}),
		reason: z.string().optional(),
		paymentStatus: walkInPaymentStatusSchema,
		paymentAmount: z.string().optional(),
		paymentMethod: z
			.union([walkInPaymentMethodSchema, z.literal("")])
			.optional(),
	})
	.superRefine((values, ctx) => {
		if (values.paymentStatus === "FREE") return;
		const amount = parseBrlAmount(values.paymentAmount ?? "");
		if (!values.paymentAmount || Number.isNaN(amount) || amount <= 0) {
			ctx.addIssue({
				code: "custom",
				path: ["paymentAmount"],
				message: "Informe o valor cobrado",
			});
		}
	});

export type WalkInFormInput = z.input<typeof walkInFormSchema>;
export type WalkInFormValues = z.output<typeof walkInFormSchema>;

export const walkInResponseSchema = z.object({
	id: z.string(),
	patientName: z.string().nullable().optional(),
	professionalName: z.string().nullable().optional(),
	performedAt: z.string(),
	paymentStatus: walkInPaymentStatusSchema,
});

export type WalkInResponse = z.infer<typeof walkInResponseSchema>;
