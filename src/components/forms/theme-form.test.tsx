import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./theme-form/theme-form", () => ({
	ThemeForm: () => <div data-testid="theme-form">Theme Form</div>,
}));

import { ThemeForm } from "./theme-form";

describe("ThemeForm barrel export", () => {
	it("exports ThemeForm component", () => {
		render(<ThemeForm />);

		expect(screen.getByTestId("theme-form")).toBeInTheDocument();
	});

	it("renders without props", () => {
		const { container } = render(<ThemeForm />);

		expect(container.firstChild).toBeInTheDocument();
	});

	it("component is a valid React component", () => {
		expect(ThemeForm).toBeDefined();
		expect(typeof ThemeForm).toBe("function");
	});

	it("renders correctly when mounted", () => {
		render(<ThemeForm />);

		const element = screen.getByTestId("theme-form");
		expect(element).toHaveTextContent("Theme Form");
	});

	it("component returns JSX when invoked", () => {
		const result = ThemeForm();

		expect(result).toBeDefined();
		expect(result.type).toBeDefined();
	});

	it("displays as functional component", () => {
		const { rerender } = render(<ThemeForm />);

		expect(screen.getByTestId("theme-form")).toBeInTheDocument();

		rerender(<ThemeForm />);

		expect(screen.getByTestId("theme-form")).toBeInTheDocument();
	});
});
