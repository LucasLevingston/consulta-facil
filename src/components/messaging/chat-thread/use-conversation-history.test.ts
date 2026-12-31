import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/conversations/conversations.api", () => ({
	conversationsApi: {
		list: vi.fn(),
		getHistory: vi.fn().mockResolvedValue({ content: [], totalPages: 0 }),
		getOrCreate: vi.fn(),
		markAsRead: vi.fn(),
	},
}));

import { useConversationHistory } from "./use-conversation-history";

function wrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return ({ children }: { children: React.ReactNode }) =>
		createElement(QueryClientProvider, { client: qc }, children);
}

describe("useConversationHistory", () => {
	beforeEach(() => vi.clearAllMocks());

	it("with id returns data and isLoading", () => {
		const { result } = renderHook(() => useConversationHistory("conv-1"), {
			wrapper: wrapper(),
		});
		expect(result.current).toHaveProperty("data");
		expect(result.current).toHaveProperty("isLoading");
	});

	it("with null id stays disabled", () => {
		const { result } = renderHook(() => useConversationHistory(null), {
			wrapper: wrapper(),
		});
		expect(result.current.fetchStatus).toBe("idle");
	});
});

describe("useConversationHistory paging", () => {
	it("sinaliza próxima página enquanto houver páginas mais antigas", async () => {
		const { conversationsApi } = await import(
			"@/lib/api/conversations/conversations.api"
		);
		vi.mocked(conversationsApi.getHistory).mockResolvedValueOnce({
			content: [],
			number: 0,
			totalPages: 3,
			totalElements: 90,
		});
		const { result } = renderHook(() => useConversationHistory("conv-2"), {
			wrapper: wrapper(),
		});
		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(result.current.hasNextPage).toBe(true);
	});
});
