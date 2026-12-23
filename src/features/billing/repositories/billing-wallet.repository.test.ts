import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/billing/referral.api", () => ({
	referralApi: {
		myStats: vi.fn(),
		regenerate: vi.fn(),
		adminListAll: vi.fn(),
	},
}));

vi.mock("@/lib/api/billing/wallet.api", () => ({
	walletApi: {
		myWallet: vi.fn(),
		myTransactions: vi.fn(),
		adminListAll: vi.fn(),
		adminGetWallet: vi.fn(),
		adminGetTransactions: vi.fn(),
	},
}));

import { referralApi } from "@/lib/api/billing/referral.api";
import { walletApi } from "@/lib/api/billing/wallet.api";
import { billingWalletRepository } from "./billing-wallet.repository";

const mockMyStats = vi.mocked(referralApi.myStats);
const mockRegenerate = vi.mocked(referralApi.regenerate);
const mockAdminListAllReferrals = vi.mocked(referralApi.adminListAll);
const mockMyWallet = vi.mocked(walletApi.myWallet);
const mockMyTransactions = vi.mocked(walletApi.myTransactions);
const mockAdminListAllWallets = vi.mocked(walletApi.adminListAll);
const mockAdminGetWallet = vi.mocked(walletApi.adminGetWallet);
const mockAdminGetTransactions = vi.mocked(walletApi.adminGetTransactions);

const mockReferralStats = {
	code: "REF-123",
	totalReferrals: 5,
	totalEarnings: 150.0,
	pendingBalance: 75.0,
};

const mockWallet = {
	id: "wallet-1",
	userId: "user-1",
	balance: 100.0,
	currency: "BRL",
};

const mockTransaction = {
	id: "txn-1",
	walletId: "wallet-1",
	amount: 50.0,
	type: "CREDIT",
	description: "Referral earnings",
	createdAt: "2026-05-20T10:00:00Z",
};

describe("billingWalletRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getMyReferralStats", () => {
		it("chama referralApi.myStats e retorna estatísticas de referência", async () => {
			mockMyStats.mockResolvedValueOnce(mockReferralStats);

			const result = await billingWalletRepository.getMyReferralStats();

			expect(mockMyStats).toHaveBeenCalled();
			expect(result).toEqual(mockReferralStats);
		});

		it("propagates erro do referralApi.myStats", async () => {
			const error = new Error("API Error");
			mockMyStats.mockRejectedValueOnce(error);

			await expect(
				billingWalletRepository.getMyReferralStats(),
			).rejects.toThrow("API Error");
		});
	});

	describe("regenerateReferralCode", () => {
		it("chama referralApi.regenerate e retorna novo código", async () => {
			const newStats = { ...mockReferralStats, code: "REF-456" };
			mockRegenerate.mockResolvedValueOnce(newStats);

			const result = await billingWalletRepository.regenerateReferralCode();

			expect(mockRegenerate).toHaveBeenCalled();
			expect(result).toEqual(newStats);
		});

		it("propagates erro do referralApi.regenerate", async () => {
			const error = new Error("Forbidden");
			mockRegenerate.mockRejectedValueOnce(error);

			await expect(
				billingWalletRepository.regenerateReferralCode(),
			).rejects.toThrow("Forbidden");
		});
	});

	describe("adminListReferrals", () => {
		it("chama referralApi.adminListAll e retorna lista de referências", async () => {
			const referrals = [mockReferralStats];
			mockAdminListAllReferrals.mockResolvedValueOnce(referrals);

			const result = await billingWalletRepository.adminListReferrals();

			expect(mockAdminListAllReferrals).toHaveBeenCalled();
			expect(result).toEqual(referrals);
		});

		it("propagates erro do referralApi.adminListAll", async () => {
			const error = new Error("Unauthorized");
			mockAdminListAllReferrals.mockRejectedValueOnce(error);

			await expect(
				billingWalletRepository.adminListReferrals(),
			).rejects.toThrow("Unauthorized");
		});
	});

	describe("getMyWallet", () => {
		it("chama walletApi.myWallet e retorna carteira", async () => {
			mockMyWallet.mockResolvedValueOnce(mockWallet);

			const result = await billingWalletRepository.getMyWallet();

			expect(mockMyWallet).toHaveBeenCalled();
			expect(result).toEqual(mockWallet);
		});

		it("propagates erro do walletApi.myWallet", async () => {
			const error = new Error("Not Found");
			mockMyWallet.mockRejectedValueOnce(error);

			await expect(billingWalletRepository.getMyWallet()).rejects.toThrow(
				"Not Found",
			);
		});
	});

	describe("getMyWalletTransactions", () => {
		it("chama walletApi.myTransactions e retorna lista de transações", async () => {
			const transactions = [mockTransaction];
			mockMyTransactions.mockResolvedValueOnce(transactions);

			const result = await billingWalletRepository.getMyWalletTransactions();

			expect(mockMyTransactions).toHaveBeenCalled();
			expect(result).toEqual(transactions);
		});

		it("propagates erro do walletApi.myTransactions", async () => {
			const error = new Error("API Error");
			mockMyTransactions.mockRejectedValueOnce(error);

			await expect(
				billingWalletRepository.getMyWalletTransactions(),
			).rejects.toThrow("API Error");
		});
	});

	describe("adminListWallets", () => {
		it("chama walletApi.adminListAll e retorna lista de carteiras", async () => {
			const wallets = [mockWallet];
			mockAdminListAllWallets.mockResolvedValueOnce(wallets);

			const result = await billingWalletRepository.adminListWallets();

			expect(mockAdminListAllWallets).toHaveBeenCalled();
			expect(result).toEqual(wallets);
		});

		it("propagates erro do walletApi.adminListAll", async () => {
			const error = new Error("Unauthorized");
			mockAdminListAllWallets.mockRejectedValueOnce(error);

			await expect(billingWalletRepository.adminListWallets()).rejects.toThrow(
				"Unauthorized",
			);
		});
	});

	describe("getUserWallet", () => {
		it("chama walletApi.adminGetWallet com o userId correto", async () => {
			mockAdminGetWallet.mockResolvedValueOnce(mockWallet);

			const result = await billingWalletRepository.getUserWallet("user-1");

			expect(mockAdminGetWallet).toHaveBeenCalledWith("user-1");
			expect(result).toEqual(mockWallet);
		});

		it("propagates erro do walletApi.adminGetWallet", async () => {
			const error = new Error("Not Found");
			mockAdminGetWallet.mockRejectedValueOnce(error);

			await expect(
				billingWalletRepository.getUserWallet("user-1"),
			).rejects.toThrow("Not Found");
		});
	});

	describe("getUserWalletTransactions", () => {
		it("chama walletApi.adminGetTransactions com o userId correto", async () => {
			const transactions = [mockTransaction];
			mockAdminGetTransactions.mockResolvedValueOnce(transactions);

			const result =
				await billingWalletRepository.getUserWalletTransactions("user-1");

			expect(mockAdminGetTransactions).toHaveBeenCalledWith("user-1");
			expect(result).toEqual(transactions);
		});

		it("propagates erro do walletApi.adminGetTransactions", async () => {
			const error = new Error("API Error");
			mockAdminGetTransactions.mockRejectedValueOnce(error);

			await expect(
				billingWalletRepository.getUserWalletTransactions("user-1"),
			).rejects.toThrow("API Error");
		});
	});
});
