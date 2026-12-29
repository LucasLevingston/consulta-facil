import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const push = vi.fn();
const logout = vi.fn();
const exportMyData = vi.fn();
const deleteMyAccount = vi.fn();
const toastError = vi.fn();

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/components/auth/hooks/use-logout", () => ({
	useLogout: () => logout,
}));
vi.mock("@/features/users", () => ({
	usersRepository: {
		exportMyData: () => exportMyData(),
		deleteMyAccount: () => deleteMyAccount(),
	},
}));
vi.mock("sonner", () => ({
	toast: { success: vi.fn(), error: (m: string) => toastError(m) },
}));

import { DataPrivacyCard } from "./DataPrivacyCard";

function renderCard() {
	render(
		<QueryClientProvider client={new QueryClient()}>
			<DataPrivacyCard />
		</QueryClientProvider>,
	);
}

describe("DataPrivacyCard", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		URL.createObjectURL = vi.fn(() => "blob:x");
		URL.revokeObjectURL = vi.fn();
		vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
	});

	it("baixa o arquivo com os dados exportados", async () => {
		exportMyData.mockResolvedValue({ name: "Pessoa Fictícia" });
		renderCard();
		await userEvent.click(
			screen.getByRole("button", { name: "Exportar meus dados" }),
		);
		await waitFor(() =>
			expect(HTMLAnchorElement.prototype.click).toHaveBeenCalled(),
		);
	});

	it("avisa quando a exportação foi feita há menos de uma hora", async () => {
		exportMyData.mockRejectedValue({ response: { status: 429 } });
		renderCard();
		await userEvent.click(
			screen.getByRole("button", { name: "Exportar meus dados" }),
		);
		await waitFor(() =>
			expect(toastError).toHaveBeenCalledWith(
				expect.stringContaining("Aguarde 1 hora"),
			),
		);
	});

	it("só exclui a conta depois da confirmação e encerra a sessão", async () => {
		deleteMyAccount.mockResolvedValue(undefined);
		renderCard();
		await userEvent.click(
			screen.getByRole("button", { name: "Encerrar minha conta" }),
		);
		expect(deleteMyAccount).not.toHaveBeenCalled();
		await userEvent.click(
			await screen.findByRole("button", { name: "Confirmar encerramento" }),
		);
		await waitFor(() => expect(push).toHaveBeenCalledWith("/"));
		expect(logout).toHaveBeenCalled();
	});

	it("não promete apagar o que a API mantém", async () => {
		renderCard();
		await userEvent.click(
			screen.getByRole("button", { name: "Encerrar minha conta" }),
		);
		const text = (await screen.findByRole("alertdialog")).textContent ?? "";
		expect(text).not.toMatch(/foto\) serão removidos/);
		expect(text).toContain("Os registros são mantidos");
		expect(text).not.toMatch(
			/(documentos|mensagens|endereço)[^.]*apagad|exclusão|excluir/i,
		);
	});

	it("explica a guarda do prontuário e a anonimização", async () => {
		renderCard();
		await userEvent.click(
			screen.getByRole("button", { name: "Encerrar minha conta" }),
		);
		const text = (await screen.findByRole("alertdialog")).textContent ?? "";
		expect(text).toContain("sessões e a foto de perfil são apagadas");
		expect(text).toContain("mínimo de 20 anos, Lei nº 13.787/2018");
		expect(text).toContain("Sem registros clínicos");
	});
});
