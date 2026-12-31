"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
	type CreateDependentInput,
	createDependentSchema,
} from "@/lib/schemas/dependent/create-dependent.schema";
import type { DependentResponse } from "@/lib/schemas/dependent/dependent-response.schema";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";
import { useCreateDependent } from "./use-create-dependent";
import { useUpdateDependent } from "./use-update-dependent";
import { withDigitsCpf } from "./with-digits-cpf";

interface UseDependentFormProps {
	editing?: DependentResponse | null;
	onClose: () => void;
}

export function useDependentForm({ editing, onClose }: UseDependentFormProps) {
	const create = useCreateDependent();
	const update = useUpdateDependent();

	// `values` refills the always-mounted dialog whenever another dependent is picked.
	const form = useForm<CreateDependentInput>({
		resolver: zodResolver(createDependentSchema),
		values: {
			name: editing?.name ?? "",
			cpf: editing?.cpf ?? "",
			birthDate: editing?.birthDate ?? "",
			gender: (editing?.gender as CreateDependentInput["gender"]) ?? undefined,
			relationship:
				(editing?.relationship as CreateDependentInput["relationship"]) ??
				undefined,
		},
	});

	async function onSubmit(input: CreateDependentInput) {
		const data = withDigitsCpf(input);
		try {
			if (editing) {
				await update.mutateAsync({ id: editing.id, data });
				toast.success("Dependente atualizado.");
			} else {
				// An empty CPF means "not informed": leave the key out instead of sending "".
				const { cpf, ...rest } = data;
				await create.mutateAsync(cpf ? data : rest);
				toast.success("Dependente adicionado.");
			}
			form.reset();
			onClose();
		} catch (error) {
			toast.error(getApiErrorMessage(error, "Erro ao salvar dependente."));
		}
	}

	return { form, onSubmit, isPending: create.isPending || update.isPending };
}
