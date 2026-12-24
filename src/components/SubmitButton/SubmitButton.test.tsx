import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SubmitButton from "./SubmitButton";

vi.mock("lucide-react", () => ({
	Loader2: () => <div data-testid="spinner-icon" />,
}));

describe("SubmitButton", () => {
	it("renders button text when not loading", () => {
		render(<SubmitButton isLoading={false}>Salvar</SubmitButton>);
		expect(screen.getByRole("button")).toHaveTextContent("Salvar");
	});

	it("displays loading state with spinner icon and text", () => {
		render(<SubmitButton isLoading>Salvar</SubmitButton>);
		expect(screen.getByRole("button")).toHaveTextContent("Carregando...");
		expect(screen.getByTestId("spinner-icon")).toBeInTheDocument();
	});

	it("hides original button text when in loading state", () => {
		render(<SubmitButton isLoading>Salvar</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button.textContent).not.toContain("Salvar");
		expect(button.textContent).toContain("Carregando...");
	});

	it("disables button when isLoading is true", () => {
		render(<SubmitButton isLoading>Enviar</SubmitButton>);
		expect(screen.getByRole("button")).toBeDisabled();
	});

	it("enables button when isLoading is false", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);
		expect(screen.getByRole("button")).not.toBeDisabled();
	});

	it("renders as submit type button", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("type", "submit");
	});

	it("renders with primary background styling", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button.className).toContain("bg-primary");
		expect(button.className).toContain("font-semibold");
		expect(button.className).toContain("text-background");
	});

	it("renders with consistent height and width sizing", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button.className).toContain("h-12");
		expect(button.className).toContain("w-full");
		expect(button.className).toContain("rounded-xl");
	});

	it("renders with hover state transition", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button.className).toContain("hover:bg-primary/90");
		expect(button.className).toContain("transition-all");
	});

	it("applies custom className prop", () => {
		render(
			<SubmitButton isLoading={false} className="mt-4">
				Enviar
			</SubmitButton>,
		);
		const button = screen.getByRole("button");
		expect(button.className).toContain("mt-4");
	});

	it("combines custom className with default styles", () => {
		render(
			<SubmitButton isLoading={false} className="mt-4 mb-2">
				Enviar
			</SubmitButton>,
		);
		const button = screen.getByRole("button");
		expect(button.className).toContain("mt-4");
		expect(button.className).toContain("mb-2");
		expect(button.className).toContain("h-12");
		expect(button.className).toContain("w-full");
	});

	it("renders spinner container with flex layout when loading", () => {
		render(<SubmitButton isLoading>Enviar</SubmitButton>);
		const spinner_container = screen.getByRole("button").querySelector("span");
		expect(spinner_container).toHaveClass("flex");
		expect(spinner_container).toHaveClass("items-center");
		expect(spinner_container).toHaveClass("gap-2");
	});

	it("supports different button text values", () => {
		const { rerender } = render(
			<SubmitButton isLoading={false}>Salvar</SubmitButton>,
		);
		expect(screen.getByRole("button")).toHaveTextContent("Salvar");

		rerender(<SubmitButton isLoading={false}>Enviar</SubmitButton>);
		expect(screen.getByRole("button")).toHaveTextContent("Enviar");

		rerender(<SubmitButton isLoading={false}>Submeter</SubmitButton>);
		expect(screen.getByRole("button")).toHaveTextContent("Submeter");
	});

	it("transitions from idle to loading state correctly", () => {
		const { rerender } = render(
			<SubmitButton isLoading={false}>Salvar</SubmitButton>,
		);
		expect(screen.getByRole("button")).toHaveTextContent("Salvar");
		expect(screen.getByRole("button")).not.toBeDisabled();

		rerender(<SubmitButton isLoading>Salvar</SubmitButton>);
		expect(screen.getByRole("button")).toHaveTextContent("Carregando...");
		expect(screen.getByRole("button")).toBeDisabled();
	});

	it("transitions from loading to idle state correctly", () => {
		const { rerender } = render(<SubmitButton isLoading>Salvar</SubmitButton>);
		expect(screen.getByRole("button")).toBeDisabled();
		expect(screen.getByRole("button")).toHaveTextContent("Carregando...");

		rerender(<SubmitButton isLoading={false}>Salvar</SubmitButton>);
		expect(screen.getByRole("button")).not.toBeDisabled();
		expect(screen.getByRole("button")).toHaveTextContent("Salvar");
	});

	it("renders with semibold font weight", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button.className).toContain("font-semibold");
	});

	it("accepts and renders React nodes as children", () => {
		render(
			<SubmitButton isLoading={false}>
				<strong>Enviar Formulário</strong>
			</SubmitButton>,
		);
		expect(screen.getByRole("button")).toHaveTextContent("Enviar Formulário");
	});
});
