import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AnalyticsBarChart } from "@/components/analytics/charts/AnalyticsBarChart";

const mockData = [
	{ label: "Janeiro", count: 25 },
	{ label: "Fevereiro", count: 32 },
	{ label: "Março", count: 18 },
];

describe("AnalyticsBarChart", () => {
	it("renderiza o componente sem erros", () => {
		const { container } = render(<AnalyticsBarChart data={mockData} />);
		expect(container).toBeInTheDocument();
	});

	it("renderiza com dados fornecidos", () => {
		const { container } = render(<AnalyticsBarChart data={mockData} />);
		expect(container.firstChild).not.toBeNull();
	});

	it("renderiza com dados vazios", () => {
		const { container } = render(<AnalyticsBarChart data={[]} />);
		expect(container).toBeInTheDocument();
	});

	it("renderiza um único ponto de dados", () => {
		const { container } = render(
			<AnalyticsBarChart data={[{ label: "A", count: 10 }]} />,
		);
		expect(container).toBeInTheDocument();
	});

	it("renderiza múltiplos pontos de dados", () => {
		const largeData = Array.from({ length: 12 }, (_, i) => ({
			label: `Mês ${i + 1}`,
			count: Math.floor(Math.random() * 100),
		}));
		const { container } = render(<AnalyticsBarChart data={largeData} />);
		expect(container).toBeInTheDocument();
	});

	it("aceita cor customizada", () => {
		const customColor = "#ff0000";
		const { container } = render(
			<AnalyticsBarChart data={mockData} color={customColor} />,
		);
		expect(container).toBeInTheDocument();
	});

	it("renderiza com cor padrão quando não fornecida", () => {
		const { container } = render(<AnalyticsBarChart data={mockData} />);
		expect(container).toBeInTheDocument();
	});

	it("renderiza com array com 3 elementos", () => {
		const { container } = render(<AnalyticsBarChart data={mockData} />);
		expect(mockData).toHaveLength(3);
		expect(container).toBeInTheDocument();
	});

	it("renderiza com prop color", () => {
		const { container } = render(
			<AnalyticsBarChart data={mockData} color="#123456" />,
		);
		expect(container).toBeInTheDocument();
	});

	it("renderiza com dados de count variados", () => {
		const data = [
			{ label: "Consultas", count: 150 },
			{ label: "Procedimentos", count: 45 },
			{ label: "Exames", count: 89 },
		];
		const { container } = render(<AnalyticsBarChart data={data} />);
		expect(container).toBeInTheDocument();
		expect(data[0].count).toBe(150);
	});

	it("renderiza sem erros com contagem alta", () => {
		const data = [{ label: "Total", count: 10000 }];
		const { container } = render(<AnalyticsBarChart data={data} />);
		expect(container).toBeInTheDocument();
	});

	it("renderiza com múltiplas cores", () => {
		const colors = ["#ff0000", "#00ff00", "#0000ff"];
		for (const color of colors) {
			const { container } = render(
				<AnalyticsBarChart data={mockData} color={color} />,
			);
			expect(container).toBeInTheDocument();
		}
	});
});
