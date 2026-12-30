import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useAllUsers } from "@/components/custom/user/hooks";
import { appointmentsRepository } from "@/features/appointments";
import { fetchAllPages } from "@/lib/utils/fetch-all-pages";

export function useUsageStats() {
	const appointmentsQuery = useQuery({
		queryKey: ["admin", "usage", "all-appointments"],
		queryFn: () =>
			fetchAllPages((page) => appointmentsRepository.getAll(page, 100)),
	});
	const { data: usersData } = useAllUsers(0, 1000);

	const appointments = appointmentsQuery.data ?? [];
	const totalUsers = usersData.totalElements;

	const stats = useMemo(() => {
		const totalAppointments = appointments.length;
		const completed = appointments.filter(
			(a) => a.status === "COMPLETED",
		).length;
		const pending = appointments.filter((a) => a.status === "PENDING").length;
		const cancelled = appointments.filter(
			(a) => a.status === "CANCELED",
		).length;

		const totalRevenue = appointments
			.filter((a) => a.paymentStatus === "PAID")
			.reduce((sum, a) => sum + (a.paymentAmount ?? 0), 0);

		const avgTicket =
			completed > 0
				? appointments
						.filter((a) => a.status === "COMPLETED" && a.paymentAmount)
						.reduce((sum, a) => sum + (a.paymentAmount ?? 0), 0) / completed
				: 0;

		const professionals = new Set(
			appointments.map((a) => a.professionalName).filter(Boolean),
		).size;

		return {
			totalAppointments,
			completed,
			pending,
			cancelled,
			totalRevenue,
			avgTicket,
			professionals,
		};
	}, [appointments]);

	return {
		totalUsers,
		stats,
		isLoading: appointmentsQuery.isLoading,
		error: appointmentsQuery.error,
		refetch: appointmentsQuery.refetch,
	};
}
