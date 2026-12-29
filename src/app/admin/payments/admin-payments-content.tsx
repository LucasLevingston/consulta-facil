"use client";

import { CreditCard, Search } from "lucide-react";
import { useDeferredValue } from "react";
import { useAllAdminAppointments } from "@/components/appointments/hooks";
import { AppointmentPaymentCard } from "@/components/custom/appointment/AppointmentPaymentCard";
import { CustomPagination } from "@/components/custom/custom-pagination";
import { ErrorState } from "@/components/custom/error-state/error-state";
import PageHeader from "@/components/custom/page-header";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useUrlListState } from "@/hooks/use-url-list-state";
import { ITEMS_PER_PAGE as PAGE_SIZE } from "@/utils/constants/pagination";

export function AdminPaymentsContent() {
	const { page, get, updateParams } = useUrlListState();
	const search = get("q");
	const statusFilter = get("status");
	const debouncedSearch = useDeferredValue(search);

	const { data, isError, refetch } = useAllAdminAppointments(page, PAGE_SIZE);

	const allAppointments = data?.content ?? [];

	const appointments = allAppointments.filter((a) => {
		const matchesSearch =
			!debouncedSearch ||
			a.patientName?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
			a.professionalName?.toLowerCase().includes(debouncedSearch.toLowerCase());
		const matchesStatus = !statusFilter || a.paymentStatus === statusFilter;
		return matchesSearch && matchesStatus;
	});

	const totalPages = data?.totalPages ?? 0;
	const totalElements = data?.totalElements ?? 0;

	const totalPaid = allAppointments
		.filter((a) => a.paymentStatus === "PAID")
		.reduce((sum, a) => sum + (a.paymentAmount ?? 0), 0);

	return (
		<div className="space-y-6">
			<PageHeader
				title="Pagamentos"
				description="Histórico de pagamentos de toda a plataforma."
				icon={<CreditCard className="h-6 w-6" />}
				count={totalElements}
				countLabel="pagamento"
			/>

			{totalPaid > 0 && (
				<div className="rounded-2xl border border-border bg-card p-4">
					<p className="text-sm text-muted-foreground">
						Total recebido nesta página
					</p>
					<p className="text-2xl font-bold text-foreground">
						{totalPaid.toLocaleString("pt-BR", {
							style: "currency",
							currency: "BRL",
						})}
					</p>
				</div>
			)}

			<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
				<div className="relative flex-1">
					<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
					<Input
						placeholder="Buscar por paciente ou profissional..."
						value={search}
						onChange={(e) => updateParams({ q: e.target.value || null })}
						className="pl-9 rounded-xl"
					/>
				</div>

				<Select
					value={statusFilter || "ALL"}
					onValueChange={(v) =>
						updateParams({ status: v === "ALL" ? null : v })
					}
				>
					<SelectTrigger className="w-full rounded-xl sm:w-[200px]">
						<SelectValue placeholder="Status de pagamento" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="ALL">Todos</SelectItem>
						<SelectItem value="PAID">Pago</SelectItem>
						<SelectItem value="PENDING_PAYMENT">Aguardando</SelectItem>
						<SelectItem value="UNPAID">Não pago</SelectItem>
						<SelectItem value="REFUNDED">Reembolsado</SelectItem>
						<SelectItem value="FREE">Gratuito</SelectItem>
					</SelectContent>
				</Select>
			</div>

			{isError ? (
				<ErrorState
					message="Não foi possível carregar os pagamentos."
					onRetry={() => refetch()}
				/>
			) : appointments.length === 0 ? (
				<div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-border">
					<p className="text-sm text-muted-foreground">
						Nenhum pagamento encontrado.
					</p>
				</div>
			) : (
				<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{appointments.map((a) => (
						<AppointmentPaymentCard
							key={a.id}
							appointment={a}
							showProfessionalName
						/>
					))}
				</div>
			)}

			<CustomPagination
				currentPage={page}
				totalPages={totalPages}
				onPageChange={(p) => updateParams({ page: String(p) }, false)}
				className="pt-2"
			/>
		</div>
	);
}
