import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/appointments", () => ({
	appointmentsRepository: { getAll: vi.fn() },
}));
vi.mock("@/components/custom/user/hooks", () => ({
	useAllUsers: vi.fn(() => ({ data: { totalElements: 7 } })),
}));

import { appointmentsRepository } from "@/features/appointments";
import { useUsageStats } from "./use-usage-stats";

const mockGetAll = vi.mocked(appointmentsRepository.getAll);

function appt(i: number, status: string, paymentAmount: number) {
	return {
		id: `a-${i}`,
		status,
		paymentStatus: "PAID",
		paymentAmount,
		professionalName: `Dr. ${i % 3}`,
	};
}

function wrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return ({ children }: { children: React.ReactNode }) =>
		createElement(QueryClientProvider, { client: qc }, children);
}

describe("useUsageStats", () => {
	beforeEach(() => vi.clearAllMocks());

	it("soma receita e status de todas as páginas de consultas", async () => {
		const firstPage = {
			content: Array.from({ length: 100 }, (_, i) => appt(i, "COMPLETED", 100)),
			totalElements: 150,
			totalPages: 2,
			size: 100,
			number: 0,
		};
		const secondPage = {
			content: Array.from({ length: 50 }, (_, i) =>
				appt(100 + i, "CANCELED", 100),
			),
			totalElements: 150,
			totalPages: 2,
			size: 100,
			number: 1,
		};
		mockGetAll.mockImplementation(
			async (page: number) => (page === 0 ? firstPage : secondPage) as never,
		);

		const { result } = renderHook(() => useUsageStats(), {
			wrapper: wrapper(),
		});
		await waitFor(() => expect(result.current.isLoading).toBe(false));

		expect(mockGetAll).toHaveBeenCalledTimes(2);
		expect(result.current.stats.totalAppointments).toBe(150);
		expect(result.current.stats.completed).toBe(100);
		expect(result.current.stats.cancelled).toBe(50);
		expect(result.current.stats.totalRevenue).toBe(15000);
		expect(result.current.stats.avgTicket).toBe(100);
		expect(result.current.totalUsers).toBe(7);
	});
});
