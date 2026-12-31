"use client";

import { BadgeCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { Suspense, useEffect } from "react";

import AppointmentsDashboard from "@/components/AppointmentDashboard";
import { PendingApplications } from "@/components/admin/pending-applications";
import { useAllAdminAppointmentsList } from "@/components/appointments/hooks";
import { usePermission } from "@/components/auth/hooks";
import PageHeader from "@/components/custom/page-header";
import { loginRoute } from "@/constants/routes";
import { useAuthStore, useUserStore } from "@/features/auth";
import { QueryBoundary } from "@/providers/query-boundary";

export function AdminView() {
	const { isAuthenticated } = useAuthStore();
	const { can } = usePermission();
	const { isLoading } = useUserStore();
	const router = useRouter();

	const adminQuery = useAllAdminAppointmentsList(can("admin:access"));
	const appointments = adminQuery.data ?? [];

	useEffect(() => {
		if (isLoading) return;
		if (!isAuthenticated || !can("admin:access")) router.push(loginRoute);
	}, [isAuthenticated, can, router, isLoading]);

	return (
		<div className="space-y-6">
			<PageHeader
				title="Painel Administrativo"
				description="Gerencie todas as consultas da plataforma."
				icon={<BadgeCheck className="h-6 w-6" />}
				count={appointments.length}
				countLabel="consulta"
			/>

			<PendingApplications />

			<QueryBoundary isLoading={false} error={null}>
				<Suspense>
					<AppointmentsDashboard appointments={appointments} />
				</Suspense>
			</QueryBoundary>
		</div>
	);
}
