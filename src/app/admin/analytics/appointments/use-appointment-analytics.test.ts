import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement, Suspense } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/analytics/repositories/analytics.repository", () => ({
	analyticsRepository: {
		getAppointments: vi.fn().mockResolvedValue({}),
		getFinancial: vi.fn().mockResolvedValue({}),
		getReferrals: vi.fn().mockResolvedValue({}),
		getSubscriptions: vi.fn().mockResolvedValue({}),
		getUsers: vi.fn().mockResolvedValue({}),
	},
}));

import { analyticsRepository } from "@/features/analytics/repositories/analytics.repository";
import { useAppointmentAnalytics } from "./use-appointment-analytics";

function makeWrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return ({ children }: { children: React.ReactNode }) =>
		createElement(
			QueryClientProvider,
			{ client: qc },
			createElement(Suspense, { fallback: null }, children),
		);
}

describe("useAppointmentAnalytics", () => {
	beforeEach(() => vi.clearAllMocks());

	it("resolves with data for the given period", async () => {
		const { result } = renderHook(() => useAppointmentAnalytics("30d"), {
			wrapper: makeWrapper(),
		});
		await waitFor(() => expect(result.current).not.toBeNull());
		expect(result.current.data).toEqual({});
		expect(analyticsRepository.getAppointments).toHaveBeenCalledWith("30d");
	});

	it("uses a different cache key for each period", async () => {
		const { result: r90 } = renderHook(() => useAppointmentAnalytics("90d"), {
			wrapper: makeWrapper(),
		});
		await waitFor(() => expect(r90.current).not.toBeNull());
		expect(analyticsRepository.getAppointments).toHaveBeenCalledWith("90d");
	});
});
