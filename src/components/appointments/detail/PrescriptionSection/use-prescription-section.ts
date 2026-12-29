"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { PrescriptionInput } from "@/lib/schemas/prescription/prescription.schema";
import { useIssuePrescription } from "./use-issue-prescription";
import { usePrescriptions } from "./use-prescriptions";

export function usePrescriptionSection(appointmentId: string) {
	const query = usePrescriptions(appointmentId);
	const { mutateAsync: issue, isPending } = useIssuePrescription(appointmentId);
	const [formOpen, setFormOpen] = useState(false);

	async function handleIssue(data: PrescriptionInput) {
		try {
			await issue(data);
			toast.success("Receita emitida com sucesso!");
			setFormOpen(false);
		} catch {
			toast.error("Erro ao emitir receita.");
		}
	}

	return {
		prescriptions: query.data ?? [],
		isLoading: query.isLoading,
		isError: query.isError,
		refetch: query.refetch,
		formOpen,
		isPending,
		openForm: () => setFormOpen(true),
		closeForm: () => setFormOpen(false),
		handleIssue,
	};
}
