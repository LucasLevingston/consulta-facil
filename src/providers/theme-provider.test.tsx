import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next-themes", () => ({
	ThemeProvider: ({ children, ...props }: Record<string, unknown>) => (
		<div
			data-testid="theme-provider"
			data-storagekey={String(props.storageKey)}
			data-defaulttheme={String(props.defaultTheme)}
			data-forcetheme={String(props.forceTheme)}
		>
			{children}
		</div>
	),
}));

import { ThemeProvider } from "./theme-provider";

describe("ThemeProvider", () => {
	it("renders children inside ThemeProvider", () => {
		render(
			<ThemeProvider>
				<div data-testid="test-child">Test Child</div>
			</ThemeProvider>,
		);

		expect(screen.getByTestId("test-child")).toBeInTheDocument();
	});

	it("renders without throwing errors", () => {
		expect(() => {
			render(
				<ThemeProvider>
					<div>Content</div>
				</ThemeProvider>,
			);
		}).not.toThrow();
	});

	it("renders text content from children", () => {
		render(
			<ThemeProvider>
				<span>Theme Test</span>
			</ThemeProvider>,
		);

		expect(screen.getByText("Theme Test")).toBeInTheDocument();
	});

	it("renders multiple children correctly", () => {
		render(
			<ThemeProvider>
				<span data-testid="first">First</span>
				<span data-testid="second">Second</span>
			</ThemeProvider>,
		);

		expect(screen.getByTestId("first")).toBeInTheDocument();
		expect(screen.getByTestId("second")).toBeInTheDocument();
	});

	it("renders nested components", () => {
		render(
			<ThemeProvider>
				<div>
					<button type="button" data-testid="nested-button">
						Nested Button
					</button>
				</div>
			</ThemeProvider>,
		);

		expect(screen.getByTestId("nested-button")).toBeInTheDocument();
		expect(screen.getByRole("button")).toBeInTheDocument();
	});

	it("renders provider wrapper element", () => {
		const { container } = render(
			<ThemeProvider>
				<div>Content</div>
			</ThemeProvider>,
		);

		expect(
			container.querySelector('[data-testid="theme-provider"]'),
		).toBeInTheDocument();
	});
});
