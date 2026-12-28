import { toast } from "sonner";
import { patientsRepository } from "@/features/patients";
import { avatarApi } from "@/lib/api/users/avatar.api";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";
import { IDENTIFICATION_DOCUMENT_TYPES } from "@/utils/constants/identification-document-types";

interface PatientFiles {
	imageProfile?: File[];
	identificationDocument?: File[];
	identificationDocumentType: string;
}

/**
 * Sends the files picked on the form. The profile is already saved, so a failed
 * upload (e.g. 503 without storage) is only reported. Resolves to true when the
 * profile photo changed.
 */
export async function uploadPatientFiles({
	imageProfile,
	identificationDocument,
	identificationDocumentType: label,
}: PatientFiles): Promise<boolean> {
	let photoSent = false;
	const photo = imageProfile?.[0];
	if (photo) {
		try {
			await avatarApi.upload(photo);
			photoSent = true;
		} catch (error) {
			const reason = getApiErrorMessage(
				error,
				"Tente de novo nas configurações.",
			);
			toast.error(`Foto de perfil não enviada. ${reason}`);
		}
	}
	const document = identificationDocument?.[0];
	if (document) {
		try {
			await patientsRepository.uploadDocument(
				document,
				IDENTIFICATION_DOCUMENT_TYPES[label] ?? "OTHER",
				label || undefined,
			);
		} catch (error) {
			const reason = getApiErrorMessage(
				error,
				"Tente de novo nas configurações.",
			);
			toast.error(`Documento não enviado. ${reason}`);
		}
	}
	return photoSent;
}
