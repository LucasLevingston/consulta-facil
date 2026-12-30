import type { EmergencyContactInput } from "@/features/patients";
import type { ContactItem } from "./EmergencyContactDialog.types";

export function toFormValues(
	editing: ContactItem | undefined,
): EmergencyContactInput {
	return {
		name: editing?.name ?? "",
		phone: editing?.phone ?? "",
		email: editing?.email ?? "",
		relationship: editing?.relationship,
	};
}
