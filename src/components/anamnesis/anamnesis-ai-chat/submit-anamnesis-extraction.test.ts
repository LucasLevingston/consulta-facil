import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: { error: vi.fn() },
}));

vi.mock("@/config/api", () => ({
	api: { post: vi.fn() },
}));

import { toast } from "sonner";
import { api } from "@/config/api";
import { submitAnamnesisExtraction } from "./submit-anamnesis-extraction";

const mockApiPost = vi.mocked(api.post);
const MESSAGES = [{ role: "user" as const, content: "Tenho tosse" }];

describe("submitAnamnesisExtraction", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("mostra erro e não salva quando a extração falha", async () => {
		mockApiPost.mockRejectedValueOnce(new Error("502"));
		const onSave = vi.fn();
		const onClose = vi.fn();

		await submitAnamnesisExtraction(MESSAGES, onSave, onClose);

		expect(toast.error).toHaveBeenCalledWith(
			"Não foi possível extrair a anamnese. Tente novamente.",
		);
		expect(onSave).not.toHaveBeenCalled();
		expect(onClose).not.toHaveBeenCalled();
	});

	it("exige a queixa principal antes de salvar", async () => {
		mockApiPost.mockResolvedValueOnce({
			data: { allergies: "Penicilina" },
		} as never);
		const onSave = vi.fn();

		await submitAnamnesisExtraction(MESSAGES, onSave, vi.fn());

		expect(toast.error).toHaveBeenCalledWith(
			"Informe o motivo da consulta na conversa antes de salvar a anamnese.",
		);
		expect(onSave).not.toHaveBeenCalled();
	});

	it("trata queixa só com espaços como ausente", async () => {
		mockApiPost.mockResolvedValueOnce({
			data: { chiefComplaint: "   " },
		} as never);
		const onSave = vi.fn();

		await submitAnamnesisExtraction(MESSAGES, onSave, vi.fn());

		expect(onSave).not.toHaveBeenCalled();
	});

	it("não chama onClose quando onSave falha e não lança erro", async () => {
		mockApiPost.mockResolvedValueOnce({
			data: { chiefComplaint: "Tosse" },
		} as never);
		const onSave = vi.fn().mockRejectedValue(new Error("rede"));
		const onClose = vi.fn();

		await expect(
			submitAnamnesisExtraction(MESSAGES, onSave, onClose),
		).resolves.toBeUndefined();

		expect(toast.error).toHaveBeenCalledWith("Erro ao salvar anamnese.");
		expect(onClose).not.toHaveBeenCalled();
	});
});
