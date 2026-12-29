"use client";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import type { MedicalHealthFormProps } from "./MedicalHealthForm.types";
import { MedicalHistorySection } from "./MedicalHistorySection";
import { MedicalVitalsSection } from "./MedicalVitalsSection";
import { useMedicalHealthForm } from "./use-medical-health-form";

export function MedicalHealthForm({ userId }: MedicalHealthFormProps) {
	const { form, bmi, isPending, isLoaded, isError, onSubmit } =
		useMedicalHealthForm(userId);

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base">Dados de saúde</CardTitle>
				<CardDescription>
					Tipo sanguíneo, altura, peso e histórico de saúde.
				</CardDescription>
				<p className="text-xs text-muted-foreground">
					Campos deixados em branco mantêm o que já está salvo.
				</p>
				{isError && (
					<p role="alert" className="text-sm text-destructive">
						Não foi possível carregar seus dados de saúde. Recarregue a página.
					</p>
				)}
			</CardHeader>
			<CardContent>
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)}>
						{/* Nothing can be saved before the stored data is on screen. */}
						<fieldset disabled={!isLoaded} className="space-y-4">
							<MedicalVitalsSection control={form.control} bmi={bmi} />
							<MedicalHistorySection
								control={form.control}
								isPending={isPending}
							/>
						</fieldset>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
}
