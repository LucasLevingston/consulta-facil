import { afterEach, describe, expect, it, vi } from "vitest";

const load = async () => {
	vi.resetModules();
	return import("./site");
};

describe("site", () => {
	afterEach(() => vi.unstubAllEnvs());

	it("usa localhost sem variáveis e não inventa e-mail de contato", async () => {
		vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
		vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
		const site = await load();
		expect(site.SITE_URL).toBe("http://localhost:3000");
		expect(site.CONTACT_EMAIL).toBeUndefined();
	});

	it("usa o domínio de produção da Vercel", async () => {
		vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
		vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "app.example.org");
		expect((await load()).SITE_URL).toBe("https://app.example.org");
	});

	it("prioriza as variáveis configuradas", async () => {
		vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://site.example.org");
		vi.stubEnv("NEXT_PUBLIC_CONTACT_EMAIL", "ola@example.org");
		const site = await load();
		expect(site.SITE_URL).toBe("https://site.example.org");
		expect(site.CONTACT_EMAIL).toBe("ola@example.org");
	});
});
