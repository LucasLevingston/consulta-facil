"use client";

import {
	useProfessionalById,
	useProfessionals,
} from "@/components/professionals/hooks";
import { useProfessionalSchedule } from "@/components/schedule/hooks";
import { useGetProfessionalServices } from "@/components/services/services-card/use-get-professional-services";

interface UseAppointmentProfessionalDataProps {
	selectedProfessionalId: string;
	selectedServiceId: string | null;
}

export function useAppointmentProfessionalData({
	selectedProfessionalId,
	selectedServiceId,
}: UseAppointmentProfessionalDataProps) {
	const { data: professionalsPage, isLoading: professionalsLoading } =
		useProfessionals(0, 100);
	const professionals = professionalsPage?.content ?? [];

	// The list holds only the first page, so the selected professional is loaded by id.
	const { data: professionalById } = useProfessionalById(
		selectedProfessionalId,
	);
	const selectedProfessional =
		professionalById ??
		professionals.find(
			(d) =>
				d.id === selectedProfessionalId || d.userId === selectedProfessionalId,
		);

	const {
		data: scheduleList = [],
		isLoading: scheduleLoading,
		isError: scheduleError,
	} = useProfessionalSchedule(selectedProfessional?.id ?? "");

	const { data: professionalServices = [] } = useGetProfessionalServices(
		selectedProfessional?.id ?? "",
	);

	const selectedService = professionalServices.find(
		(s) => s.id === selectedServiceId,
	);

	return {
		professionals,
		professionalsLoading,
		selectedProfessional,
		scheduleList,
		scheduleLoading,
		scheduleError,
		selectedService,
	};
}
