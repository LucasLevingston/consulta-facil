import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSeparator,
	FieldSet,
	FieldTitle,
} from "./field";

describe("Field components", () => {
	describe("FieldSet", () => {
		it("should render as fieldset with data-slot attribute", () => {
			const { container } = render(
				<FieldSet data-testid="fieldset">Test</FieldSet>,
			);
			const fieldset = container.querySelector("fieldset");
			expect(fieldset).toBeInTheDocument();
			expect(fieldset).toHaveAttribute("data-slot", "field-set");
		});

		it("should apply custom className", () => {
			const { container } = render(
				<FieldSet className="custom-class">Test</FieldSet>,
			);
			const fieldset = container.querySelector("fieldset");
			expect(fieldset).toHaveClass("custom-class");
		});

		it("should forward additional props", () => {
			const { container } = render(
				<FieldSet id="test-fieldset" aria-label="Test">
					Test
				</FieldSet>,
			);
			const fieldset = container.querySelector("fieldset");
			expect(fieldset).toHaveAttribute("id", "test-fieldset");
			expect(fieldset).toHaveAttribute("aria-label", "Test");
		});
	});

	describe("FieldLegend", () => {
		it("should render as legend with default variant", () => {
			const { container } = render(
				<FieldLegend data-testid="legend">Legend Text</FieldLegend>,
			);
			const legend = container.querySelector("legend");
			expect(legend).toBeInTheDocument();
			expect(legend).toHaveAttribute("data-variant", "legend");
		});

		it("should render with label variant", () => {
			const { container } = render(
				<FieldLegend variant="label">Label Legend</FieldLegend>,
			);
			const legend = container.querySelector("legend");
			expect(legend).toHaveAttribute("data-variant", "label");
		});

		it("should display legend text", () => {
			render(<FieldLegend>My Legend</FieldLegend>);
			expect(screen.getByText("My Legend")).toBeInTheDocument();
		});

		it("should apply custom className with variant", () => {
			const { container } = render(
				<FieldLegend variant="legend" className="custom">
					Test
				</FieldLegend>,
			);
			const legend = container.querySelector("legend");
			expect(legend).toHaveClass("custom");
		});
	});

	describe("FieldGroup", () => {
		it("should render as div with field-group data-slot", () => {
			const { container } = render(
				<FieldGroup data-testid="field-group">Content</FieldGroup>,
			);
			const div = container.querySelector("[data-slot='field-group']");
			expect(div).toBeInTheDocument();
		});

		it("should render as a div element", () => {
			const { container } = render(<FieldGroup>Content</FieldGroup>);
			const div = container.querySelector("[data-slot='field-group']");
			expect(div?.tagName).toBe("DIV");
		});

		it("should forward children", () => {
			render(
				<FieldGroup>
					<span>Child Content</span>
				</FieldGroup>,
			);
			expect(screen.getByText("Child Content")).toBeInTheDocument();
		});

		it("should apply custom className", () => {
			const { container } = render(
				<FieldGroup className="custom-class">Test</FieldGroup>,
			);
			const div = container.querySelector("[data-slot='field-group']");
			expect(div).toHaveClass("custom-class");
		});
	});

	describe("Field", () => {
		it("should render with vertical orientation by default", () => {
			const { container } = render(<Field data-testid="field">Content</Field>);
			const field = container.querySelector("[data-slot='field']");
			expect(field).toHaveAttribute("data-orientation", "vertical");
		});

		it("should render with horizontal orientation", () => {
			const { container } = render(
				<Field orientation="horizontal">Content</Field>,
			);
			const field = container.querySelector("[data-slot='field']");
			expect(field).toHaveAttribute("data-orientation", "horizontal");
		});

		it("should render with responsive orientation", () => {
			const { container } = render(
				<Field orientation="responsive">Content</Field>,
			);
			const field = container.querySelector("[data-slot='field']");
			expect(field).toHaveAttribute("data-orientation", "responsive");
		});

		it("should have role group", () => {
			const { container } = render(<Field>Test</Field>);
			const field = container.querySelector("[data-slot='field']");
			expect(field).toHaveAttribute("role", "group");
		});

		it("should forward children", () => {
			render(
				<Field>
					<span>Test Child</span>
				</Field>,
			);
			expect(screen.getByText("Test Child")).toBeInTheDocument();
		});

		it("should apply custom className", () => {
			const { container } = render(<Field className="custom">Test</Field>);
			const field = container.querySelector("[data-slot='field']");
			expect(field).toHaveClass("custom");
		});
	});

	describe("FieldContent", () => {
		it("should render with field-content data-slot", () => {
			const { container } = render(<FieldContent>Content</FieldContent>);
			const div = container.querySelector("[data-slot='field-content']");
			expect(div).toBeInTheDocument();
		});

		it("should forward children", () => {
			render(
				<FieldContent>
					<span>Test</span>
				</FieldContent>,
			);
			expect(screen.getByText("Test")).toBeInTheDocument();
		});

		it("should apply custom className", () => {
			const { container } = render(
				<FieldContent className="custom-class">Test</FieldContent>,
			);
			const div = container.querySelector("[data-slot='field-content']");
			expect(div).toHaveClass("custom-class");
		});
	});

	describe("FieldLabel", () => {
		it("should render with field-label data-slot", () => {
			const { container } = render(<FieldLabel>Label</FieldLabel>);
			const label = container.querySelector("[data-slot='field-label']");
			expect(label).toBeInTheDocument();
		});

		it("should display label text", () => {
			render(<FieldLabel>My Label</FieldLabel>);
			expect(screen.getByText("My Label")).toBeInTheDocument();
		});

		it("should forward custom className", () => {
			const { container } = render(
				<FieldLabel className="custom">Test</FieldLabel>,
			);
			const label = container.querySelector("[data-slot='field-label']");
			expect(label).toHaveClass("custom");
		});
	});

	describe("FieldTitle", () => {
		it("should render with field-label data-slot", () => {
			const { container } = render(<FieldTitle>Title</FieldTitle>);
			const div = container.querySelector("[data-slot='field-label']");
			expect(div).toBeInTheDocument();
		});

		it("should display title text", () => {
			render(<FieldTitle>Field Title</FieldTitle>);
			expect(screen.getByText("Field Title")).toBeInTheDocument();
		});

		it("should apply custom className", () => {
			const { container } = render(
				<FieldTitle className="custom">Test</FieldTitle>,
			);
			const div = container.querySelector("[data-slot='field-label']");
			expect(div).toHaveClass("custom");
		});
	});

	describe("FieldDescription", () => {
		it("should render as paragraph with field-description data-slot", () => {
			const { container } = render(
				<FieldDescription>Description</FieldDescription>,
			);
			const p = container.querySelector("p[data-slot='field-description']");
			expect(p).toBeInTheDocument();
		});

		it("should display description text", () => {
			render(<FieldDescription>This is a description</FieldDescription>);
			expect(screen.getByText("This is a description")).toBeInTheDocument();
		});

		it("should handle multiple lines", () => {
			render(
				<FieldDescription>
					<span>Line 1</span>
					<span>Line 2</span>
				</FieldDescription>,
			);
			expect(screen.getByText("Line 1")).toBeInTheDocument();
			expect(screen.getByText("Line 2")).toBeInTheDocument();
		});

		it("should apply custom className", () => {
			const { container } = render(
				<FieldDescription className="custom">Test</FieldDescription>,
			);
			const p = container.querySelector("p[data-slot='field-description']");
			expect(p).toHaveClass("custom");
		});
	});

	describe("FieldSeparator", () => {
		it("should render with field-separator data-slot", () => {
			const { container } = render(<FieldSeparator data-testid="separator" />);
			const div = container.querySelector("[data-slot='field-separator']");
			expect(div).toBeInTheDocument();
		});

		it("should set data-content false when no children", () => {
			const { container } = render(<FieldSeparator />);
			const div = container.querySelector("[data-slot='field-separator']");
			expect(div).toHaveAttribute("data-content", "false");
		});

		it("should set data-content true when has children", () => {
			const { container } = render(<FieldSeparator>Content</FieldSeparator>);
			const div = container.querySelector("[data-slot='field-separator']");
			expect(div).toHaveAttribute("data-content", "true");
		});

		it("should display separator content text", () => {
			render(<FieldSeparator>Separator Text</FieldSeparator>);
			expect(screen.getByText("Separator Text")).toBeInTheDocument();
		});

		it("should apply custom className", () => {
			const { container } = render(
				<FieldSeparator className="custom">Test</FieldSeparator>,
			);
			const div = container.querySelector("[data-slot='field-separator']");
			expect(div).toHaveClass("custom");
		});
	});

	describe("FieldError", () => {
		it("should render nothing when no content and no errors", () => {
			const { container } = render(<FieldError />);
			expect(container.querySelector("[role='alert']")).not.toBeInTheDocument();
		});

		it("should render children when provided", () => {
			render(<FieldError>Custom error message</FieldError>);
			expect(screen.getByText("Custom error message")).toBeInTheDocument();
		});

		it("should render single error message", () => {
			const errors = [{ message: "Error 1" }];
			render(<FieldError errors={errors} />);
			expect(screen.getByText("Error 1")).toBeInTheDocument();
		});

		it("should render multiple errors as list", () => {
			const errors = [
				{ message: "Error 1" },
				{ message: "Error 2" },
				{ message: "Error 3" },
			];
			render(<FieldError errors={errors} />);
			expect(screen.getByText("Error 1")).toBeInTheDocument();
			expect(screen.getByText("Error 2")).toBeInTheDocument();
			expect(screen.getByText("Error 3")).toBeInTheDocument();
		});

		it("should deduplicate errors", () => {
			const errors = [
				{ message: "Same error" },
				{ message: "Same error" },
				{ message: "Same error" },
			];
			render(<FieldError errors={errors} />);
			const listItems = screen.getAllByText("Same error");
			expect(listItems).toHaveLength(1);
		});

		it("should have role alert", () => {
			const { container } = render(
				<FieldError errors={[{ message: "Test" }]} />,
			);
			const alert = container.querySelector("[role='alert']");
			expect(alert).toBeInTheDocument();
		});

		it("should apply custom className", () => {
			const { container } = render(
				<FieldError className="custom">Error</FieldError>,
			);
			const alert = container.querySelector("[role='alert']");
			expect(alert).toHaveClass("custom");
		});
	});
});
