import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BenefitsSection } from "./BenefitsSection";

describe("BenefitsSection", () => {
	it("should render the benefits badge label", () => {
		render(<BenefitsSection />);
		expect(screen.getByText("Benefícios")).toBeInTheDocument();
	});

	it("should render the section heading with main title", () => {
		render(<BenefitsSection />);
		expect(screen.getByText(/Tudo que você precisa para/i)).toBeInTheDocument();
	});

	it("should render the section description", () => {
		render(<BenefitsSection />);
		expect(
			screen.getByText(
				/Uma plataforma pensada para tornar o agendamento em saúde mais simples, rápido e seguro/i,
			),
		).toBeInTheDocument();
	});

	it("should render all three benefit card titles", () => {
		render(<BenefitsSection />);
		expect(screen.getByText("Especialistas verificados")).toBeInTheDocument();
		expect(screen.getByText("Agendamento 24/7")).toBeInTheDocument();
		expect(screen.getByText("Segurança garantida")).toBeInTheDocument();
	});

	it("should render all three benefit card descriptions", () => {
		render(<BenefitsSection />);
		expect(
			screen.getByText(
				/Todos os profissionais passam por validação do registro no conselho profissional/i,
			),
		).toBeInTheDocument();
		expect(
			screen.getByText(/Marque consultas a qualquer hora e em qualquer lugar/i),
		).toBeInTheDocument();
		expect(
			screen.getByText(
				/Seus dados de saúde protegidos em conformidade com a LGPD/i,
			),
		).toBeInTheDocument();
	});

	it("should render all h3 headings for benefit titles", () => {
		render(<BenefitsSection />);
		const headings = screen.getAllByRole("heading", { level: 3 });
		expect(headings.length).toBe(3);
	});

	it("should render section with border and padding", () => {
		const { container } = render(<BenefitsSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b", "border-border", "py-24");
	});

	it("should render benefits in a grid layout", () => {
		const { container } = render(<BenefitsSection />);
		const grid = container.querySelector(".grid");
		expect(grid).toHaveClass("gap-6", "md:grid-cols-3");
	});

	it("should render h2 heading for main title", () => {
		render(<BenefitsSection />);
		const headings = screen.getAllByRole("heading", { level: 2 });
		expect(headings.length).toBeGreaterThan(0);
	});

	it("should render all three benefit cards with correct styling", () => {
		const { container } = render(<BenefitsSection />);
		const cards = container.querySelectorAll(".group.relative");
		expect(cards.length).toBe(3);
		cards.forEach((card) => {
			expect(card).toHaveClass("rounded-2xl", "border", "border-border");
		});
	});
});
