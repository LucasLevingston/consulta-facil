"use client";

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
			<div className="space-y-1">
				<Label htmlFor="patientBirthDate">Data de nascimento</Label>
				<Input
					id="patientBirthDate"
					type="date"
					{...form.register("patientBirthDate")}
				/>
				{errors.patientBirthDate && (
					<p className="text-xs text-destructive">
						{errors.patientBirthDate.message}
					</p>
				)}
				<p className="text-xs text-muted-foreground">
					Preencha como consta no documento. Com ela, o atendimento vai para o
					cadastro do paciente; sem ela, fica no cadastro de balcão.
				</p>
			</div>
		</>
	);
}
