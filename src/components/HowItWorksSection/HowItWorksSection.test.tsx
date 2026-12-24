import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HowItWorksSection } from "./HowItWorksSection";

describe("HowItWorksSection", () => {
	it("should render the section badge label", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("Como funciona")).toBeInTheDocument();
	});

	it("should render the main heading", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText(/Agende em/i)).toBeInTheDocument();
	});

	it("should render the highlighted heading text", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText(/3 passos simples/i)).toBeInTheDocument();
	});

	it("should render the section description", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByText(/Do cadastro à consulta em menos de 2 minutos/i),
		).toBeInTheDocument();
	});

	it("should render all three step titles", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("Encontre um profissional")).toBeInTheDocument();
		expect(screen.getByText("Escolha data e horário")).toBeInTheDocument();
		expect(screen.getByText("Compareça e seja atendido")).toBeInTheDocument();
	});

	it("should render all three step descriptions", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByText(/Busque por especialidade, localização ou clínica/i),
		).toBeInTheDocument();
		expect(
			screen.getByText(/Selecione o melhor horário disponível/i),
		).toBeInTheDocument();
		expect(
			screen.getByText(/Chegue na clínica, faça check-in digital/i),
		).toBeInTheDocument();
	});

	it("should render all three step numbers", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("01")).toBeInTheDocument();
		expect(screen.getByText("02")).toBeInTheDocument();
		expect(screen.getByText("03")).toBeInTheDocument();
	});

	it("should render h2 heading for the main title", () => {
		render(<HowItWorksSection />);
		const headings = screen.getAllByRole("heading", { level: 2 });
		expect(headings.length).toBeGreaterThan(0);
	});

	it("should render h3 headings for step titles", () => {
		render(<HowItWorksSection />);
		const headings = screen.getAllByRole("heading", { level: 3 });
		expect(headings.length).toBe(3);
	});

	it("should render section with correct styling", () => {
		const { container } = render(<HowItWorksSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b", "border-border", "bg-muted/20");
	});

	it("should render all step cards with group class", () => {
		const { container } = render(<HowItWorksSection />);
		const cards = container.querySelectorAll(".group");
		expect(cards.length).toBeGreaterThanOrEqual(3);
	});

	it("should render grid with responsive layout", () => {
		const { container } = render(<HowItWorksSection />);
		const grid = container.querySelector(".grid");
		expect(grid).toHaveClass("gap-8", "md:grid-cols-3");
	});

	it("should render all step descriptions for each step", () => {
		render(<HowItWorksSection />);
		const descriptions = [
			/Veja perfis, avaliações e disponibilidade em tempo real/i,
			/entre na fila de espera da clínica com um clique/i,
			/acompanhe sua posição na fila em tempo real/i,
		];
		descriptions.forEach((description) => {
			expect(screen.getByText(description)).toBeInTheDocument();
		});
	});

	it("should render container with correct styling", () => {
		const { container } = render(<HowItWorksSection />);
		const containerDiv = container.querySelector(".container");
		expect(containerDiv).toHaveClass("mx-auto", "px-4");
	});
});
