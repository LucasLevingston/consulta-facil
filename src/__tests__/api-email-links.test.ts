import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config.mjs";

/** Caminhos que a API monta em `${APP_URL}` para os e-mails. */
const EMAIL_PATHS = ["/reset-password", "/planos", "/auth/magic-link/verify"];

describe("links dos e-mails da API", () => {
	it("tem uma regra só por endereço, e /planos abre a assinatura", async () => {
		const redirects = (await nextConfig.redirects?.()) ?? [];
		const sources = redirects.map((redirect) => redirect.source);

		expect(new Set(sources).size).toBe(sources.length);
		expect(redirects.find((r) => r.source === "/planos")?.destination).toBe(
			"/settings/billing",
		);
	});

	it.each(EMAIL_PATHS)("%s leva a uma página existente", async (emailPath) => {
		const redirects = (await nextConfig.redirects?.()) ?? [];
		const target =
			redirects.find((redirect) => redirect.source === emailPath)
				?.destination ?? emailPath;

		// Grupos de rota como (protected) não aparecem no endereço.
		const exists = ["src/app", "src/app/(protected)"].some((root) =>
			existsSync(path.resolve(root, `.${target}`, "page.tsx")),
		);

		expect(exists).toBe(true);
	});
});
