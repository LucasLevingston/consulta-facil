import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockProfile = vi.hoisted(() => vi.fn());

vi.mock("@/components/appointments/hooks", () => ({
	usePatientAppointmentsList: vi.fn(() => ({ data: undefined })),
	useProfessionalAppointmentsList: vi.fn(() => ({
		data: undefined,
		isLoading: false,
	})),
	useConfirmAppointment: vi.fn(() => ({ mutate: vi.fn() })),
	useCompleteAppointment: vi.fn(() => ({ mutate: vi.fn() })),
}));
vi.mock("@/features/auth", () => ({
	useUserStore: vi.fn(() => ({ user: { id: "u-1", name: "Dra" } })),
}));
vi.mock("@/lib/api/professionals/my-professional-profile.api", () => ({
	getMyProfessionalProfileApi: mockProfile,
}));

import { useDashboardData } from "./useDashboardData";

function wrapper({ children }: { children: ReactNode }) {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return createElement(QueryClientProvider, { client: qc }, children);
}

const httpError = (status: number) =>
	Object.assign(new Error(`HTTP ${status}`), { response: { status } });

describe("useDashboardData professional profile", () => {
	beforeEach(() => vi.clearAllMocks());

	it("flags profileFailed when the profile request fails with a server error", async () => {
		mockProfile.mockRejectedValue(httpError(500));
		const { result } = renderHook(() => useDashboardData(true, false), {
			wrapper,
		});
		await waitFor(() => expect(result.current.profileFailed).toBe(true));
	});

	it("does not flag a failure for a professional who has no profile yet (404)", async () => {
		mockProfile.mockRejectedValue(httpError(404));
		const { result } = renderHook(() => useDashboardData(true, false), {
			wrapper,
		});
		await waitFor(() => expect(mockProfile).toHaveBeenCalled());
		await waitFor(() => expect(result.current.profileFailed).toBe(false));
	});

	it("reports loading while the profile is still being fetched", () => {
		mockProfile.mockReturnValue(new Promise(() => {}));
		const { result } = renderHook(() => useDashboardData(true, false), {
			wrapper,
		});
		expect(result.current.isLoading).toBe(true);
	});
});
