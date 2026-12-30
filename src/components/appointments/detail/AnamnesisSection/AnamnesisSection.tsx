"use client";

import { ErrorState } from "@/components/custom/error-state/error-state";
import { Card, CardContent } from "@/components/ui/card";
import { getFeatureFlags } from "@/config/features";
import { AnamnesisAIChatDialog } from "./AnamnesisAIChatDialog";
import { AnamnesisEditForm } from "./AnamnesisEditForm";
import { AnamnesisReadView } from "./AnamnesisReadView";
import type { AnamnesisSectionProps } from "./AnamnesisSection.types";
import { AnamnesisSectionHeader } from "./AnamnesisSectionHeader";
import { useAnamnesisSection } from "./use-anamnesis-section";

export function AnamnesisSection({
	appointmentId,
	canEdit,
	showAiHelper,
}: AnamnesisSectionProps) {
	const {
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
	} = useAnamnesisSection(appointmentId);

	if (isLoading) return null;
	if (isError)
		return (
			<ErrorState
				message="Erro ao carregar anamnese."
				onRetry={() => refetch()}
			/>
		);

	return (
		<Card>
			<AnamnesisSectionHeader
				canEdit={canEdit}
				editing={editing}
				// Without ANTHROPIC_API_KEY on the API the helper could only answer with an error.
				showAiHelper={!!showAiHelper && getFeatureFlags().ai}
				hasAnamnesis={!!anamnesis}
				onStartEdit={startEdit}
				onOpenAi={() => setAiOpen(true)}
			/>
			<CardContent className="-mt-2">
				{editing ? (
					<AnamnesisEditForm
						form={form}
						isPending={isPending}
						onSave={handleSave}
						onCancel={() => setEditing(false)}
						onChange={(field, value) =>
							setForm((f) => ({ ...f, [field]: value }))
						}
					/>
				) : anamnesis ? (
					<AnamnesisReadView anamnesis={anamnesis} />
				) : (
					<p className="text-sm text-muted-foreground">
						{canEdit
							? 'Nenhuma anamnese preenchida. Clique em "Preencher" para adicionar.'
							: "Anamnese não preenchida."}
					</p>
				)}
			</CardContent>
			<AnamnesisAIChatDialog
				open={aiOpen}
				onOpenChange={setAiOpen}
				onSave={handleAiSave}
			/>
		</Card>
	);
}
