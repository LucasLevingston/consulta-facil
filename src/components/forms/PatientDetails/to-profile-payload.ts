import { format, isToday } from "date-fns";
import type { z } from "zod";
import { omitEmpty } from "@/utils/omit-empty";
import type { PatientFormValidation } from "./FormValidation";

/** The consent checkboxes only exist on registration: never overwrite them on edit. */
export function toProfilePayload(
	values: z.infer<typeof PatientFormValidation>,
	type: "edit" | "create",
): Record<string, unknown> {
	const {
		identificationDocument: _document,
		identificationDocumentType: _documentType,
		imageProfile: _image,
		privacyConsent,
		treatmentConsent,
		disclosureConsent,
		birthDate,
		...fields
	} = values;
	return {
		...omitEmpty(fields),
		// The date picker starts on today: that means "not informed", not a birth date.
		...(!isToday(birthDate) && {
			birthDate: format(birthDate, "yyyy-MM-dd"),
		}),
		...(type === "create" && {
			privacyConsent,
			treatmentConsent,
			disclosureConsent,
		}),
	};
}
