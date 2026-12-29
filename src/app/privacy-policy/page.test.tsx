import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import PrivacyPolicyPage from "./page";

describe("PrivacyPolicyPage", () => {
	afterEach(() => vi.unstubAllEnvs());

	it("lista os fornecedores reais e não lista serviços desligados", () => {
		render(<PrivacyPolicyPage />);
		const text = document.body.textContent ?? "";
		for (const name of ["Cloudflare R2", "SMTP", "Mercado Pago", "Cookies"]) {
			expect(text).toContain(name);
		}
		expect(text).not.toMatch(/Amazon Web Services|Anthropic|Twilio|Daily\.co/);
		expect(text).not.toContain("consultafacil.com");
	});

	it("lista os serviços opcionais quando ligados", () => {
		vi.stubEnv("NEXT_PUBLIC_AI_ENABLED", "true");
		vi.stubEnv("NEXT_PUBLIC_WHATSAPP_ENABLED", "true");
		vi.stubEnv("NEXT_PUBLIC_DAILY_ENABLED", "true");
		render(<PrivacyPolicyPage />);
		expect(document.body.textContent).toMatch(/Daily\.co.*Anthropic.*Twilio/s);
	});

	it("diz que o encerramento da conta mantém os registros", () => {
		render(<PrivacyPolicyPage />);
		const text = document.body.textContent ?? "";
		expect(text).toContain("os registros são mantidos");
		expect(text).not.toContain("Enquanto a conta existir");
	});

	it("explica a guarda do prontuário e a anonimização", () => {
		render(<PrivacyPolicyPage />);
		const text = document.body.textContent ?? "";
		expect(text).toContain("sessões e a foto de perfil são apagadas");
		expect(text).toContain("(Lei nº 13.787/2018)");
		expect(text).toContain("Sem registros clínicos");
	});

	it("usa tutela da saúde e obrigação legal, não consentimento, para dados de saúde", () => {
		render(<PrivacyPolicyPage />);
		const text = document.body.textContent ?? "";
		expect(text).toContain("art. 11, II, f");
		expect(text).toContain("art. 11, II, a");
		expect(text).not.toMatch(/art\. 11, I\)/);
	});

	it("separa controlador e operadora e informa prazos", () => {
		render(<PrivacyPolicyPage />);
		const text = document.body.textContent ?? "";
		expect(text).toContain("a plataforma é operadora");
		expect(text).toContain("20 anos a partir do último registro");
		expect(text).toContain("até 15 dias");
		expect(text).toContain("até 3 dias úteis");
		expect(text).toContain("Resolução CD/ANPD nº 15/2024");
		expect(text).not.toMatch(/cláusulas-padrão/i);
	});
});
