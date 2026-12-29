"use client";

import { Pill } from "lucide-react";
import { CustomButton } from "@/components/custom/custom-button";
import { ErrorState } from "@/components/custom/error-state/error-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PrescriptionForm } from "./PrescriptionForm";
import { PrescriptionList } from "./PrescriptionList";
import type { PrescriptionSectionProps } from "./PrescriptionSection.types";
import { usePrescriptionSection } from "./use-prescription-section";

export function PrescriptionSection({
	appointmentId,
	canIssue,
}: PrescriptionSectionProps) {
	const {
		prescriptions,
		isLoading,
		isError,
		refetch,
		formOpen,
		isPending,
		openForm,
		closeForm,
		handleIssue,
	} = usePrescriptionSection(appointmentId);

	if (isLoading) return null;
	if (isError)
		return (
			<ErrorState
				message="Erro ao carregar receitas."
				onRetry={() => refetch()}
			/>
		);

	return (
		<Card>
			<CardHeader>
				<div className="flex items-center justify-between">
					<CardTitle className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
						<Pill className="h-4 w-4" />
						Receitas
					</CardTitle>
					{canIssue && !formOpen && (
						<CustomButton variant="outline" size="sm" onClick={openForm}>
							Emitir receita
						</CustomButton>
					)}
				</div>
			</CardHeader>
			<CardContent className="space-y-4">
				{canIssue && formOpen && (
					<PrescriptionForm
						isPending={isPending}
						onSubmit={handleIssue}
						onCancel={closeForm}
					/>
				)}
				{prescriptions.length > 0 ? (
					<PrescriptionList prescriptions={prescriptions} />
				) : (
					<p className="text-sm text-muted-foreground">
						{canIssue
							? "Nenhuma receita emitida nesta consulta."
							: "Nenhuma receita disponível."}
					</p>
				)}
			</CardContent>
		</Card>
	);
}
