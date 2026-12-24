import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HowItWorksSection } from "./HowItWorksSection";

describe("HowItWorksSection", () => {
	it("renders section title", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByRole("heading", { name: "Agende em 3 passos simples" }),
		).toBeInTheDocument();
	});

	it("renders section label", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("Como funciona")).toBeInTheDocument();
	});

	it("renders section description", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByText("Do cadastro à consulta em menos de 2 minutos."),
		).toBeInTheDocument();
	});

	it("renders all three steps in order", () => {
		render(<HowItWorksSection />);
		const stepLabels = screen.getAllByText(/^Passo/);
		expect(stepLabels).toHaveLength(3);
		expect(stepLabels[0]).toHaveTextContent("Passo 01");
		expect(stepLabels[1]).toHaveTextContent("Passo 02");
		expect(stepLabels[2]).toHaveTextContent("Passo 03");
	});

	it("renders step one title and description", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("Encontre um profissional")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Busque por especialidade, localização ou clínica. Veja perfis, avaliações e disponibilidade.",
			),
		).toBeInTheDocument();
	});

	it("renders step two title and description", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("Escolha data e horário")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Selecione o melhor horário disponível ou entre na fila de espera da clínica.",
			),
		).toBeInTheDocument();
	});

	it("renders step three title and description", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("Compareça e seja atendido")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Chegue na clínica, faça check-in e acompanhe sua posição na fila em tempo real.",
			),
		).toBeInTheDocument();
	});

	it("renders exactly three step cards", () => {
		render(<HowItWorksSection />);
		const h3Headings = screen.getAllByRole("heading", { level: 3 });
		expect(h3Headings).toHaveLength(3);
	});

	it("renders steps with correct sequence", () => {
		render(<HowItWorksSection />);
		const h3Headings = screen
			.getAllByRole("heading", { level: 3 })
			.map((h) => h.textContent);
		expect(h3Headings).toEqual([
			"Encontre um profissional",
			"Escolha data e horário",
			"Compareça e seja atendido",
		]);
	});

	it("applies section styling with border", () => {
		const { container } = render(<HowItWorksSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b", "border-border", "py-24");
	});

	it("applies heading styling classes", () => {
		render(<HowItWorksSection />);
		const heading = screen.getByRole("heading", {
			name: "Agende em 3 passos simples",
		});
		expect(heading).toHaveClass("text-3xl", "font-bold", "tracking-tight");
	});

	it("applies container layout styling", () => {
		const { container } = render(<HowItWorksSection />);
		const section = container.querySelector("section");
		expect(section).toBeInTheDocument();
		expect(section?.querySelector(".container")).toHaveClass("mx-auto", "px-4");
	});

	it("renders icon containers for each step", () => {
		const { container } = render(<HowItWorksSection />);
		const iconContainers = container.querySelectorAll(
			".rounded-lg.border.border-border.bg-muted",
		);
		expect(iconContainers.length).toBe(3);
	});

	it("renders step descriptions with text styling", () => {
		render(<HowItWorksSection />);
		const descriptions = screen.getAllByText(/Busque|Selecione|Chegue/);
		expect(descriptions.length).toBe(3);
		descriptions.forEach((desc) => {
			expect(desc).toHaveClass("text-sm", "leading-relaxed");
		});
	});

	it("displays responsive grid layout for steps", () => {
		const { container } = render(<HowItWorksSection />);
		const gridDiv = container.querySelector(".grid");
		expect(gridDiv).toHaveClass("gap-8", "md:grid-cols-3");
	});
});
