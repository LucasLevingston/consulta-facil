import { render, screen, waitFor } from "@testing-library/react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	useRouter: vi.fn(() => ({ replace: vi.fn() })),
	useSearchParams: vi.fn(() => ({ get: vi.fn(() => "test-token") })),
}));
vi.mock("./use-magic-link-verify", () => ({
	useMagicLinkVerify: vi.fn(),
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("./VerifyStatusIcon", () => ({
	VerifyStatusIcon: ({
		isLoading,
		isSuccess,
	}: {
		isLoading: boolean;
		isSuccess: boolean;
	}) => (
		<span data-testid="status-icon">
			{isLoading ? "loading" : isSuccess ? "success" : "error"}
		</span>
	),
}));

import { useMagicLinkVerify } from "./use-magic-link-verify";
import VerifyContent from "./VerifyContent";

const mockVerify = vi.mocked(useMagicLinkVerify);

describe("VerifyContent", () => {
	it("shows 'Verificando link...' when loading", () => {
		mockVerify.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue({}),
			isPending: true,
			isError: false,
			isSuccess: false,
		} as never);
		render(<VerifyContent />);
		expect(screen.getByText("Verificando link...")).toBeInTheDocument();
	});

	it("shows 'Autenticado!' when success", () => {
		mockVerify.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue({}),
			isPending: false,
			isError: false,
			isSuccess: true,
		} as never);
		render(<VerifyContent />);
		expect(screen.getByText("Autenticado!")).toBeInTheDocument();
	});

	it("shows 'Link inválido' when error", () => {
		mockVerify.mockReturnValue({
			mutateAsync: vi.fn().mockRejectedValue(new Error("bad")),
			isPending: false,
			isError: true,
			isSuccess: false,
		} as never);
		render(<VerifyContent />);
		expect(screen.getByText("Link inválido")).toBeInTheDocument();
	});

	describe("erro na verificação do link", () => {
		beforeEach(() => {
			vi.mocked(toast.error).mockClear();
		});

		async function failWith(error: unknown) {
			mockVerify.mockReturnValue({
				mutateAsync: vi.fn().mockRejectedValue(error),
				isPending: false,
				isError: false,
				isSuccess: false,
			} as never);
			render(<VerifyContent />);
			await waitFor(() => expect(toast.error).toHaveBeenCalled());
		}

		it("diz que o link expirou quando a API responde 401", async () => {
			await failWith({ response: { status: 401 } });
			expect(toast.error).toHaveBeenCalledWith("Link inválido ou expirado.");
		});

		it("pede para aguardar quando recebe 429", async () => {
			await failWith({ response: { status: 429 } });
			expect(toast.error).toHaveBeenCalledWith(
				expect.stringContaining("Muitas tentativas"),
			);
		});

		it("não diz que o link é inválido quando o servidor falha (500)", async () => {
			await failWith({ response: { status: 500 } });
			expect(toast.error).not.toHaveBeenCalledWith(
				"Link inválido ou expirado.",
			);
		});
	});

	describe("sem token na URL", () => {
		it("não fica carregando: avisa e volta para pedir um novo link", async () => {
			const mutateAsync = vi.fn().mockResolvedValue({});
			const replace = vi.fn();
			mockVerify.mockReturnValue({
				mutateAsync,
				isPending: false,
				isError: false,
				isSuccess: false,
			} as never);
			vi.mocked(useSearchParams).mockReturnValueOnce({
				get: vi.fn(() => null),
			} as never);
			vi.mocked(useRouter).mockReturnValueOnce({ replace } as never);

			render(<VerifyContent />);

			await waitFor(() =>
				expect(replace).toHaveBeenCalledWith("/auth/magic-link"),
			);
			expect(mutateAsync).not.toHaveBeenCalled();
			expect(toast.error).toHaveBeenCalled();
		});
	});
});
