import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/appointments", () => ({
	appointmentsRepository: { getBusySlots: vi.fn() },
}));

import { appointmentsRepository } from "@/features/appointments";
import { useProfessionalBusySlots } from "./use-professional-busy-slots";

const mockGetBusySlots = vi.mocked(appointmentsRepository.getBusySlots);

function wrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return ({ children }: { children: React.ReactNode }) =>
		createElement(QueryClientProvider, { client: qc }, children);
}

describe("useProfessionalBusySlots", () => {
	beforeEach(() => vi.clearAllMocks());

	it("consulta os horários ocupados do dia selecionado no formato YYYY-MM-DD", async () => {
		mockGetBusySlots.mockResolvedValueOnce([]);
		const date = new Date(2099, 11, 29);
		const { result } = renderHook(
			() => useProfessionalBusySlots("prof-1", date),
			{ wrapper: wrapper() },
		);
		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(mockGetBusySlots).toHaveBeenCalledWith(
			"prof-1",
			"2099-12-29",
			"2099-12-29",
		);
	});

	it("não consulta dias passados (a API responde 400)", () => {
		renderHook(() => useProfessionalBusySlots("prof-1", new Date(2020, 0, 1)), {
			wrapper: wrapper(),
		});
		expect(mockGetBusySlots).not.toHaveBeenCalled();
	});

	it("não consulta sem data selecionada", () => {
		renderHook(() => useProfessionalBusySlots("prof-1", undefined), {
			wrapper: wrapper(),
		});
		expect(mockGetBusySlots).not.toHaveBeenCalled();
	});
});
