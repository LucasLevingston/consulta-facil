import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import TermsOfServicePage from "./page";

describe("TermsOfServicePage", () => {
	afterEach(() => vi.unstubAllEnvs());

	it("não inventa razão social nem e-mail quando não configurados", () => {
		render(<TermsOfServicePage />);
		expect(document.body.textContent).not.toMatch(/Ltda|consultafacil\.com/);
		expect(document.body.textContent).toContain(
			"[NOME DO RESPONSÁVEL A DEFINIR]",
		);
	});

	it("usa os dados legais das variáveis de ambiente", () => {
		vi.stubEnv("NEXT_PUBLIC_LEGAL_ENTITY_NAME", "Empresa Fictícia de Teste");
		vi.stubEnv("NEXT_PUBLIC_CONTACT_EMAIL", "contato@example.com");
		render(<TermsOfServicePage />);
		expect(document.body.textContent).toContain("Empresa Fictícia de Teste");
		for (const link of screen.getAllByRole("link", {
			name: "contato@example.com",
		})) {
			expect(link).toHaveAttribute("href", "mailto:contato@example.com");
		}
	});

	it("diz que o encerramento da conta mantém os registros", () => {
		render(<TermsOfServicePage />);
		expect(document.body.textContent).toContain("os registros são mantidos");
	});

	it("tem cláusula de tratamento de dados pela plataforma como operadora", () => {
		render(<TermsOfServicePage />);
		const text = document.body.textContent ?? "";
		for (const term of [
			"operadora",
			"instruções",
			"sigilo",
			"segurança",
			"incidente",
			"exportação",
		]) {
			expect(text).toContain(term);
		}
	});
});
