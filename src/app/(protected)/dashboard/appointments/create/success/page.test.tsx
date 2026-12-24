import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
	default: (props: unknown) => <div data-testid="next-image">Image</div>,
}));

vi.mock("@/components/logo", () => ({
	Logo: () => <div data-testid="logo">Logo</div>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		asChild,
	}: {
		children: React.ReactNode;
		asChild?: boolean;
	}) => (
		<button type="button" data-testid="success-button">
			{children}
		</button>
	),
}));

import RequestSuccess from "./page";

describe("RequestSuccess (Success Page)", () => {
	it("renders main container", () => {
		const { container } = render(<RequestSuccess />);
		const main = container.querySelector(".flex");
		expect(main).toBeInTheDocument();
	});

	it("renders logo component", () => {
		render(<RequestSuccess />);
		expect(screen.getByTestId("logo")).toBeInTheDocument();
	});

	it("renders success image", () => {
		render(<RequestSuccess />);
		expect(screen.getByTestId("next-image")).toBeInTheDocument();
	});

	it("renders success heading", () => {
		render(<RequestSuccess />);
		expect(
			screen.getByRole("heading", {
				name: /Sua.*solicitação de consulta.*foi enviada com sucesso/i,
			}),
		).toBeInTheDocument();
	});

	it("renders highlighted success text in heading", () => {
		render(<RequestSuccess />);
		expect(screen.getByText("solicitação de consulta")).toBeInTheDocument();
	});

	it("renders confirmation message", () => {
		render(<RequestSuccess />);
		expect(
			screen.getByText(/Entraremos em contato em breve para confirmar/i),
		).toBeInTheDocument();
	});

	it("renders new appointment button", () => {
		render(<RequestSuccess />);
		expect(screen.getByTestId("success-button")).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Nova Consulta/i }),
		).toBeInTheDocument();
	});

	it("renders success section with flex container", () => {
		const { container } = render(<RequestSuccess />);
		const section = container.querySelector("section");
		expect(section?.className).toMatch(/flex/);
		expect(section?.className).toMatch(/flex-col/);
	});

	it("renders proper padding classes on main container", () => {
		const { container } = render(<RequestSuccess />);
		const main = container.querySelector(".flex");
		expect(main?.className).toMatch(/px-\[5%\]/);
	});
});
