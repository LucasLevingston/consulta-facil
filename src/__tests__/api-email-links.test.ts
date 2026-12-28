import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config.mjs";

/** Caminhos que a API monta em `${APP_URL}` para os e-mails. */
const EMAIL_PATHS = ["/reset-password", "/planos", "/auth/magic-link/verify"];

describe("links dos e-mails da API", () => {
	it.each(EMAIL_PATHS)("%s leva a uma página existente", async (emailPath) => {
		const redirects = (await nextConfig.redirects?.()) ?? [];
		const target =
			redirects.find((redirect) => redirect.source === emailPath)
				?.destination ?? emailPath;

		expect(existsSync(path.resolve("src/app", `.${target}`, "page.tsx"))).toBe(
			true,
		);
	});
});
