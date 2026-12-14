import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));
vi.mock("@/lib/api/professionals/professional-applications.api", () => ({
	professionalApplicationsApi: {
		create: vi.fn(),
		approve: vi.fn(),
		reject: vi.fn(),
		getPendingApplications: vi.fn(),
		getApplicationStatus: vi.fn(),
	},
}));

import { professionalApplicationsApi } from "@/lib/api/professionals/professional-applications.api";
import { applicationKeys } from "./application-keys";
import { useCreateProfessional } from "./use-create-professional";

const mockCreate = vi.mocked(professionalApplicationsApi.create);

const professional = {
	id: "prof-1",
	name: "Dr. Silva",
	specialty: "Cardiologia",
};

function makeWrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return {
		qc,
		wrapper: ({ children }: { children: React.ReactNode }) =>
			createElement(QueryClientProvider, { client: qc }, children),
	};
}

describe("useCreateProfessional", () => {
	beforeEach(() => vi.clearAllMocks());

	it("calls create with data", async () => {
		mockCreate.mockResolvedValueOnce(professional as never);
		const { wrapper } = makeWrapper();
		const { result } = renderHook(() => useCreateProfessional(), { wrapper });
		const data = { name: "Dr. Costa", specialty: "Ortopedia" };
		await act(async () => {
			result.current.mutate(data as never);
		});
		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(mockCreate).toHaveBeenCalledWith(data);
	});

	it("invalida applicationKeys.status() após criação bem-sucedida", async () => {
		mockCreate.mockResolvedValueOnce(professional as never);
		const { qc, wrapper } = makeWrapper();
		const invalidateSpy = vi.spyOn(qc, "invalidateQueries");

		const { result } = renderHook(() => useCreateProfessional(), { wrapper });
		await act(async () => {
			result.current.mutate({
				profession: "MEDICO",
				specialty: "CARDIOLOGIA",
				licenseNumber: "CRM/SP 123456",
			} as never);
		});
		await waitFor(() => expect(result.current.isSuccess).toBe(true));

		const calledKeys = invalidateSpy.mock.calls.map(
			([opts]) => (opts as { queryKey: unknown }).queryKey,
		);
		expect(calledKeys).toContainEqual(applicationKeys.status());
	});
});
