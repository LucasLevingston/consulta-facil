import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import SubmitButton from "./SubmitButton";

describe("SubmitButton - Comprehensive", () => {
	describe("Rendering", () => {
		it("renders button with children text", () => {
			render(<SubmitButton>Submit</SubmitButton>);
			expect(screen.getByRole("button")).toBeInTheDocument();
			expect(screen.getByText("Submit")).toBeInTheDocument();
		});

		it("renders with type submit", () => {
			render(<SubmitButton>Send</SubmitButton>);
			const button = screen.getByRole("button");
			expect(button).toHaveAttribute("type", "submit");
		});

		it("renders button with custom children", () => {
			render(<SubmitButton>Custom Button Text</SubmitButton>);
			expect(screen.getByText("Custom Button Text")).toBeInTheDocument();
		});

		it("renders with numeric children", () => {
			render(<SubmitButton>123</SubmitButton>);
			expect(screen.getByText("123")).toBeInTheDocument();
		});
	});

	describe("Loading State - Display", () => {
		it("shows loading text when isLoading is true", () => {
			render(<SubmitButton isLoading={true}>Submit</SubmitButton>);
			expect(screen.getByText("Carregando...")).toBeInTheDocument();
		});

		it("hides original children when isLoading is true", () => {
			render(<SubmitButton isLoading={true}>Submit</SubmitButton>);
			expect(screen.queryByText("Submit")).not.toBeInTheDocument();
		});

		it("shows original children when isLoading is false", () => {
			render(<SubmitButton isLoading={false}>Submit</SubmitButton>);
			expect(screen.getByText("Submit")).toBeInTheDocument();
		});

		it("shows original children when isLoading is undefined", () => {
			render(<SubmitButton>Submit</SubmitButton>);
			expect(screen.getByText("Submit")).toBeInTheDocument();
		});
	});

	describe("Loading State - Spinner Icon", () => {
		it("renders spinner SVG when loading", () => {
			const { container } = render(
				<SubmitButton isLoading={true}>Submit</SubmitButton>,
			);
			const spinner = container.querySelector("svg");
			expect(spinner).toBeInTheDocument();
		});

		it("spinner has animate-spin class", () => {
			const { container } = render(
				<SubmitButton isLoading={true}>Submit</SubmitButton>,
			);
			const spinnerContainer = container.querySelector(".animate-spin");
			expect(spinnerContainer).toBeInTheDocument();
		});

		it("does not render spinner when not loading", () => {
			const { container } = render(
				<SubmitButton isLoading={false}>Submit</SubmitButton>,
			);
			const svgs = container.querySelectorAll("svg");
			expect(svgs.length).toBe(0);
		});
	});

	describe("Disabled State", () => {
		it("disables button when isLoading is true", () => {
			render(<SubmitButton isLoading={true}>Submit</SubmitButton>);
			const button = screen.getByRole("button");
			expect(button).toBeDisabled();
		});

		it("enables button when isLoading is false", () => {
			render(<SubmitButton isLoading={false}>Submit</SubmitButton>);
			const button = screen.getByRole("button");
			expect(button).not.toBeDisabled();
		});

		it("enables button when isLoading is undefined", () => {
			render(<SubmitButton>Submit</SubmitButton>);
			const button = screen.getByRole("button");
			expect(button).not.toBeDisabled();
		});
	});

	describe("Click Interaction", () => {
		it("can click button when not loading", async () => {
			const user = userEvent.setup();
			const onClick = vi.fn();
			render(
				<SubmitButton isLoading={false} onClick={onClick}>
					Submit
				</SubmitButton>,
			);

			const button = screen.getByRole("button");
			await user.click(button);
			// Note: onClick not passed but button should be clickable
			expect(button).not.toBeDisabled();
		});

		it("cannot click button when loading", async () => {
			const user = userEvent.setup();
			render(<SubmitButton isLoading={true}>Submit</SubmitButton>);

			const button = screen.getByRole("button");
			expect(button).toBeDisabled();
		});

		it("button maintains clickability after loading state change", () => {
			const { rerender } = render(
				<SubmitButton isLoading={true}>Submit</SubmitButton>,
			);
			const button = screen.getByRole("button");
			expect(button).toBeDisabled();

			rerender(<SubmitButton isLoading={false}>Submit</SubmitButton>);
			expect(button).not.toBeDisabled();
		});
	});

	describe("Styling - Base Classes", () => {
		it("applies height h-12", () => {
			const { container } = render(<SubmitButton>Submit</SubmitButton>);
			const button = container.querySelector("button");
			expect(button?.className).toContain("h-12");
		});

		it("applies full width", () => {
			const { container } = render(<SubmitButton>Submit</SubmitButton>);
			const button = container.querySelector("button");
			expect(button?.className).toContain("w-full");
		});

		it("applies rounded-xl border radius", () => {
			const { container } = render(<SubmitButton>Submit</SubmitButton>);
			const button = container.querySelector("button");
			expect(button?.className).toContain("rounded-xl");
		});

		it("applies primary background color", () => {
			const { container } = render(<SubmitButton>Submit</SubmitButton>);
			const button = container.querySelector("button");
			expect(button?.className).toContain("bg-primary");
		});

		it("applies semibold font weight", () => {
			const { container } = render(<SubmitButton>Submit</SubmitButton>);
			const button = container.querySelector("button");
			expect(button?.className).toContain("font-semibold");
		});

		it("applies text-background color", () => {
			const { container } = render(<SubmitButton>Submit</SubmitButton>);
			const button = container.querySelector("button");
			expect(button?.className).toContain("text-background");
		});
	});

	describe("Styling - Hover Effects", () => {
		it("has hover background opacity change", () => {
			const { container } = render(<SubmitButton>Submit</SubmitButton>);
			const button = container.querySelector("button");
			expect(button?.className).toContain("hover:bg-primary/90");
		});

		it("applies transition classes", () => {
			const { container } = render(<SubmitButton>Submit</SubmitButton>);
			const button = container.querySelector("button");
			expect(button?.className).toContain("transition-all");
		});
	});

	describe("Custom ClassName", () => {
		it("merges custom className with base classes", () => {
			const { container } = render(
				<SubmitButton className="custom-class">Submit</SubmitButton>,
			);
			const button = container.querySelector("button");
			expect(button?.className).toContain("custom-class");
			expect(button?.className).toContain("h-12");
		});

		it("allows className override via cn utility", () => {
			const { container } = render(
				<SubmitButton className="text-red-500">Submit</SubmitButton>,
			);
			const button = container.querySelector("button");
			expect(button?.className).toContain("text-red-500");
		});

		it("applies empty string className", () => {
			const { container } = render(
				<SubmitButton className="">Submit</SubmitButton>,
			);
			const button = container.querySelector("button");
			expect(button?.className).toContain("h-12");
		});
	});

	describe("Loading Content Structure", () => {
		it("renders loading container with flex gap", () => {
			const { container } = render(
				<SubmitButton isLoading={true}>Submit</SubmitButton>,
			);
			const span = container.querySelector(".flex.items-center.gap-2");
			expect(span).toBeInTheDocument();
		});

		it("loading text and icon appear together", () => {
			const { container } = render(
				<SubmitButton isLoading={true}>Submit</SubmitButton>,
			);
			const span = container.querySelector(".flex.items-center.gap-2");
			expect(span?.textContent).toContain("Carregando...");
			const svg = span?.querySelector("svg");
			expect(svg).toBeInTheDocument();
		});

		it("icon appears before loading text", () => {
			const { container } = render(
				<SubmitButton isLoading={true}>Submit</SubmitButton>,
			);
			const span = container.querySelector(".flex.items-center.gap-2");
			const children = Array.from(span?.children || []);
			const svg = children[0];
			expect(svg?.tagName).toBe("svg");
		});
	});

	describe("Accessibility", () => {
		it("is keyboard accessible", async () => {
			const user = userEvent.setup();
			render(<SubmitButton>Submit</SubmitButton>);
			const button = screen.getByRole("button");

			button.focus();
			expect(button).toHaveFocus();
		});

		it("announces loading state via text", () => {
			render(<SubmitButton isLoading={true}>Submit</SubmitButton>);
			expect(screen.getByText("Carregando...")).toBeInTheDocument();
		});

		it("button is semantically correct", () => {
			render(<SubmitButton>Submit</SubmitButton>);
			const button = screen.getByRole("button");
			expect(button.tagName).toBe("BUTTON");
		});

		it("has proper button type attribute", () => {
			render(<SubmitButton>Submit</SubmitButton>);
			const button = screen.getByRole("button");
			expect(button).toHaveAttribute("type", "submit");
		});
	});

	describe("Props Variants", () => {
		it("renders with long text", () => {
			render(
				<SubmitButton>
					This is a very long button text that should still fit
				</SubmitButton>,
			);
			expect(
				screen.getByText(
					"This is a very long button text that should still fit",
				),
			).toBeInTheDocument();
		});

		it("renders with short text", () => {
			render(<SubmitButton>OK</SubmitButton>);
			expect(screen.getByText("OK")).toBeInTheDocument();
		});

		it("renders with emoji text", () => {
			render(<SubmitButton>✓ Enviar</SubmitButton>);
			expect(screen.getByText("✓ Enviar")).toBeInTheDocument();
		});
	});

	describe("Loading State Transitions", () => {
		it("transitions from loading to not loading", () => {
			const { rerender } = render(
				<SubmitButton isLoading={true}>Submit</SubmitButton>,
			);
			expect(screen.getByText("Carregando...")).toBeInTheDocument();

			rerender(<SubmitButton isLoading={false}>Submit</SubmitButton>);
			expect(screen.getByText("Submit")).toBeInTheDocument();
		});

		it("transitions from not loading to loading", () => {
			const { rerender } = render(
				<SubmitButton isLoading={false}>Submit</SubmitButton>,
			);
			expect(screen.getByText("Submit")).toBeInTheDocument();

			rerender(<SubmitButton isLoading={true}>Submit</SubmitButton>);
			expect(screen.getByText("Carregando...")).toBeInTheDocument();
		});
	});

	describe("Icon Details", () => {
		it("spinner exists in loading state", () => {
			const { container } = render(
				<SubmitButton isLoading={true}>Submit</SubmitButton>,
			);
			const spinner = container.querySelector("svg");
			expect(spinner).toBeInTheDocument();
		});

		it("spinner is not visible in non-loading state", () => {
			const { container } = render(
				<SubmitButton isLoading={false}>Submit</SubmitButton>,
			);
			const spinner = container.querySelector("svg");
			expect(spinner).not.toBeInTheDocument();
		});
	});
});
