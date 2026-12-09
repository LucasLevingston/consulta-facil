"use client";

import { CustomPagination } from "@/components/custom/custom-pagination";
import { DataTable } from "@/components/table/DataTable";
import type { AppointmentsDashboardProps } from "./AppointmentDashboard.types";
import { AppointmentDashboardFilters } from "./AppointmentDashboardFilters";
import { useAppointmentDashboard } from "./use-appointment-dashboard";

const AppointmentsDashboard = ({
	appointments,
}: AppointmentsDashboardProps) => {
	const {
		search,
		activeStatus,
		counts,
		paginated,
		totalPages,
		currentPage,
		columns,
		updateParams,
	} = useAppointmentDashboard({ appointments });

	return (
		<div className="space-y-6">
			<AppointmentDashboardFilters
				counts={counts}
				activeStatus={activeStatus}
				search={search}
				onStatusChange={(s) => updateParams({ status: s })}
				onSearchChange={(q) => updateParams({ q: q || null })}
			/>
			<div
				className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm ring-1 ring-border/30"
				data-testid="appointments-table"
			>
				<DataTable columns={columns} data={paginated} />
			</div>
			<CustomPagination
				currentPage={currentPage}
				totalPages={totalPages}
				onPageChange={(p) => updateParams({ page: String(p) }, false)}
			/>
		</div>
	);
};

export default AppointmentsDashboard;
