import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SubmitButton from "./SubmitButton";

describe("SubmitButton", () => {
	it("renders children when not loading", () => {
		render(<SubmitButton isLoading={false}>Salvar</SubmitButton>);
		expect(screen.getByText("Salvar")).toBeInTheDocument();
	});

	it("shows loading state text when isLoading=true", () => {
		render(<SubmitButton isLoading={true}>Salvar</SubmitButton>);
		expect(screen.getByText("Carregando...")).toBeInTheDocument();
	});

	it("hides children text when loading", () => {
		render(<SubmitButton isLoading={true}>Salvar</SubmitButton>);
		expect(screen.queryByText("Salvar")).not.toBeInTheDocument();
	});

	it("is disabled when isLoading=true", () => {
		render(<SubmitButton isLoading={true}>Salvar</SubmitButton>);
		expect(screen.getByRole("button")).toBeDisabled();
	});

	it("is not disabled when isLoading=false", () => {
		render(<SubmitButton isLoading={false}>Salvar</SubmitButton>);
		expect(screen.getByRole("button")).not.toBeDisabled();
	});

	it("renders as submit button with type='submit'", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);
		expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
	});

	it("applies custom className", () => {
		render(
			<SubmitButton isLoading={false} className="extra-class">
				Enviar
			</SubmitButton>,
		);
		expect(screen.getByRole("button").className).toContain("extra-class");
	});

	it("renders different children text", () => {
		render(<SubmitButton isLoading={false}>Submeter</SubmitButton>);
		expect(screen.getByText("Submeter")).toBeInTheDocument();
	});

	it("applies default button styling", () => {
		render(<SubmitButton isLoading={false}>Click</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button.className).toContain("h-12");
		expect(button.className).toContain("w-full");
		expect(button.className).toContain("rounded-xl");
		expect(button.className).toContain("bg-primary");
		expect(button.className).toContain("font-semibold");
	});

	it("displays spinner and loading text when loading", () => {
		render(<SubmitButton isLoading={true}>Submit</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button).toHaveTextContent("Carregando...");
		// Check for the spinner container
		const spinner = button.querySelector("span");
		expect(spinner).toHaveClass("flex", "items-center", "gap-2");
	});

	it("renders optional className alongside default styles", () => {
		const { container } = render(
			<SubmitButton isLoading={false} className="mt-4">
				Test
			</SubmitButton>,
		);
		const button = container.querySelector("button");
		expect(button?.className).toContain("mt-4");
		expect(button?.className).toContain("h-12");
	});

	it("transitions smoothly between loading and non-loading states", () => {
		const { rerender } = render(
			<SubmitButton isLoading={false}>Enviar</SubmitButton>,
		);
		expect(screen.getByText("Enviar")).toBeInTheDocument();

		rerender(<SubmitButton isLoading={true}>Enviar</SubmitButton>);
		expect(screen.getByText("Carregando...")).toBeInTheDocument();
		expect(screen.queryByText("Enviar")).not.toBeInTheDocument();
	});
});
