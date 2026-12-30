"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import { useOwnProfessional } from "./use-own-professional";
import { useProfessionalSearch } from "./use-professional-search";
import type { WalkInForm } from "./walk-in-form.types";

export function WalkInProfessionalField({
	form,
	isProfessional,
}: {
	form: WalkInForm;
	isProfessional: boolean;
}) {
	const [search, setSearch] = useState("");
	const { data: own } = useOwnProfessional(isProfessional);
	const { data: found = [] } = useProfessionalSearch(
		isProfessional ? "" : search,
	);
	const error = form.formState.errors.professionalId;

	return (
		<div className="space-y-1 md:col-span-2">
			<Label>Profissional *</Label>
			{isProfessional ? (
				<p className="text-sm">{own?.name ?? "Carregando..."}</p>
			) : (
				<>
					<Input
						aria-label="Buscar profissional pelo nome"
						placeholder="Buscar pelo nome (mínimo 3 letras)"
						value={search}
						onChange={(e) => {
							setSearch(e.target.value);
							form.setValue("professionalId", "");
						}}
					/>
					<NativeSelect
						aria-label="Profissional"
						value={form.watch("professionalId")}
						onChange={(e) => form.setValue("professionalId", e.target.value)}
					>
						<NativeSelectOption value="">Selecione...</NativeSelectOption>
						{found.map((p) => (
							<NativeSelectOption key={p.id} value={p.id}>
								{p.name ?? p.specialty}
							</NativeSelectOption>
						))}
					</NativeSelect>
				</>
			)}
			{error && <p className="text-xs text-destructive">{error.message}</p>}
		</div>
	);
}
