import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => <div className={className}>{children}</div>,
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/ui/radio-group", () => ({
	RadioGroupItem: ({ value }: { value: string }) => (
		<input type="radio" value={value} readOnly />
	),
}));

import { ThemeOption } from "./ThemeOption";

describe("ThemeOption", () => {
	it("renders label text", () => {
		render(
			<ThemeOption value="dark" label="Escuro" currentValue="light">
				<span>preview</span>
			</ThemeOption>,
		);
		expect(screen.getByText("Escuro")).toBeInTheDocument();
	});

	it("renders children", () => {
		render(
			<ThemeOption value="dark" label="Escuro" currentValue="light">
				<span>preview-content</span>
			</ThemeOption>,
		);
		expect(screen.getByText("preview-content")).toBeInTheDocument();
	});

	it("applies primary border when value matches currentValue", () => {
		const { container } = render(
			<ThemeOption value="dark" label="Escuro" currentValue="dark">
				<span>preview</span>
			</ThemeOption>,
		);
		expect(container.querySelector(".border-primary")).toBeInTheDocument();
	});

	it("applies muted border when value does not match currentValue", () => {
		const { container } = render(
			<ThemeOption value="dark" label="Escuro" currentValue="light">
				<span>preview</span>
			</ThemeOption>,
		);
		expect(container.querySelector(".border-muted")).toBeInTheDocument();
	});
});
