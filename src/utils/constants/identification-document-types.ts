import type { DocumentType } from "@/lib/schemas/patient/patient-document.schema";

/** Registration form labels that have a specific API type; the rest are OTHER. */
export const IDENTIFICATION_DOCUMENT_TYPES: Record<string, DocumentType> = {
	"Carteira de Motorista": "CNH",
	"Carteira de Identidade Nacional": "RG",
	"Carteira de Identidade Estadual": "RG",
	"Cartão/Apólice de Seguro Médico": "INSURANCE_CARD",
};
