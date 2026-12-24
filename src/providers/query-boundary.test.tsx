import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/loading/loading-page", () => ({
	LoadingPage: () => <div data-testid="loading-page">Loading...</div>,
}));

vi.mock("@/components/custom/page-layout", () => ({
	PageLayout: ({
		children,
		className: _className,
	}: Record<string, unknown>) => (
		<div data-testid="page-layout">{children}</div>
	),
}));

import { QueryBoundary } from "./query-boundary";

describe("QueryBoundary", () => {
	it("renders loading page when isLoading is true", () => {
		render(
			<QueryBoundary isLoading error={null}>
				<div>Content</div>
			</QueryBoundary>,
		);

		expect(screen.getByTestId("loading-page")).toBeInTheDocument();
	});

	it("renders error message when error is provided", () => {
		render(
			<QueryBoundary isLoading={false} error={new Error("Test error")}>
				<div>Content</div>
			</QueryBoundary>,
		);

		expect(screen.getByText("Erro ao carregar dados")).toBeInTheDocument();
	});

	it("renders children in PageLayout when not loading and no error", () => {
		render(
			<QueryBoundary isLoading={false} error={null}>
				<div>Success Content</div>
			</QueryBoundary>,
		);

		expect(screen.getByTestId("page-layout")).toBeInTheDocument();
		expect(screen.getByText("Success Content")).toBeInTheDocument();
	});

	it("applies error styling when error exists", () => {
		render(
			<QueryBoundary isLoading={false} error={new Error("Test")}>
				<div>Content</div>
			</QueryBoundary>,
		);

		const errorDiv = screen.getByText("Erro ao carregar dados");
		expect(errorDiv).toHaveClass("text-destructive");
	});

	it("renders with custom className in error state", () => {
		render(
			<QueryBoundary isLoading={false} error="error" className="custom-class">
				<div>Content</div>
			</QueryBoundary>,
		);

		const errorDiv = screen.getByText("Erro ao carregar dados");
		expect(errorDiv).toHaveClass("custom-class", "text-destructive");
	});

	it("passes children to PageLayout when loading completes", () => {
		const { rerender } = render(
			<QueryBoundary isLoading error={null}>
				<span>Loading</span>
			</QueryBoundary>,
		);

		expect(screen.getByTestId("loading-page")).toBeInTheDocument();

		rerender(
			<QueryBoundary isLoading={false} error={null}>
				<span>Loaded</span>
			</QueryBoundary>,
		);

		expect(screen.queryByTestId("loading-page")).not.toBeInTheDocument();
		expect(screen.getByText("Loaded")).toBeInTheDocument();
	});
});
