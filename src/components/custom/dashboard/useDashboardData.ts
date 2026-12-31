"use client";

import { useMemo } from "react";
import {
	useCompleteAppointment,
	useConfirmAppointment,
	usePatientAppointmentsList,
	useProfessionalAppointmentsList,
} from "@/components/appointments/hooks";
import { useMyProfessionalProfile } from "@/components/professionals/hooks";
import { useUserStore } from "@/features/auth";
import { isNotFoundError } from "./is-not-found-error";

export function useDashboardData(isProfessional: boolean, isPatient: boolean) {
	const { user } = useUserStore();
	const profileQuery = useMyProfessionalProfile(isProfessional);
	const professionalId = profileQuery.data?.id ?? "";

	const patientQuery = usePatientAppointmentsList(
		isPatient ? (user?.id ?? "") : "",
	);
	const professionalQuery = useProfessionalAppointmentsList(
		isProfessional ? professionalId : "",
	);
	const { mutate: confirm } = useConfirmAppointment();
	const { mutate: complete } = useCompleteAppointment();

	const appointments = isProfessional
		? (professionalQuery.data ?? [])
		: (patientQuery.data ?? []);

	const stats = useMemo(
		() => ({
			total: appointments.length,
			confirmed: appointments.filter((a) => a.status === "CONFIRMED").length,
			pending: appointments.filter((a) => a.status === "PENDING").length,
			completed: appointments.filter((a) => a.status === "COMPLETED").length,
			canceled: appointments.filter((a) => a.status === "CANCELED").length,
		}),
		[appointments],
	);

	const upcoming = useMemo(() => {
		const now = new Date();
		return appointments
			.filter(
				(a) =>
					(a.status === "CONFIRMED" || a.status === "PENDING") &&
					new Date(a.scheduledAt) >= now,
			)
			.sort(
				(a, b) =>
					new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime(),
			)
			.slice(0, isProfessional ? 5 : 3);
	}, [appointments, isProfessional]);

	const { isError, isLoading, refetch } = isProfessional
		? professionalQuery
		: patientQuery;

	// A missing profile (404) is valid; any other failure must be shown, not hidden as empty stats.
	const profileFailed =
		isProfessional &&
		profileQuery.isError &&
		!isNotFoundError(profileQuery.error);
	const isDataLoading = isProfessional
		? !!profileQuery.isLoading || isLoading
		: isLoading;

	return {
		user,
		stats,
		upcoming,
		confirm,
		complete,
		isError,
		isLoading: isDataLoading,
		profileFailed,
		refetch,
		refetchProfile: profileQuery.refetch,
	};
}
