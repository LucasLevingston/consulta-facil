import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-title">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

import { ChartCard } from "./ChartCard";

describe("ChartCard", () => {
	it("renders card with title", () => {
		render(
			<ChartCard title="Consultas Mensais">
				<div>Chart content</div>
			</ChartCard>,
		);

		expect(screen.getByText("Consultas Mensais")).toBeInTheDocument();
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("renders children inside card content", () => {
		render(
			<ChartCard title="Test Card">
				<span data-testid="child-element">Child content</span>
			</ChartCard>,
		);

		expect(screen.getByTestId("child-element")).toBeInTheDocument();
		expect(screen.getByText("Child content")).toBeInTheDocument();
	});

	it("renders card with multiple children", () => {
		render(
			<ChartCard title="Multi Child Card">
				<div>First child</div>
				<div>Second child</div>
			</ChartCard>,
		);

		expect(screen.getByText("First child")).toBeInTheDocument();
		expect(screen.getByText("Second child")).toBeInTheDocument();
	});

	it("renders card header and title", () => {
		render(
			<ChartCard title="Header Test">
				<div>content</div>
			</ChartCard>,
		);

		expect(screen.getByTestId("card-header")).toBeInTheDocument();
		expect(screen.getByTestId("card-title")).toBeInTheDocument();
		expect(screen.getByTestId("card-content")).toBeInTheDocument();
	});

	it("renders card with empty title", () => {
		render(
			<ChartCard title="">
				<div>Empty title card</div>
			</ChartCard>,
		);

		expect(screen.getByText("Empty title card")).toBeInTheDocument();
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});
});
