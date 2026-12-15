import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import type { Breakdown } from "@/features/analytics";
import { AnalyticsDonutChart } from "./AnalyticsDonutChart";

beforeAll(() => {
	global.ResizeObserver = class {
		observe = vi.fn();
		unobserve = vi.fn();
		disconnect = vi.fn();
	} as unknown as typeof ResizeObserver;
});

describe("AnalyticsDonutChart", () => {
	const data: Breakdown[] = [
		{ label: "Pendente", count: 5, percentage: 25 },
		{ label: "Concluido", count: 15, percentage: 75 },
	];

	it("renderiza o grafico de rosca sem quebrar quando ha dados", () => {
		const { container } = render(<AnalyticsDonutChart data={data} />);

		expect(
			container.querySelector(".recharts-responsive-container"),
		).toBeTruthy();
	});

	it("exibe mensagem quando a lista de dados esta vazia", () => {
		render(<AnalyticsDonutChart data={[]} />);

		expect(screen.getByText("Sem dados para o período.")).toBeInTheDocument();
	});

	it("exibe mensagem quando todos os valores sao zero", () => {
		const zeroData: Breakdown[] = [
			{ label: "A", count: 0, percentage: 0 },
			{ label: "B", count: 0, percentage: 0 },
		];
		render(<AnalyticsDonutChart data={zeroData} />);

		expect(screen.getByText("Sem dados para o período.")).toBeInTheDocument();
	});
});
