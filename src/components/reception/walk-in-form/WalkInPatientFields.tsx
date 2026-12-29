"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { WalkInForm } from "./walk-in-form.types";

export function WalkInPatientFields({ form }: { form: WalkInForm }) {
	const { errors } = form.formState;
	return (
		<>
			<div className="space-y-1">
				<Label htmlFor="patientName">Nome do paciente *</Label>
				<Input
					id="patientName"
					autoComplete="off"
					{...form.register("patientName")}
				/>
				{errors.patientName && (
					<p className="text-xs text-destructive">
						{errors.patientName.message}
					</p>
				)}
			</div>
			<div className="space-y-1">
				<Label htmlFor="patientCpf">CPF *</Label>
				<Input
					id="patientCpf"
					inputMode="numeric"
					autoComplete="off"
					placeholder="000.000.000-00"
					{...form.register("patientCpf")}
				/>
				{errors.patientCpf && (
					<p className="text-xs text-destructive">
						{errors.patientCpf.message}
					</p>
				)}
			</div>
			<div className="space-y-1">
				<Label htmlFor="patientPhone">Telefone</Label>
				<Input
					id="patientPhone"
					inputMode="tel"
					{...form.register("patientPhone")}
				/>
			</div>
			<div className="flex items-start gap-2 md:col-span-2">
				<Checkbox
					id="identityVerified"
					checked={form.watch("identityVerified")}
					onCheckedChange={(v) => form.setValue("identityVerified", v === true)}
				/>
				<Label
					htmlFor="identityVerified"
					className="cursor-pointer text-sm leading-snug"
				>
					Conferi o documento de identidade do paciente. Marque só depois de
					conferir.
				</Label>
			</div>
		</>
	);
}
