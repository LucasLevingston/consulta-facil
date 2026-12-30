"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import CustomFormField, {
	FormFieldType,
} from "@/components/custom/forms-components/custom-form-field";
import { CustomSubmitButton } from "@/components/custom/forms-components/custom-submit-button";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	type RescheduleAppointmentInput,
	rescheduleAppointmentSchema,
} from "@/features/appointments";
import { getAppointmentErrorMessage } from "@/lib/utils/get-appointment-error-message";
import type { RescheduleAppointmentFormProps } from "./RescheduleAppointmentForm.types";
import { useRescheduleAppointment } from "./use-reschedule-appointment";

export function RescheduleAppointmentForm({
	appointment,
	setOpen,
}: RescheduleAppointmentFormProps) {
	const { mutateAsync: reschedule } = useRescheduleAppointment();

	const [time, setTime] = useState(() =>
		appointment.scheduledAt
			? format(new Date(appointment.scheduledAt), "HH:mm")
			: "09:00",
	);

	const form = useForm<RescheduleAppointmentInput>({
		resolver: zodResolver(rescheduleAppointmentSchema),
		defaultValues: { reason: appointment.reason ?? "" },
	});

	async function onSubmit(values: RescheduleAppointmentInput) {
		try {
			const [hours, minutes] = time.split(":").map(Number);
			const scheduledAt = new Date(values.scheduledAt);
			scheduledAt.setHours(hours, minutes, 0, 0);
			await reschedule({
				id: appointment.id,
				data: { ...values, scheduledAt },
			});
			toast.success("Consulta remarcada com sucesso!");
			setOpen(false);
			form.reset();
		} catch (error: unknown) {
			const status = (error as { response?: { status?: number } })?.response
				?.status;
			toast.error(
				getAppointmentErrorMessage(
					error,
					status === 400 || status === 409
						? "Horário indisponível para este profissional."
						: "Erro ao remarcar consulta.",
				),
			);
		}
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
				<CustomFormField
					form={form}
					fieldType={FormFieldType.DATE_PICKER}
					name="scheduledAt"
					label="Nova data"
					placeholder="Selecione a nova data"
				/>

				<div className="space-y-2">
					<Label htmlFor="reschedule-time">Horário</Label>
					<Input
						id="reschedule-time"
						type="time"
						required
						value={time}
						onChange={(e) => setTime(e.target.value)}
						className="h-12 rounded-xl"
					/>
				</div>

				<CustomFormField
					form={form}
					fieldType={FormFieldType.TEXTAREA}
					name="reason"
					label="Motivo (opcional)"
					placeholder="Descreva o motivo da remarcação..."
				/>

				<CustomSubmitButton form={form} submittingText="Remarcando...">
					Confirmar remarcação
				</CustomSubmitButton>
			</form>
		</Form>
	);
}
