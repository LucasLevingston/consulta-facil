import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ServiceForm", () => ({
	ServiceForm: ({ onClose }: { onClose: () => void }) => (
		<div>
			<span>ServiceForm</span>
			<button type="button" onClick={onClose}>
				Fechar
			</button>
		</div>
	),
}));

import { NewServiceButton } from "./NewServiceButton";

describe("NewServiceButton", () => {
	it("renders Novo serviço button", () => {
		render(<NewServiceButton />);
		expect(
			screen.getByRole("button", { name: /Novo serviço/i }),
		).toBeInTheDocument();
	});

	it("opens dialog when button is clicked", async () => {
		render(<NewServiceButton />);
		await userEvent.click(
			screen.getByRole("button", { name: /Novo serviço/i }),
		);
		expect(screen.getByText("ServiceForm")).toBeInTheDocument();
	});

	it("renders dialog title when open", async () => {
		render(<NewServiceButton />);
		await userEvent.click(
			screen.getByRole("button", { name: /Novo serviço/i }),
		);
		expect(
			screen.getByRole("heading", { name: "Novo serviço" }),
		).toBeInTheDocument();
	});
});
