"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
	type PrescriptionInput,
	prescriptionSchema,
} from "@/lib/schemas/prescription/prescription.schema";
import type { PrescriptionFormProps } from "./PrescriptionForm.types";
import { PrescriptionFormActions } from "./PrescriptionFormActions";

export function PrescriptionForm({
	isPending,
	onSubmit,
	onCancel,
}: PrescriptionFormProps) {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<PrescriptionInput>({
		resolver: zodResolver(prescriptionSchema),
		defaultValues: { medications: "", instructions: "", validUntil: "" },
	});

	return (
		<form
			onSubmit={handleSubmit((data) => onSubmit(data))}
			className="space-y-4"
			noValidate
		>
			<div className="space-y-1.5">
				<Label
					htmlFor="prescription-medications"
					className="text-xs font-semibold text-primary"
				>
					Medicamentos
				</Label>
				<Textarea
					id="prescription-medications"
					rows={3}
					aria-invalid={!!errors.medications}
					className="resize-none rounded-xl border-border bg-bg-input text-sm"
					{...register("medications")}
				/>
				{errors.medications && (
					<p role="alert" className="text-xs text-destructive">
						{errors.medications.message}
					</p>
				)}
			</div>
			<div className="space-y-1.5">
				<Label
					htmlFor="prescription-instructions"
					className="text-xs font-semibold text-primary"
				>
					Orientações de uso
				</Label>
				<Textarea
					id="prescription-instructions"
					rows={2}
					className="resize-none rounded-xl border-border bg-bg-input text-sm"
					{...register("instructions")}
				/>
			</div>
			<div className="space-y-1.5">
				<Label
					htmlFor="prescription-valid-until"
					className="text-xs font-semibold text-primary"
				>
					Válida até
				</Label>
				<Input
					id="prescription-valid-until"
					type="date"
					aria-invalid={!!errors.validUntil}
					{...register("validUntil")}
				/>
				{errors.validUntil && (
					<p role="alert" className="text-xs text-destructive">
						{errors.validUntil.message}
					</p>
				)}
			</div>
			<PrescriptionFormActions isPending={isPending} onCancel={onCancel} />
		</form>
	);
}
