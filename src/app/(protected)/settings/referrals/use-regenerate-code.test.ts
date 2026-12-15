import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("@/features/billing/repositories/billing-wallet.repository", () => ({
	billingWalletRepository: {
		regenerateReferralCode: vi.fn(),
	},
}));

import { toast } from "sonner";
import { billingWalletRepository } from "@/features/billing/repositories/billing-wallet.repository";
import { useRegenerateCode } from "./use-regenerate-code";

const mockRegenerateReferralCode = vi.mocked(
	billingWalletRepository.regenerateReferralCode,
);

function wrapper() {
	const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return {
		wrapper: ({ children }: { children: React.ReactNode }) =>
			createElement(QueryClientProvider, { client: qc }, children),
		qc,
	};
}

describe("useRegenerateCode", () => {
	beforeEach(() => vi.clearAllMocks());

	it("regenera o codigo de indicacao e invalida referral-stats-me", async () => {
		const { qc, wrapper: w } = wrapper();
		const invalidateSpy = vi.spyOn(qc, "invalidateQueries");
		mockRegenerateReferralCode.mockResolvedValueOnce({
			code: "NEWCODE",
		} as never);
		const { result } = renderHook(() => useRegenerateCode(), { wrapper: w });
		await act(async () => {
			await result.current.mutateAsync();
		});
		expect(mockRegenerateReferralCode).toHaveBeenCalled();
		expect(invalidateSpy).toHaveBeenCalledWith({
			queryKey: ["referral-stats-me"],
		});
	});

	it("mostra toast de sucesso ao regenerar código", async () => {
		const { wrapper: w } = wrapper();
		mockRegenerateReferralCode.mockResolvedValueOnce({
			code: "NEWCODE",
		} as never);
		const { result } = renderHook(() => useRegenerateCode(), { wrapper: w });
		await act(async () => {
			await result.current.mutateAsync();
		});
		await waitFor(() =>
			expect(toast.success).toHaveBeenCalledWith(
				"Novo código de indicação gerado!",
			),
		);
	});

	it("mostra toast de erro quando a regeneração falha", async () => {
		const { wrapper: w } = wrapper();
		mockRegenerateReferralCode.mockRejectedValueOnce(new Error("fail"));
		const { result } = renderHook(() => useRegenerateCode(), { wrapper: w });
		await act(async () => {
			result.current.mutate();
		});
		await waitFor(() =>
			expect(toast.error).toHaveBeenCalledWith("Erro ao gerar novo código."),
		);
	});
});
