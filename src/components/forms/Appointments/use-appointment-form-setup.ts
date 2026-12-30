"use client";

import { useSearchParams } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import type { UseAppointmentFormSetupProps } from "./use-appointment-form-setup.types";
import { useAppointmentFormState } from "./use-appointment-form-state";
import { useAppointmentProfessionalData } from "./use-appointment-professional-data";
import { useAppointmentSlots } from "./use-appointment-slots";
import { useAppointmentSubmit } from "./use-appointment-submit";

export function useAppointmentFormSetup({
	type,
	appointment,
	setOpen,
	voicePreset,
}: UseAppointmentFormSetupProps) {
	const searchParams = useSearchParams();
	const professionalIdParam =
		searchParams.get("professionalid") ?? searchParams.get("doctorid");
	const serviceIdParam = searchParams.get("serviceid");
	const { user: authUser } = useUserStore();
	const {
		form,
		selectedTime,
		setSelectedTime,
		selectedServiceId,
		setSelectedServiceId,
	} = useAppointmentFormState({
		appointment,
		professionalIdParam,
		serviceIdParam,
		userId: authUser?.id ?? "",
		voicePreset,
	});
	const selectedProfessionalId = form.watch("professionalId");
	const selectedDate = form.watch("scheduledAt");
	const {
		professionals,
		professionalsLoading,
		selectedProfessional,
		scheduleList,
		scheduleLoading,
		scheduleError,
		selectedService,
	} = useAppointmentProfessionalData({
		selectedProfessionalId,
		selectedServiceId,
	});
	const {
		bookedTimesForDate,
		availableSlots,
		isQueueMode: slotsQueueMode,
		isDayDisabled,
		handleTimeSelect,
		busySlotsLoading,
		busySlotsError,
	} = useAppointmentSlots({
		professionalId: selectedProfessional?.id ?? "",
		selectedDate,
		selectedService,
		scheduleList,
		scheduleLoading,
		form,
		setSelectedTime,
	});
	// Falha ao buscar a agenda não é fila: o passo mostra o erro e o envio fica bloqueado.
	const isQueueMode = slotsQueueMode && !scheduleError;
	const { onSubmit, isPending } = useAppointmentSubmit({
		type,
		appointment,
		setOpen,
		form,
		selectedProfessional,
		selectedServiceId,
	});
	return {
		form,
		professionals,
		professionalsLoading,
		selectedProfessional,
		selectedDate,
		selectedServiceId,
		setSelectedServiceId,
		selectedTime,
		setSelectedTime,
		availableSlots,
		bookedTimesForDate,
		isQueueMode,
		scheduleLoading,
		scheduleError,
		isDayDisabled,
		handleTimeSelect,
		busySlotsLoading,
		busySlotsError,
		onSubmit,
		isPending,
		professionalIdParam,
	};
}
export type UseAppointmentFormSetupReturn = ReturnType<
	typeof useAppointmentFormSetup
>;
