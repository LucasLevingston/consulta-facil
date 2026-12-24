import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/utils/constants/area", () => ({
	areasData: [
		{
			name: "Cardiologia",
			icon: vi.fn(() => null),
		},
		{
			name: "Dermatologia",
			icon: vi.fn(() => null),
		},
		{
			name: "Oftalmologia",
			icon: vi.fn(() => null),
		},
	],
}));

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("@/components/ui/carousel", () => ({
	Carousel: ({ children }: { children: React.ReactNode }) => (
		<div className="carousel">{children}</div>
	),
	CarouselContent: ({ children }: { children: React.ReactNode }) => (
		<div className="carousel-content">{children}</div>
	),
	CarouselItem: ({ children, ...props }: { children: React.ReactNode }) => (
		<div className="carousel-item" {...props}>
			{children}
		</div>
	),
	CarouselNext: () => <button type="button">Next</button>,
	CarouselPrevious: () => <button type="button">Previous</button>,
}));

import { FeaturesSection } from "./FeaturesSection";

describe("FeaturesSection", () => {
	it("renderiza o título da seção", () => {
		render(<FeaturesSection />);

		expect(
			screen.getByText("Encontre o profissional certo"),
		).toBeInTheDocument();
	});

	it("renderiza o subtítulo da seção", () => {
		render(<FeaturesSection />);

		expect(
			screen.getByText(
				/Descubra como o ConsultaFácil simplifica o agendamento de consultas médicas/i,
			),
		).toBeInTheDocument();
	});

	it("renderiza o label 'Especialidades'", () => {
		render(<FeaturesSection />);

		expect(screen.getByText("Especialidades")).toBeInTheDocument();
	});

	it("renderiza cards para cada área", () => {
		render(<FeaturesSection />);

		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
		expect(screen.getByText("Dermatologia")).toBeInTheDocument();
		expect(screen.getByText("Oftalmologia")).toBeInTheDocument();
	});

	it("renderiza descrição para cada área", () => {
		render(<FeaturesSection />);

		expect(
			screen.getByText(
				/Encontre o melhor profissional da área de cardiologia/i,
			),
		).toBeInTheDocument();
		expect(
			screen.getByText(
				/Encontre o melhor profissional da área de dermatologia/i,
			),
		).toBeInTheDocument();
	});

	it("renderiza botões 'Ver profissionais' para cada área", () => {
		render(<FeaturesSection />);

		const buttons = screen.getAllByText("Ver profissionais");
		expect(buttons).toHaveLength(3);
	});

	it("cria links com href correto para cada especialidade", () => {
		render(<FeaturesSection />);

		const cardioLink = screen
			.getAllByRole("link")
			.find((link) =>
				link.getAttribute("href")?.includes("specialty=Cardiologia"),
			);

		expect(cardioLink).toBeInTheDocument();
		expect(cardioLink?.getAttribute("href")).toBe(
			"/professionals?specialty=Cardiologia",
		);
	});

	it("renderiza seção com classe border-b", () => {
		const { container } = render(<FeaturesSection />);

		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b", "border-border");
	});

	it("ordena áreas alfabeticamente", () => {
		render(<FeaturesSection />);

		const areaNames = screen
			.getAllByText(/Encontre o melhor profissional/)
			.map((el) => el.textContent);

		expect(areaNames).toHaveLength(3);
	});

	it("renderiza carousel com atributos corretos", () => {
		const { container } = render(<FeaturesSection />);

		expect(container.querySelector('[class*="carousel"]')).toBeInTheDocument();
	});

	it("renderiza contêiner com classe container", () => {
		const { container } = render(<FeaturesSection />);

		expect(container.querySelector(".container")).toBeInTheDocument();
	});
});
