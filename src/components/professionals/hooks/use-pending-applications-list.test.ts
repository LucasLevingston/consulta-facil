import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/professionals", () => ({
	professionalApplicationsRepository: { getPendingApplications: vi.fn() },
}));

import { professionalApplicationsRepository } from "@/features/professionals";
import { usePendingApplicationsList } from "./use-pending-applications-list";

describe("usePendingApplicationsList", () => {
	it("junta as solicitações de todas as páginas", async () => {
		vi.mocked(
			professionalApplicationsRepository.getPendingApplications,
		).mockImplementation(
			async (p: number) =>
				(p === 0
					? {
							content: Array.from({ length: 100 }, (_, i) => ({ id: `a${i}` })),
							totalPages: 2,
						}
					: { content: [{ id: "last" }], totalPages: 2 }) as never,
		);
		const qc = new QueryClient({
			defaultOptions: { queries: { retry: false } },
		});
		const { result } = renderHook(() => usePendingApplicationsList(), {
			wrapper: ({ children }: { children: React.ReactNode }) =>
				createElement(QueryClientProvider, { client: qc }, children),
		});
		await waitFor(() => expect(result.current.data).toHaveLength(101));
		expect(
			professionalApplicationsRepository.getPendingApplications,
		).toHaveBeenCalledTimes(2);
	});
});
