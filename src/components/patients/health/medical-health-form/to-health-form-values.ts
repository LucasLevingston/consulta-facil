import type {
	MedicalRecord,
	UpdateMedicalRecordInput,
} from "@/features/patients";

export function toHealthFormValues(
	record: MedicalRecord,
): UpdateMedicalRecordInput {
	return {
		bloodType: record.bloodType ?? null,
		height: record.height ?? null,
		weight: record.weight ?? null,
		allergies: record.allergies ?? "",
		currentMedication: record.currentMedication ?? "",
		familyMedicalHistory: record.familyMedicalHistory ?? "",
		pastMedicalHistory: record.pastMedicalHistory ?? "",
	};
}
