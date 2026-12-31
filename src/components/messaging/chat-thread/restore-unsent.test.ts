import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

import { restoreUnsent } from "./restore-unsent";

function inputWith(initial: string) {
	let value = initial;
	const setInput = vi.fn((update: (current: string) => string) => {
		value = update(value);
	});
	return { setInput, read: () => value };
}

describe("restoreUnsent", () => {
	beforeEach(() => vi.clearAllMocks());

	it("restaura o texto quando o campo está vazio e mostra um toast", () => {
		const input = inputWith("");
		restoreUnsent(["Oi"], input.setInput);
		expect(input.read()).toBe("Oi");
		expect(toast.error).toHaveBeenCalledTimes(1);
	});

	it("junta todas as mensagens não enviadas na ordem em que foram enviadas", () => {
		const input = inputWith("");
		restoreUnsent(["Oi", "tudo bem?"], input.setInput);
		expect(input.read()).toBe("Oi tudo bem?");
	});

	it("mantém o que o usuário já digitou de novo, depois do texto restaurado", () => {
		const input = inputWith("novo texto");
		restoreUnsent(["Oi"], input.setInput);
		expect(input.read()).toBe("Oi novo texto");
	});

	it("não faz nada quando não há mensagens", () => {
		const input = inputWith("");
		restoreUnsent([], input.setInput);
		expect(input.setInput).not.toHaveBeenCalled();
		expect(toast.error).not.toHaveBeenCalled();
	});
});
