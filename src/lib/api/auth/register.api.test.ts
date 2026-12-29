import { describe, expect, it, vi } from "vitest";
import { api } from "@/config/api";
import type { RegisterInput } from "@/lib/schemas/auth/register.schema";
import { registerApi } from "./register.api";

vi.mock("@/config/api", () => ({ api: { post: vi.fn() } }));

describe("registerApi", () => {
	it("envia a versão dos termos aceitos no cadastro", async () => {
		vi.mocked(api.post).mockResolvedValue({ data: {} });

		await registerApi({ email: "teste@example.com" } as RegisterInput);

		expect(api.post).toHaveBeenCalledWith("/auth/register", {
			email: "teste@example.com",
			acceptedTermsVersion: "1",
		});
	});
});
