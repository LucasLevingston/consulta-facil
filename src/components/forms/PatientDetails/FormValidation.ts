import { z } from "zod";

const PHONE_MESSAGE = "Telefone deve ter 10 ou 11 dígitos";

function hasPhoneDigits(value: string): boolean {
	const digits = value.replace(/\D/g, "").length;
	return digits >= 10 && digits <= 11;
}

export const PatientFormValidation = z.object({
	name: z
		.string()
		.min(2, "Nome deve ter pelo menos 2 caracteres")
		.max(50, "Nome deve ter no máximo 50 caracteres"),
	email: z.string().email("Endereço de e-mail inválido"),
	phone: z
		.string()
		.min(1, "Telefone é obrigatório")
		.refine(hasPhoneDigits, PHONE_MESSAGE),
	birthDate: z.date("Informe a data de nascimento"),
	// Empty means "not informed": nothing is pre-selected nor saved.
	gender: z.enum(["", "MALE", "FEMALE", "OTHER"], {
		error: "Selecione um gênero válido",
	}),
	address: z
		.string()
		.min(5, "Endereço deve ter pelo menos 5 caracteres")
		.max(500, "Endereço deve ter no máximo 500 caracteres"),
	occupation: z
		.string()
		.min(2, "Ocupação deve ter pelo menos 2 caracteres")
		.max(500, "Ocupação deve ter no máximo 500 caracteres"),
	emergencyContactName: z
		.string()
		.min(2, "Nome deve ter pelo menos 2 caracteres")
		.max(50, "Nome deve ter no máximo 50 caracteres"),
	emergencyContactNumber: z
		.string()
		.min(1, "Telefone do contato de emergência é obrigatório")
		.refine(hasPhoneDigits, PHONE_MESSAGE),
	allergies: z.string(),
	currentMedication: z.string(),
	familyMedicalHistory: z.string(),
	pastMedicalHistory: z.string(),
	identificationDocumentType: z.string(),
	cpf: z
		.string()
		.transform((val) => val.replace(/\D/g, ""))
		.pipe(z.string().regex(/^\d{11}$/, "CPF deve conter 11 dígitos")),
	identificationDocument: z.custom<File[]>().optional(),
	imageProfile: z.custom<File[]>().optional(),
	treatmentConsent: z.boolean(),
	disclosureConsent: z.boolean(),
	privacyConsent: z.boolean(),
});
