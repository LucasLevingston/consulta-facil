import { useState } from "react";
import { toast } from "sonner";
import type { AnamnesisInput } from "@/features/appointments";
import { mergeAnamnesis } from "./merge-anamnesis";
import { useAnamnesis } from "./use-anamnesis";
import { useSaveAnamnesis } from "./use-save-anamnesis";

const EMPTY_FORM: AnamnesisInput = {
	chiefComplaint: "",
	currentMedications: "",
	allergies: "",
	medicalHistory: "",
	familyHistory: "",
	observations: "",
};

export function useAnamnesisSection(appointmentId: string) {
	const {
		data: anamnesis,
		isLoading,
		isError,
		refetch,
	} = useAnamnesis(appointmentId);
	const { mutateAsync: save, isPending } = useSaveAnamnesis(appointmentId);
	const [editing, setEditing] = useState(false);
	const [aiOpen, setAiOpen] = useState(false);
	const [form, setForm] = useState<AnamnesisInput>(EMPTY_FORM);

	function startEdit() {
		setForm({
			chiefComplaint: anamnesis?.chiefComplaint ?? "",
			currentMedications: anamnesis?.currentMedications ?? "",
			allergies: anamnesis?.allergies ?? "",
			medicalHistory: anamnesis?.medicalHistory ?? "",
			familyHistory: anamnesis?.familyHistory ?? "",
			observations: anamnesis?.observations ?? "",
		});
		setEditing(true);
	}

	async function handleSave() {
		try {
			await save(form);
			toast.success("Anamnese salva com sucesso!");
			setEditing(false);
		} catch {
			toast.error("Erro ao salvar anamnese.");
		}
	}

	async function handleAiSave(data: AnamnesisInput) {
		await save(mergeAnamnesis(anamnesis, data));
		toast.success("Anamnese salva com sucesso!");
	}

	return {
		anamnesis,
		isLoading,
		isError,
		refetch,
		editing,
		aiOpen,
		form,
		isPending,
		startEdit,
		handleSave,
		handleAiSave,
		setEditing,
		setAiOpen,
		setForm,
	};
}
