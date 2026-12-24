import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Toaster } from "./sonner";

vi.mock("@remixicon/react", () => ({
	RiCheckboxCircleLine: ({ className }: { className?: string }) => (
		<svg data-testid="success-icon" className={className} />
	),
	RiInformationLine: ({ className }: { className?: string }) => (
		<svg data-testid="info-icon" className={className} />
	),
	RiErrorWarningLine: ({ className }: { className?: string }) => (
		<svg data-testid="warning-icon" className={className} />
	),
	RiCloseCircleLine: ({ className }: { className?: string }) => (
		<svg data-testid="error-icon" className={className} />
	),
	RiLoaderLine: ({ className }: { className?: string }) => (
		<svg data-testid="loading-icon" className={className} />
	),
}));

vi.mock("next-themes", () => ({
	useTheme: () => ({ theme: "light" }),
}));

vi.mock("sonner", () => ({
	Toaster: ({
		theme,
		className,
		icons,
		style,
		toastOptions,
		...props
	}: {
		theme?: string;
		className?: string;
		icons?: Record<string, unknown>;
		style?: Record<string, unknown>;
		toastOptions?: Record<string, unknown>;
		[key: string]: unknown;
	}) => (
		<div
			data-slot="toaster"
			data-theme={theme}
			className={className}
			style={style}
			{...props}
		>
			<div>Toaster Component</div>
		</div>
	),
}));

describe("Toaster (Sonner)", () => {
	it("renders the Toaster component", () => {
		const { container } = render(<Toaster />);
		const toaster = container.querySelector("[data-slot='toaster']");
		expect(toaster).toBeInTheDocument();
	});

	it("gets theme from useTheme hook", () => {
		const { container } = render(<Toaster />);
		const toaster = container.querySelector("[data-slot='toaster']");
		expect(toaster).toHaveAttribute("data-theme");
	});

	it("applies toaster class", () => {
		const { container } = render(<Toaster />);
		const toaster = container.querySelector("[data-slot='toaster']");
		expect(toaster).toHaveClass("toaster", "group");
	});

	it("passes through custom props", () => {
		const { container } = render(<Toaster data-testid="custom-toaster" />);
		const toaster = container.querySelector("[data-testid='custom-toaster']");
		expect(toaster).toBeInTheDocument();
	});

	it("applies CSS variables for styling", () => {
		const { container } = render(<Toaster />);
		const toaster = container.querySelector("[data-slot='toaster']");
		const style = toaster?.getAttribute("style");
		expect(style).toContain("--normal-bg");
	});

	it("renders without throwing errors", () => {
		expect(() => render(<Toaster />)).not.toThrow();
	});

	it("passes custom className if provided", () => {
		const { container } = render(<Toaster className="custom-toaster-class" />);
		const toaster = container.querySelector("[data-slot='toaster']");
		expect(toaster).toHaveClass("custom-toaster-class");
	});
});
