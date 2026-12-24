import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="chart-card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="chart-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h3>{children}</h3>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="chart-content">{children}</div>
	),
}));

import { ChartCard } from "./ChartCard";

describe("ChartCard", () => {
	it("renders the title", () => {
		render(
			<ChartCard title="Receita por Período">
				<div>Chart content</div>
			</ChartCard>,
		);
		expect(screen.getByText("Receita por Período")).toBeInTheDocument();
	});

	it("renders the children content", () => {
		render(
			<ChartCard title="Test Title">
				<div>Custom chart content</div>
			</ChartCard>,
		);
		expect(screen.getByText("Custom chart content")).toBeInTheDocument();
	});

	it("renders card structure", () => {
		render(
			<ChartCard title="Título">
				<span>Conteúdo</span>
			</ChartCard>,
		);
		expect(screen.getByTestId("chart-card")).toBeInTheDocument();
		expect(screen.getByTestId("chart-header")).toBeInTheDocument();
		expect(screen.getByTestId("chart-content")).toBeInTheDocument();
	});

	it("renders with different titles", () => {
		const { rerender } = render(
			<ChartCard title="Primeira Métrica">
				<div>Content</div>
			</ChartCard>,
		);
		expect(screen.getByText("Primeira Métrica")).toBeInTheDocument();

		rerender(
			<ChartCard title="Segunda Métrica">
				<div>Content</div>
			</ChartCard>,
		);
		expect(screen.getByText("Segunda Métrica")).toBeInTheDocument();
	});

	it("renders complex children", () => {
		render(
			<ChartCard title="Complex Chart">
				<div>
					<ul>
						<li>Item 1</li>
						<li>Item 2</li>
					</ul>
				</div>
			</ChartCard>,
		);
		expect(screen.getByText("Item 1")).toBeInTheDocument();
		expect(screen.getByText("Item 2")).toBeInTheDocument();
	});
});
