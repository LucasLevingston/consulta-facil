import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	// biome-ignore lint/suspicious/noExplicitAny: test mock
	FormLabel: ({ children, className }: any) => (
		<div className={className} data-testid="form-label">
			{children}
		</div>
	),
}));

vi.mock("@/components/ui/radio-group", () => ({
	RadioGroupItem: ({
		value,
		className,
	}: {
		value: string;
		className?: string;
	}) => (
		<input
			type="radio"
			value={value}
			className={className}
			data-testid={`radio-${value}`}
		/>
	),
}));

vi.mock("@/lib/utils/cn", () => ({
	// biome-ignore lint/suspicious/noExplicitAny: test mock
	cn: (...classes: any[]) => classes.filter(Boolean).join(" "),
}));

import { ThemeOption } from "./ThemeOption";

describe("ThemeOption", () => {
	it("renders form item and label", () => {
		render(
			<ThemeOption value="light" label="Light Theme" currentValue="light">
				<div>Preview</div>
			</ThemeOption>,
		);
		expect(screen.getByTestId("form-item")).toBeInTheDocument();
		expect(screen.getByTestId("form-label")).toBeInTheDocument();
	});

	it("displays the label text", () => {
		render(
			<ThemeOption value="light" label="Light Theme" currentValue="light">
				<div>Preview</div>
			</ThemeOption>,
		);
		expect(screen.getByText("Light Theme")).toBeInTheDocument();
	});

	it("renders children content", () => {
		render(
			<ThemeOption value="light" label="Light" currentValue="light">
				<div>Preview Content</div>
			</ThemeOption>,
		);
		expect(screen.getByText("Preview Content")).toBeInTheDocument();
	});

	it("renders radio button with correct value", () => {
		render(
			<ThemeOption value="dark" label="Dark" currentValue="light">
				<div>Preview</div>
			</ThemeOption>,
		);
		expect(screen.getByTestId("radio-dark")).toBeInTheDocument();
	});

	it("applies primary border class when value matches current value", () => {
		const { container } = render(
			<ThemeOption value="light" label="Light" currentValue="light">
				<div>Preview</div>
			</ThemeOption>,
		);
		const borderDiv = container.querySelector("[class*='border-primary']");
		expect(borderDiv).toBeInTheDocument();
	});

	it("applies muted border class when value does not match current value", () => {
		const { container } = render(
			<ThemeOption value="light" label="Light" currentValue="dark">
				<div>Preview</div>
			</ThemeOption>,
		);
		const borderDiv = container.querySelector("[class*='border-muted']");
		expect(borderDiv).toBeInTheDocument();
	});

	it("renders with cursor pointer class on label", () => {
		render(
			<ThemeOption value="light" label="Light" currentValue="light">
				<div>Preview</div>
			</ThemeOption>,
		);
		const label = screen.getByTestId("form-label");
		expect(label).toHaveClass("cursor-pointer");
	});

	it("renders form control inside label", () => {
		render(
			<ThemeOption value="light" label="Light" currentValue="light">
				<div>Preview</div>
			</ThemeOption>,
		);
		expect(screen.getByTestId("form-control")).toBeInTheDocument();
	});

	it("renders different values for different options", () => {
		const { rerender } = render(
			<ThemeOption value="light" label="Light" currentValue="light">
				<div>Light Preview</div>
			</ThemeOption>,
		);
		expect(screen.getByTestId("radio-light")).toBeInTheDocument();

		rerender(
			<ThemeOption value="dark" label="Dark" currentValue="light">
				<div>Dark Preview</div>
			</ThemeOption>,
		);
		expect(screen.getByTestId("radio-dark")).toBeInTheDocument();
	});
});
