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
	type PatientVaccineInput,
	patientVaccineSchema,
} from "@/features/patients";
import { useAddVaccine } from "./use-add-vaccine";
import { VaccineDialogForm } from "./VaccineDialogForm";
import type { VaccineDialogProps } from "./VaccineList.types";

export function VaccineDialog({ open, onClose }: VaccineDialogProps) {
	const add = useAddVaccine();
	const form = useForm<PatientVaccineInput>({
		resolver: zodResolver(patientVaccineSchema),
		defaultValues: {
			vaccineName: "",
			doseNumber: "",
			administeredAt: "",
			notes: "",
		},
	});

	// Cancel keeps typed values in the mounted form; start each open clean.
	useEffect(() => {
		if (open) {
			form.reset({
				vaccineName: "",
				doseNumber: "",
				administeredAt: "",
				notes: "",
			});
		}
	}, [open, form]);

	function onSubmit(data: PatientVaccineInput) {
		add.mutate(data, {
			onSuccess: () => {
				toast.success("Vacina adicionada!");
				form.reset();
				onClose();
			},
			onError: () => toast.error("Erro ao adicionar."),
		});
	}

	return (
		<Dialog open={open} onOpenChange={(o) => !o && onClose()}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Nova vacina</DialogTitle>
				</DialogHeader>
				<VaccineDialogForm
					form={form}
					isPending={add.isPending}
					onSubmit={onSubmit}
					onClose={onClose}
				/>
			</DialogContent>
		</Dialog>
	);
}
