import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));
vi.mock("@/lib/api/professionals/professional-profile.api", () => ({
	professionalProfileApi: {
		update: vi.fn(),
		delete: vi.fn(),
	},
}));

import { applicationKeys } from "@/components/professionals/hooks";
import { professionalProfileApi } from "@/lib/api/professionals/professional-profile.api";
import { useUpdateProfessional } from "./use-update-professional";

const mockUpdate = vi.mocked(professionalProfileApi.update);

const professional = {
	id: "prof-1",
	name: "Dr. Silva",
	specialty: "Cardiologia",
};

function wrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return ({ children }: { children: React.ReactNode }) =>
		createElement(QueryClientProvider, { client: qc }, children);
}

describe("useUpdateProfessional", () => {
	beforeEach(() => vi.clearAllMocks());

	it("calls update with professionalId and data", async () => {
		mockUpdate.mockResolvedValueOnce(professional as never);
		const { result } = renderHook(() => useUpdateProfessional(), {
			wrapper: wrapper(),
		});
		const data = { name: "Dr. Silva Atualizado" };
		await act(async () => {
			result.current.mutate({ professionalId: "prof-1", data: data as never });
		});
		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(mockUpdate).toHaveBeenCalledWith("prof-1", data);
	});

	it("invalida o perfil que preenche o formulário das configurações", async () => {
		mockUpdate.mockResolvedValueOnce(professional as never);
		const qc = new QueryClient();
		qc.setQueryData(applicationKeys.status(), professional);
		const { result } = renderHook(() => useUpdateProfessional(), {
			wrapper: ({ children }: { children: React.ReactNode }) =>
				createElement(QueryClientProvider, { client: qc }, children),
		});

		await act(async () => {
			await result.current.mutateAsync({
				professionalId: "prof-1",
				data: {} as never,
			});
		});

		expect(qc.getQueryState(applicationKeys.status())?.isInvalidated).toBe(
			true,
		);
	});
});
