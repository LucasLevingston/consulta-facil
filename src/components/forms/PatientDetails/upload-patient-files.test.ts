import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));
vi.mock("@/features/patients", () => ({
	patientsRepository: { uploadDocument: vi.fn() },
}));
vi.mock("@/lib/api/users/avatar.api", () => ({
	avatarApi: { upload: vi.fn() },
}));

import { toast } from "sonner";
import { patientsRepository } from "@/features/patients";
import { avatarApi } from "@/lib/api/users/avatar.api";
import { uploadPatientFiles } from "./upload-patient-files";

const photo = new File(["p"], "foto.png", { type: "image/png" });
const doc = new File(["d"], "cnh.png", { type: "image/png" });

describe("uploadPatientFiles", () => {
	beforeEach(() => vi.clearAllMocks());

	it("sends nothing when no file was picked", async () => {
		await uploadPatientFiles({ identificationDocumentType: "" });
		expect(avatarApi.upload).not.toHaveBeenCalled();
		expect(patientsRepository.uploadDocument).not.toHaveBeenCalled();
	});

	it("sends the photo and the document with its API type", async () => {
		const photoSent = await uploadPatientFiles({
			imageProfile: [photo],
			identificationDocument: [doc],
			identificationDocumentType: "Carteira de Motorista",
		});
		expect(photoSent).toBe(true);
		expect(avatarApi.upload).toHaveBeenCalledWith(photo);
		expect(patientsRepository.uploadDocument).toHaveBeenCalledWith(
			doc,
			"CNH",
			"Carteira de Motorista",
		);
	});

	it("reports each failure with the API message and does not throw", async () => {
		const unavailable = {
			response: { data: { message: "armazenamento não configurado" } },
		};
		vi.mocked(avatarApi.upload).mockRejectedValueOnce(unavailable);
		vi.mocked(patientsRepository.uploadDocument).mockRejectedValueOnce(
			new Error("network"),
		);
		const photoSent = await uploadPatientFiles({
			imageProfile: [photo],
			identificationDocument: [doc],
			identificationDocumentType: "",
		});
		expect(photoSent).toBe(false);
		expect(toast.error).toHaveBeenCalledWith(
			"Foto de perfil não enviada. armazenamento não configurado",
		);
		expect(toast.error).toHaveBeenCalledWith(
			"Documento não enviado. Tente de novo nas configurações.",
		);
	});
});
