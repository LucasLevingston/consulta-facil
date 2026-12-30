"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	type EmergencyContactInput,
	emergencyContactSchema,
} from "@/features/patients";
import type { EmergencyContactDialogProps } from "./EmergencyContactDialog.types";
import { EmergencyContactDialogForm } from "./EmergencyContactDialogForm";
import { toFormValues } from "./emergency-contact-form-values";
import { useAddEmergencyContact } from "./use-add-emergency-contact";
import { useUpdateEmergencyContact } from "./use-update-emergency-contact";

export type { ContactItem } from "./EmergencyContactDialog.types";

export function EmergencyContactDialog({
	open,
	onClose,
	editing,
}: EmergencyContactDialogProps) {
	const add = useAddEmergencyContact();
	const update = useUpdateEmergencyContact();

	const form = useForm<EmergencyContactInput>({
		resolver: zodResolver(emergencyContactSchema),
		defaultValues: toFormValues(editing),
	});

	// O diálogo continua montado entre aberturas: sem este reset, o formulário
	// manteria os valores da primeira abertura (ou vazios) em vez do contato editado.
	useEffect(() => {
		if (open) form.reset(toFormValues(editing));
	}, [open, editing, form]);

	function onSubmit(data: EmergencyContactInput) {
		if (editing?.id) {
			update.mutate(
				{ id: editing.id, data },
				{
					onSuccess: () => {
						toast.success("Contato atualizado!");
						onClose();
					},
					onError: () => toast.error("Erro ao atualizar."),
				},
			);
		} else {
			add.mutate(data, {
				onSuccess: () => {
					toast.success("Contato adicionado!");
					onClose();
				},
				onError: () => toast.error("Erro ao adicionar."),
			});
		}
	}

	return (
		<Dialog open={open} onOpenChange={(o) => !o && onClose()}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>
						{editing ? "Editar contato" : "Novo contato de emergência"}
					</DialogTitle>
				</DialogHeader>
				<EmergencyContactDialogForm
					form={form}
					onSubmit={onSubmit}
					isPending={add.isPending || update.isPending}
					onClose={onClose}
				/>
			</DialogContent>
		</Dialog>
	);
}
