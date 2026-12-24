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

vi.mock("@/utils/format-brl", () => ({
	formatBRL: vi.fn((value: number) => `R$ ${value.toLocaleString("pt-BR")}`),
}));

import type { Kpi } from "@/features/analytics";
import { KpiCard } from "./KpiCard";

describe("KpiCard", () => {
	it("renders card with label and value", () => {
		const kpi: Kpi = {
			label: "Total de Consultas",
			value: 42,
			unit: "count",
		};

		render(<KpiCard kpi={kpi} />);

		expect(screen.getByText("Total de Consultas")).toBeInTheDocument();
		expect(screen.getByText("42")).toBeInTheDocument();
	});

	it("formats BRL currency correctly", () => {
		const kpi: Kpi = {
			label: "Receita",
			value: 1500,
			unit: "BRL",
		};

		render(<KpiCard kpi={kpi} />);

		expect(screen.getByText("Receita")).toBeInTheDocument();
		expect(screen.getByText(/R\$ /)).toBeInTheDocument();
	});

	it("formats percentage values correctly", () => {
		const kpi: Kpi = {
			label: "Taxa de Conversão",
			value: 85.5,
			unit: "%",
		};

		render(<KpiCard kpi={kpi} />);

		expect(screen.getByText("Taxa de Conversão")).toBeInTheDocument();
		expect(screen.getByText(/85/)).toBeInTheDocument();
	});

	it("formats count values with locale formatting", () => {
		const kpi: Kpi = {
			label: "Total de Usuários",
			value: 1234,
			unit: "count",
		};

		render(<KpiCard kpi={kpi} />);

		expect(screen.getByText("Total de Usuários")).toBeInTheDocument();
		expect(screen.getByText("1.234")).toBeInTheDocument();
	});

	it("renders with correct CSS classes", () => {
		const kpi: Kpi = {
			label: "Test KPI",
			value: 100,
			unit: "count",
		};

		render(<KpiCard kpi={kpi} />);

		expect(screen.getByTestId("card")).toBeInTheDocument();
		expect(screen.getByTestId("card-header")).toBeInTheDocument();
		expect(screen.getByTestId("card-title")).toBeInTheDocument();
		expect(screen.getByTestId("card-content")).toBeInTheDocument();
	});
});
