import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SubmitButton from "./SubmitButton";

describe("SubmitButton - Additional Coverage", () => {
	it("renders button element", () => {
		render(<SubmitButton>Submit</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button).toBeInTheDocument();
	});

	it("displays children text when not loading", () => {
		render(<SubmitButton>Click Me</SubmitButton>);
		expect(screen.getByText("Click Me")).toBeInTheDocument();
	});

	it("displays loading text when isLoading is true", () => {
		render(<SubmitButton isLoading>Submit</SubmitButton>);
		expect(screen.getByText("Carregando...")).toBeInTheDocument();
	});

	it("disables button when loading", () => {
		render(<SubmitButton isLoading>Submit</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button).toBeDisabled();
	});

	it("renders spinner icon when loading", () => {
		const { container } = render(<SubmitButton isLoading>Submit</SubmitButton>);
		const spinnerSvg = container.querySelector("svg");
		expect(spinnerSvg).toBeInTheDocument();
	});

	it("applies custom className to button", () => {
		const { container } = render(
			<SubmitButton className="custom-class">Submit</SubmitButton>,
		);
		const button = container.querySelector("button");
		expect(button).toHaveClass("custom-class");
	});

	it("has type submit by default", () => {
		render(<SubmitButton>Submit</SubmitButton>);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("type", "submit");
	});

	it("has primary styling classes", () => {
		const { container } = render(<SubmitButton>Submit</SubmitButton>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-primary");
		expect(button).toHaveClass("w-full");
	});
});
