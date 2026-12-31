import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockLogout = vi.hoisted(() => vi.fn());
const mockClear = vi.hoisted(() => vi.fn());
const mockDelete = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("@/components/auth/hooks/use-logout", () => ({
	useLogout: () => mockLogout,
}));
vi.mock("@/lib/query/get-query-client", () => ({
	getQueryClient: () => ({ clear: mockClear }),
}));
vi.mock("@/features/users", () => ({
	usersRepository: { deleteMyAccount: mockDelete },
}));

import { useDeleteMyAccount } from "./use-delete-my-account";

function wrapper({ children }: { children: ReactNode }) {
	const qc = new QueryClient({
		defaultOptions: { mutations: { retry: false } },
	});
	return createElement(QueryClientProvider, { client: qc }, children);
}

describe("useDeleteMyAccount", () => {
	beforeEach(() => vi.clearAllMocks());

	it("clears the query cache after the account is deleted", async () => {
		mockDelete.mockResolvedValueOnce(undefined);
		const { result } = renderHook(() => useDeleteMyAccount(), { wrapper });
		result.current.mutate();
		await waitFor(() => expect(mockLogout).toHaveBeenCalled());
		expect(mockClear).toHaveBeenCalledTimes(1);
	});

	it("keeps the cache when the deletion fails", async () => {
		mockDelete.mockRejectedValueOnce(new Error("500"));
		const { result } = renderHook(() => useDeleteMyAccount(), { wrapper });
		result.current.mutate();
		await waitFor(() => expect(result.current.isError).toBe(true));
		expect(mockClear).not.toHaveBeenCalled();
	});
});
