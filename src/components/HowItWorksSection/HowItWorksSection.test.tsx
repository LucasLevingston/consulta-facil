import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HowItWorksSection } from "./HowItWorksSection";

describe("HowItWorksSection", () => {
	it("explains booking in three numbered steps, in order", () => {
		render(<HowItWorksSection />);

		expect(
			screen.getByRole("heading", { name: "Agende em 3 passos simples" }),
		).toBeInTheDocument();
		expect(
			screen.getAllByText(/^Passo \d{2}$/).map((s) => s.textContent),
		).toEqual(["Passo 01", "Passo 02", "Passo 03"]);
		expect(
			screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
		).toEqual([
			"Encontre um profissional",
			"Escolha data e horário",
			"Compareça e seja atendido",
		]);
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

	it("renders all step descriptions", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByText(
				"Busque por especialidade, localização ou clínica. Veja perfis, avaliações e disponibilidade.",
			),
		).toBeInTheDocument();
		expect(
			screen.getByText(
				"Selecione o melhor horário disponível ou entre na fila de espera da clínica.",
			),
		).toBeInTheDocument();
		expect(
			screen.getByText(
				"Chegue na clínica, faça check-in e acompanhe sua posição na fila em tempo real.",
			),
		).toBeInTheDocument();
	});

	it("renders three step headings", () => {
		render(<HowItWorksSection />);
		const headings = screen.getAllByRole("heading", { level: 3 });
		expect(headings.length).toBe(3);
	});

	it("renders steps in correct order", () => {
		render(<HowItWorksSection />);
		const steps = screen.getAllByText(/^Passo/);
		expect(steps.length).toBe(3);
		expect(steps[0]).toHaveTextContent("Passo 01");
		expect(steps[1]).toHaveTextContent("Passo 02");
		expect(steps[2]).toHaveTextContent("Passo 03");
	});

	it("renders all step titles in sequence", () => {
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

	it("applies correct styling to section", () => {
		const { container } = render(<HowItWorksSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b", "border-border", "py-24");
	});

	it("applies correct styling to main heading", () => {
		render(<HowItWorksSection />);
		const heading = screen.getByRole("heading", {
			name: "Agende em 3 passos simples",
		});
		expect(heading).toHaveClass("text-3xl", "font-bold");
	});

	it("renders section with container", () => {
		const { container } = render(<HowItWorksSection />);
		const section = container.querySelector("section");
		expect(section).toBeInTheDocument();
	});
});
