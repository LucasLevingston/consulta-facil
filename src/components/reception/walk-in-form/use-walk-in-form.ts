"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useUserStore } from "@/features/auth";
import {
	type WalkInFormInput,
	type WalkInFormValues,
	walkInFormSchema,
} from "@/lib/schemas/appointment/walk-in-appointment.schema";
import { toWalkInPayload } from "@/lib/schemas/appointment/walk-in-payload";
import { useOwnProfessional } from "./use-own-professional";
import { useRegisterWalkIn } from "./use-register-walk-in";
import { walkInDefaultValues } from "./walk-in-default-values";

export function useWalkInForm() {
	const { user } = useUserStore();
	const isProfessional = user?.role === "PROFESSIONAL";
	const { data: own } = useOwnProfessional(isProfessional);
	const { mutateAsync: register, isPending } = useRegisterWalkIn();

	const form = useForm<WalkInFormInput, unknown, WalkInFormValues>({
		resolver: zodResolver(walkInFormSchema),
		defaultValues: walkInDefaultValues(),
	});

	// The schema requires professionalId, so a signed-in professional's own id must be in the form before submit.
	useEffect(() => {
		if (isProfessional && own?.id) {
			form.setValue("professionalId", own.id);
		}
	}, [isProfessional, own?.id, form]);

	async function onSubmit(values: WalkInFormValues) {
		const professionalId = isProfessional
			? (own?.id ?? "")
			: values.professionalId;
		try {
			const result = await register(
				toWalkInPayload({ ...values, professionalId }),
			);
			toast.success(
				`Atendimento registrado: ${result.patientName ?? values.patientName}`,
			);
			form.reset({
				...walkInDefaultValues(),
				professionalId: values.professionalId,
				paymentStatus: values.paymentStatus,
			});
		} catch (error) {
			const status = (error as { response?: { status?: number } }).response
				?.status;
			toast.error(
				status === 403
					? "Você não pode registrar atendimento para este profissional."
					: "Não foi possível registrar o atendimento.",
			);
		}
	}

	const chosenProfessional = form.watch("professionalId");
	return {
		form,
		isPending,
		isProfessional,
		canSubmit: isProfessional ? Boolean(own?.id) : chosenProfessional !== "",
		submit: form.handleSubmit(onSubmit),
	};
}
