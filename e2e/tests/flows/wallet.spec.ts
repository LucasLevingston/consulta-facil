import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import { createPatient } from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface Wallet {
	id: string;
	userId: string;
	balance: number | string;
	pendingBalance: number | string;
}

// The API creates the wallet at registration, so a new patient always has one.
test.describe("Carteira do paciente", () => {
	test("cadastro cria carteira zerada e sem transações", async () => {
		const person = await createPatient("CarteiraApi");
		const token = await tokenFor(person);

		const wallet = await apiJson<Wallet>("GET", "/wallet/me", undefined, token);
		expect(wallet.id).toBeTruthy();
		expect(Number(wallet.balance)).toBe(0);
		expect(Number(wallet.pendingBalance)).toBe(0);

		const transactions = await apiJson<unknown[]>(
			"GET",
			"/wallet/me/transactions",
			undefined,
			token,
		);
		expect(transactions).toEqual([]);
	});

	test("tela mostra saldo disponível, pendente e histórico", async ({ as }) => {
		const person = await createPatient("CarteiraTela");
		const page = await as(person);
		await open(page, "/settings/wallet");

		await expect(
			page.getByRole("heading", { name: "Minha Carteira" }).first(),
		).toBeVisible();
		await expect(page.getByText("Disponivel", { exact: true })).toBeVisible();
		await expect(page.getByText("Pendente", { exact: true })).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Histórico" }),
		).toBeVisible();
	});

	test("admin lê a carteira de um paciente; paciente não lista carteiras", async () => {
		const person = await createPatient("CarteiraAdmin");
		const wallet = await apiJson<Wallet>(
			"GET",
			"/wallet/me",
			undefined,
			await tokenFor(person),
		);

		const byUser = await apiJson<Wallet>(
			"GET",
			`/admin/billing/wallets/${wallet.userId}`,
			undefined,
			await tokenFor("admin"),
		);
		expect(byUser.id).toBe(wallet.id);

		const unknown = await apiRequest(
			"GET",
			"/admin/billing/wallets/00000000-0000-0000-0000-000000000000",
			undefined,
			await tokenFor("admin"),
		);
		expect(unknown.status).toBe(404);

		const forbidden = await apiRequest(
			"GET",
			"/admin/billing/wallets",
			undefined,
			await tokenFor(person),
		);
		expect(forbidden.status).toBe(403);
	});
});
