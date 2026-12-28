import { useState } from "react";
import { toast } from "sonner";
import type { ProntuarioInput } from "@/features/appointments";
import { useProntuario } from "./use-prontuario";
import { useSaveProntuario } from "./use-save-prontuario";

const EMPTY_FORM: ProntuarioInput = {
	clinicalNotes: "",
	diagnosis: "",
	diagnosisCid: "",
	prescription: "",
	examRequests: "",
	treatmentPlan: "",
	followUpInstructions: "",
};

export function useProntuarioSection(appointmentId: string) {
	const {
		data: prontuario,
		isLoading,
		isError,
		refetch,
	} = useProntuario(appointmentId);
	const { mutateAsync: save, isPending } = useSaveProntuario(appointmentId);
	const [editing, setEditing] = useState(false);
	const [form, setForm] = useState<ProntuarioInput>(EMPTY_FORM);

	function startEdit() {
		setForm({
			clinicalNotes: prontuario?.clinicalNotes ?? "",
			diagnosis: prontuario?.diagnosis ?? "",
			diagnosisCid: prontuario?.diagnosisCid ?? "",
			prescription: prontuario?.prescription ?? "",
			examRequests: prontuario?.examRequests ?? "",
			treatmentPlan: prontuario?.treatmentPlan ?? "",
			followUpInstructions: prontuario?.followUpInstructions ?? "",
		});
		setEditing(true);
	}

	async function handleSave() {
		if (!form.clinicalNotes?.trim()) {
			toast.error("Preencha as anotações clínicas.");
			return;
		}
		try {
			await save(form);
			toast.success("Prontuário salvo com sucesso!");
			setEditing(false);
		} catch {
			toast.error("Erro ao salvar prontuário.");
		}
	}

	return {
		prontuario,
		isLoading,
		isError,
		refetch,
		editing,
		form,
		isPending,
		startEdit,
		handleSave,
		setEditing,
		setForm,
	};
}
