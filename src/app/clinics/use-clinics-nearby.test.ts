import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/clinics/clinics.api", () => ({
	clinicsCrudApi: {
		getAll: vi.fn(),
		getMy: vi.fn(),
		getById: vi.fn(),
		getNearby: vi.fn(),
	},
}));

import { clinicsCrudApi } from "@/lib/api/clinics/clinics.api";
import { useClinicsNearby } from "./use-clinics-nearby";

const mockGetNearby = vi.mocked(clinicsCrudApi.getNearby);
const clinic = { id: "c-1", name: "Clínica Saúde", city: "SP", state: "SP" };

function wrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return ({ children }: { children: React.ReactNode }) =>
		createElement(QueryClientProvider, { client: qc }, children);
}

describe("useClinicsNearby", () => {
	beforeEach(() => vi.clearAllMocks());

	it("fetches nearby clinics with a real location", async () => {
		mockGetNearby.mockResolvedValueOnce([clinic] as never);
		const { result } = renderHook(() => useClinicsNearby(-7.0, -37.2, 50), {
			wrapper: wrapper(),
		});
		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(mockGetNearby).toHaveBeenCalledWith(-7.0, -37.2, 50);
		expect(result.current.data).toEqual([clinic]);
	});

	it("does not call the API when the location is unknown", () => {
		const { result } = renderHook(() => useClinicsNearby(null, null, 50), {
			wrapper: wrapper(),
		});
		expect(mockGetNearby).not.toHaveBeenCalled();
		expect(result.current.fetchStatus).toBe("idle");
	});

	it("reports a failed request as an error instead of throwing", async () => {
		mockGetNearby.mockRejectedValueOnce(new Error("404"));
		const { result } = renderHook(() => useClinicsNearby(-7.0, -37.2), {
			wrapper: wrapper(),
		});
		await waitFor(() => expect(result.current.isError).toBe(true));
		expect(result.current.data).toBeUndefined();
	});
});
