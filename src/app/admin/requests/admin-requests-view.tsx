"use client";

import { Stethoscope } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PendingApplicationCard } from "@/components/admin/pending-application-card";
import { usePermission } from "@/components/auth/hooks";
import { CustomPagination } from "@/components/custom/custom-pagination";
import PageHeader from "@/components/custom/page-header";
import { SuspenseBoundary } from "@/components/custom/suspense-boundary/suspense-boundary";
import { usePendingApplications } from "@/components/professionals/hooks";
import { Badge } from "@/components/ui/badge";
import { useUserStore } from "@/store/useUserStore";

const PAGE_SIZE = 20;

function PendingApplicationsList() {
	const [page, setPage] = useState(0);
	const { data } = usePendingApplications(page, PAGE_SIZE);
	const applications = data.content;

	return (
		<>
			<PageHeader
				title="Solicitações"
				description="Solicitações pendentes de cadastro como profissional."
				icon={<Stethoscope className="h-6 w-6" />}
				count={data.totalElements}
				countLabel="solicitação"
				countLabelPlural="solicitações"
			/>

			{applications.length === 0 ? (
				<div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-border">
					<p className="text-sm text-muted-foreground">
						Nenhuma solicitação pendente.
					</p>
				</div>
			) : (
				<div className="space-y-3">
					<div className="flex items-center gap-2">
						<h2 className="text-sm font-medium text-muted-foreground">
							Aguardando aprovação
						</h2>
						<Badge variant="destructive" className="text-xs">
							{data.totalElements}
						</Badge>
					</div>
					{applications.map((professional) => (
						<PendingApplicationCard
							key={professional.id}
							professional={professional}
						/>
					))}
					<CustomPagination
						currentPage={page}
						totalPages={data.totalPages}
						onPageChange={setPage}
					/>
				</div>
			)}
		</>
	);
}

export function AdminRequestsView() {
	const { can } = usePermission();
	const { isLoading } = useUserStore();
	const router = useRouter();

	useEffect(() => {
		if (isLoading) return;
		if (!can("admin:access")) router.push("/dashboard");
	}, [can, router, isLoading]);

	return (
		<SuspenseBoundary>
			<PendingApplicationsList />
		</SuspenseBoundary>
	);
}
