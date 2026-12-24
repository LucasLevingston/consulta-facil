import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		type,
		disabled,
		className,
		children,
		onClick,
	}: {
		type: string;
		disabled: boolean;
		className: string;
		children: React.ReactNode;
		onClick?: () => void;
	}) => (
		<button
			type={type as "submit"}
			disabled={disabled}
			className={className}
			onClick={onClick}
		>
			{children}
		</button>
	),
}));

import SubmitButton from "./SubmitButton";

describe("SubmitButton", () => {
	it("renders button with submit type", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);

		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("type", "submit");
	});

	it("displays children when not loading", () => {
		render(<SubmitButton isLoading={false}>Fazer Login</SubmitButton>);

		expect(screen.getByText("Fazer Login")).toBeInTheDocument();
	});

	it("displays loading text when isLoading is true", () => {
		render(<SubmitButton isLoading={true}>Enviar</SubmitButton>);

		expect(screen.getByText("Carregando...")).toBeInTheDocument();
	});

	it("disables button when isLoading is true", () => {
		render(<SubmitButton isLoading={true}>Enviar</SubmitButton>);

		const button = screen.getByRole("button");
		expect(button).toBeDisabled();
	});

	it("enables button when isLoading is false", () => {
		render(<SubmitButton isLoading={false}>Enviar</SubmitButton>);

		const button = screen.getByRole("button");
		expect(button).not.toBeDisabled();
	});

	it("displays loading spinner when isLoading is true", () => {
		const { container } = render(
			<SubmitButton isLoading={true}>Submit</SubmitButton>,
		);

		const spinnerContainer = container.querySelector("span");
		expect(spinnerContainer).toBeInTheDocument();
		expect(spinnerContainer).toHaveClass("flex");
		expect(spinnerContainer).toHaveClass("gap-2");
	});

	it("applies default styling classes", () => {
		const { container } = render(
			<SubmitButton isLoading={false}>Enviar</SubmitButton>,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("h-12");
		expect(button).toHaveClass("w-full");
		expect(button).toHaveClass("rounded-xl");
		expect(button).toHaveClass("bg-primary");
		expect(button).toHaveClass("font-semibold");
	});

	it("accepts custom className prop", () => {
		const { container } = render(
			<SubmitButton isLoading={false} className="custom-class">
				Enviar
			</SubmitButton>,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("custom-class");
	});

	it("combines default and custom classes", () => {
		const { container } = render(
			<SubmitButton isLoading={false} className="mt-4 mb-2">
				Enviar
			</SubmitButton>,
		);

		const button = container.querySelector("button");
		expect(button).toHaveClass("h-12");
		expect(button).toHaveClass("mt-4");
		expect(button).toHaveClass("mb-2");
	});

	it("hides loading text when isLoading is false", () => {
		render(<SubmitButton isLoading={false}>Registrar</SubmitButton>);

		expect(screen.queryByText("Carregando...")).not.toBeInTheDocument();
	});

	it("renders different children text", () => {
		const { rerender } = render(
			<SubmitButton isLoading={false}>Texto 1</SubmitButton>,
		);

		expect(screen.getByText("Texto 1")).toBeInTheDocument();

		rerender(<SubmitButton isLoading={false}>Texto 2</SubmitButton>);

		expect(screen.queryByText("Texto 1")).not.toBeInTheDocument();
		expect(screen.getByText("Texto 2")).toBeInTheDocument();
	});

	it("transitions from loading to ready state", () => {
		const { rerender } = render(
			<SubmitButton isLoading={true}>Enviar</SubmitButton>,
		);

		let button = screen.getByRole("button");
		expect(button).toBeDisabled();
		expect(screen.getByText("Carregando...")).toBeInTheDocument();

		rerender(<SubmitButton isLoading={false}>Enviar</SubmitButton>);

		button = screen.getByRole("button");
		expect(button).not.toBeDisabled();
		expect(screen.getByText("Enviar")).toBeInTheDocument();
	});

	it("renders with text content when children is string", () => {
		render(<SubmitButton isLoading={false}>Click me</SubmitButton>);

		const button = screen.getByRole("button");
		expect(button.textContent).toContain("Click me");
	});
});
