import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

import { restoreUnsent } from "./restore-unsent";

describe("restoreUnsent", () => {
	beforeEach(() => vi.clearAllMocks());

	it("restaura o texto quando o campo está vazio e mostra um toast", () => {
		let value = "";
		const setInput = vi.fn((update: (current: string) => string) => {
			value = update(value);
		});
		restoreUnsent("Oi", setInput);
		expect(value).toBe("Oi");
		expect(toast.error).toHaveBeenCalledTimes(1);
	});

	it("não sobrescreve o que o usuário já digitou de novo", () => {
		let value = "novo texto";
		const setInput = vi.fn((update: (current: string) => string) => {
			value = update(value);
		});
		restoreUnsent("Oi", setInput);
		expect(value).toBe("novo texto");
	});
});
