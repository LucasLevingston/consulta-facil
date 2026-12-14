"use client";

import { FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CustomButton } from "@/components/custom/custom-button";
import { ErrorState } from "@/components/custom/error-state/error-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProntuarioInput } from "@/features/appointments";
import { ProntuarioEditForm } from "./ProntuarioEditForm";
import { ProntuarioReadView } from "./ProntuarioReadView";
import type { ProntuarioSectionProps } from "./ProntuarioSection.types";
import { useProntuario } from "./use-prontuario";
import { useSaveProntuario } from "./use-save-prontuario";

export function ProntuarioSection({
	appointmentId,
	canEdit,
}: ProntuarioSectionProps) {
	const { data: prontuario, isLoading, isError, refetch } = useProntuario(appointmentId);
	const { mutateAsync: save, isPending } = useSaveProntuario(appointmentId);

	const [editing, setEditing] = useState(false);
	const [form, setForm] = useState<ProntuarioInput>({
		clinicalNotes: "",
		diagnosis: "",
		diagnosisCid: "",
		prescription: "",
		examRequests: "",
		treatmentPlan: "",
		followUpInstructions: "",
	});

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
		try {
			await save(form);
			toast.success("Prontuário salvo com sucesso!");
			setEditing(false);
		} catch {
			toast.error("Erro ao salvar prontuário.");
		}
	}

	if (isLoading) return null;
	if (isError) return <ErrorState message="Erro ao carregar prontuário." onRetry={() => refetch()} />;

	return (
		<Card>
			<CardHeader>
				<div className="flex items-center justify-between">
					<CardTitle className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
						<FileText className="h-4 w-4" />
						Prontuário
					</CardTitle>
					{canEdit && !editing && (
						<CustomButton variant="outline" size="sm" onClick={startEdit}>
							{prontuario ? "Editar" : "Preencher"}
						</CustomButton>
					)}
				</div>
			</CardHeader>
			<CardContent className="-mt-2">
				{editing ? (
					<ProntuarioEditForm
						form={form}
						isPending={isPending}
						onSave={handleSave}
						onCancel={() => setEditing(false)}
						onChange={(field, value) =>
							setForm((f) => ({ ...f, [field]: value }))
						}
					/>
				) : prontuario ? (
					<ProntuarioReadView prontuario={prontuario} />
				) : (
					<p className="text-sm text-muted-foreground">
						{canEdit
							? 'Prontuário não preenchido. Clique em "Preencher" para adicionar.'
							: "Prontuário não disponível."}
					</p>
				)}
			</CardContent>
		</Card>
	);
}
