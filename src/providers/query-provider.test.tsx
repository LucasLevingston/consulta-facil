import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-query", async () => {
	const actual = await vi.importActual("@tanstack/react-query");
	return {
		...actual,
		QueryClientProvider: ({ children }: Record<string, unknown>) => (
			<div data-testid="query-client-provider">{children}</div>
		),
	};
});

import { QueryProvider } from "./query-provider";

describe("QueryProvider", () => {
	it("renders children inside QueryClientProvider", () => {
		render(
			<QueryProvider>
				<div data-testid="test-child">Test Child</div>
			</QueryProvider>,
		);

		expect(screen.getByTestId("query-client-provider")).toBeInTheDocument();
		expect(screen.getByTestId("test-child")).toBeInTheDocument();
	});

	it("renders without throwing errors", () => {
		expect(() => {
			render(
				<QueryProvider>
					<div>Content</div>
				</QueryProvider>,
			);
		}).not.toThrow();
	});

	it("renders multiple children correctly", () => {
		render(
			<QueryProvider>
				<span data-testid="first">First</span>
				<span data-testid="second">Second</span>
			</QueryProvider>,
		);

		expect(screen.getByTestId("first")).toBeInTheDocument();
		expect(screen.getByTestId("second")).toBeInTheDocument();
	});

	it("renders text content from children", () => {
		render(
			<QueryProvider>
				<div>Query Provider Test</div>
			</QueryProvider>,
		);

		expect(screen.getByText("Query Provider Test")).toBeInTheDocument();
	});

	it("component is a valid React provider", () => {
		const { container } = render(
			<QueryProvider>
				<div>Content</div>
			</QueryProvider>,
		);

		expect(
			container.querySelector('[data-testid="query-client-provider"]'),
		).toBeInTheDocument();
	});

	it("renders nested components", () => {
		render(
			<QueryProvider>
				<div>
					<span data-testid="nested-span">Nested</span>
				</div>
			</QueryProvider>,
		);

		expect(screen.getByTestId("nested-span")).toBeInTheDocument();
	});
});
