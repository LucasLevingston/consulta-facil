import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value.toFixed(2)}`,
}));

import { TopServicesTable } from "./TopServicesTable";

describe("TopServicesTable", () => {
	it("renders empty state when no services", () => {
		render(<TopServicesTable services={[]} />);
		expect(
			screen.getByText("Nenhum serviço agendado no período."),
		).toBeInTheDocument();
	});

	it("renders table headers", () => {
		const services = [{ id: "1", name: "Consulta", count: 10, revenue: 500 }];
		render(<TopServicesTable services={services} />);
		expect(screen.getByText("Serviço")).toBeInTheDocument();
		expect(screen.getByText("Agendamentos")).toBeInTheDocument();
		expect(screen.getByText("Receita")).toBeInTheDocument();
	});

	it("renders service rows with data", () => {
		const services = [
			{ id: "1", name: "Consulta Geral", count: 15, revenue: 750 },
			{ id: "2", name: "Procedimento", count: 5, revenue: 2000 },
		];
		render(<TopServicesTable services={services} />);
		expect(screen.getByText("Consulta Geral")).toBeInTheDocument();
		expect(screen.getByText("Procedimento")).toBeInTheDocument();
		expect(screen.getByText("15")).toBeInTheDocument();
		expect(screen.getByText("5")).toBeInTheDocument();
	});

	it("formats revenue values with formatBRL", () => {
		const services = [
			{ id: "1", name: "Consulta", count: 10, revenue: 1500.5 },
		];
		render(<TopServicesTable services={services} />);
		expect(screen.getByText("R$ 1500.50")).toBeInTheDocument();
	});

	it("displays 'Sem nome' when service name is null", () => {
		const services = [{ id: "1", name: null, count: 8, revenue: 400 }];
		render(<TopServicesTable services={services} />);
		expect(screen.getByText("Sem nome")).toBeInTheDocument();
	});
});
