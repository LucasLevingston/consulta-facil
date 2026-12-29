"use client";

import { Button } from "@/components/ui/button";
import { useWalkInForm } from "./use-walk-in-form";
import { WalkInPatientFields } from "./WalkInPatientFields";
import { WalkInPaymentFields } from "./WalkInPaymentFields";
import { WalkInProfessionalField } from "./WalkInProfessionalField";
import { WalkInScheduleFields } from "./WalkInScheduleFields";

export function WalkInForm() {
	const { form, isPending, isProfessional, canSubmit, submit } =
		useWalkInForm();

	return (
		<form
			onSubmit={submit}
			className="grid gap-4 md:grid-cols-2"
			aria-label="Atendimento avulso"
		>
			<WalkInPatientFields form={form} />
			<WalkInProfessionalField form={form} isProfessional={isProfessional} />
			<WalkInScheduleFields form={form} />
			<WalkInPaymentFields form={form} />
			<div className="md:col-span-2">
				<Button type="submit" disabled={isPending || !canSubmit}>
					{isPending ? "Registrando..." : "Registrar atendimento"}
				</Button>
			</div>
		</form>
	);
}
