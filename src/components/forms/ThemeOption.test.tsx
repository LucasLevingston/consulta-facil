import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./theme-form/ThemeOption", () => ({
	ThemeOption: (props: Record<string, unknown>) => (
		<div data-testid="theme-option">Theme Option: {props.label}</div>
	),
}));

import { ThemeOption } from "./ThemeOption";

describe("ThemeOption barrel export", () => {
	it("exports ThemeOption component", () => {
		render(<ThemeOption />);

		expect(screen.getByTestId("theme-option")).toBeInTheDocument();
	});

	it("renders without required props", () => {
		const { container } = render(<ThemeOption />);

		expect(container.firstChild).toBeInTheDocument();
	});

	it("component is a valid React component", () => {
		expect(ThemeOption).toBeDefined();
		expect(typeof ThemeOption).toBe("function");
	});

	it("renders correctly when mounted", () => {
		render(<ThemeOption />);

		const element = screen.getByTestId("theme-option");
		expect(element).toBeInTheDocument();
	});

	it("accepts label prop and renders", () => {
		render(<ThemeOption label="Light Theme" />);

		expect(screen.getByText(/Light Theme/)).toBeInTheDocument();
	});

	it("component returns JSX when invoked with props", () => {
		const result = ThemeOption({ label: "Test" });

		expect(result).toBeDefined();
		expect(result.type).toBeDefined();
	});

	it("renders multiple instances independently", () => {
		const { container } = render(
			<>
				<ThemeOption label="Light" />
				<ThemeOption label="Dark" />
			</>,
		);

		const options = container.querySelectorAll("[data-testid='theme-option']");
		expect(options).toHaveLength(2);
	});
});
