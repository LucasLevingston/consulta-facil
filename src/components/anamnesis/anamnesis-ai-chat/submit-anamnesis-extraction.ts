import { toast } from "sonner";
import { api } from "@/config/api";
import type { AnamnesisInput } from "@/lib/schemas/anamnesis/anamnesis.schema";
import type { AnamnesisMessage } from "@/lib/types/ai";
import { toApiMessages } from "./to-api-messages";

/** Extracts the anamnesis from the chat and saves it. Failures are shown as toasts; nothing is thrown. */
export async function submitAnamnesisExtraction(
	messages: AnamnesisMessage[],
	onSave: (data: AnamnesisInput) => Promise<void>,
	onClose: () => void,
): Promise<void> {
	let extracted: AnamnesisInput | undefined;
	try {
		const response = await api.post<AnamnesisInput>("/ai/anamnesis/extract", {
			messages: toApiMessages(messages),
		});
		extracted = response.data;
	} catch {
		toast.error("Não foi possível extrair a anamnese. Tente novamente.");
		return;
	}

	if (!extracted?.chiefComplaint?.trim()) {
		toast.error(
			"Informe o motivo da consulta na conversa antes de salvar a anamnese.",
		);
		return;
	}

	try {
		await onSave(extracted);
		onClose();
	} catch {
		toast.error("Erro ao salvar anamnese.");
	}
}
