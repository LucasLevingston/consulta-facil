import type { AnamnesisInput } from "@/features/appointments";

const FIELDS = [
	"chiefComplaint",
	"currentMedications",
	"allergies",
	"medicalHistory",
	"familyHistory",
	"observations",
] as const satisfies readonly (keyof AnamnesisInput)[];

/** Keeps each stored field unless the extracted value has text for it. */
export function mergeAnamnesis(
	stored: Partial<AnamnesisInput> | null | undefined,
	extracted: AnamnesisInput,
): AnamnesisInput {
	const merged: AnamnesisInput = {};
	for (const field of FIELDS) {
		const incoming = extracted[field] ?? "";
		merged[field] = incoming.trim() ? incoming : (stored?.[field] ?? "");
	}
	return merged;
}
