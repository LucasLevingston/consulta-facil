"use client";

import { FileText } from "lucide-react";
import { CustomButton } from "@/components/custom/custom-button";
import { ErrorState } from "@/components/custom/error-state/error-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProntuarioEditForm } from "./ProntuarioEditForm";
import { ProntuarioReadView } from "./ProntuarioReadView";
import type { ProntuarioSectionProps } from "./ProntuarioSection.types";
import { useProntuarioSection } from "./use-prontuario-section";

export function ProntuarioSection({
	appointmentId,
	canEdit,
}: ProntuarioSectionProps) {
	const {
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
	} = useProntuarioSection(appointmentId);

	if (isLoading) return null;
	if (isError)
		return (
			<ErrorState
				message="Erro ao carregar prontuário."
				onRetry={() => refetch()}
			/>
		);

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
