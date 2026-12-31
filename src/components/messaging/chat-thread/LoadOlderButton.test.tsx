import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LoadOlderButton } from "./LoadOlderButton";

describe("LoadOlderButton", () => {
	it("não renderiza nada quando não há mais páginas", () => {
		const { container } = render(
			<LoadOlderButton
				hasMore={false}
				isLoading={false}
				onLoadOlder={vi.fn()}
			/>,
		);
		expect(container).toBeEmptyDOMElement();
	});

	it("chama onLoadOlder ao clicar", async () => {
		const onLoadOlder = vi.fn();
		render(
			<LoadOlderButton hasMore isLoading={false} onLoadOlder={onLoadOlder} />,
		);
		await userEvent.click(screen.getByText("Carregar mensagens anteriores"));
		expect(onLoadOlder).toHaveBeenCalledTimes(1);
	});

	it("fica desabilitado enquanto carrega", () => {
		render(<LoadOlderButton hasMore isLoading onLoadOlder={vi.fn()} />);
		expect(screen.getByText("Carregando...")).toBeDisabled();
	});
});
