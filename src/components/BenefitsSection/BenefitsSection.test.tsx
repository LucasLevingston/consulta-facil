import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BenefitsSection } from "./BenefitsSection";

describe("BenefitsSection", () => {
	it("renders the section heading", () => {
		render(<BenefitsSection />);

		expect(
			screen.getByRole("heading", {
				level: 2,
				name: "Tudo que você precisa para cuidar da sua saúde",
			}),
		).toBeInTheDocument();
	});

	it("lists the three benefits with their descriptions", () => {
		render(<BenefitsSection />);

		const titles = screen
			.getAllByRole("heading", { level: 3 })
			.map((h) => h.textContent);
		expect(titles).toEqual([
			"Especialistas verificados",
			"Agendamento 24/7",
			"Segurança garantida",
		]);
		expect(
			screen.getByText("Seus dados protegidos com total privacidade."),
		).toBeInTheDocument();
	});

	it("renders section label", () => {
		render(<BenefitsSection />);
		expect(screen.getByText("Benefícios")).toBeInTheDocument();
	});

	it("renders section description", () => {
		render(<BenefitsSection />);
		expect(
			screen.getByText(
				"Uma plataforma pensada para tornar o agendamento médico mais simples, rápido e seguro.",
			),
		).toBeInTheDocument();
	});

	it("renders all benefit titles", () => {
		render(<BenefitsSection />);
		expect(screen.getByText("Especialistas verificados")).toBeInTheDocument();
		expect(screen.getByText("Agendamento 24/7")).toBeInTheDocument();
		expect(screen.getByText("Segurança garantida")).toBeInTheDocument();
	});

	it("renders all benefit descriptions", () => {
		render(<BenefitsSection />);
		expect(
			screen.getByText(
				"Todos os profissionais passam por validação de registro.",
			),
		).toBeInTheDocument();
		expect(
			screen.getByText("Marque consultas a qualquer hora e em qualquer lugar."),
		).toBeInTheDocument();
		expect(
			screen.getByText("Seus dados protegidos com total privacidade."),
		).toBeInTheDocument();
	});

	it("renders benefit headings at h3 level", () => {
		render(<BenefitsSection />);
		const headings = screen.getAllByRole("heading", { level: 3 });
		expect(headings.length).toBe(3);
	});

	it("applies correct styling to section", () => {
		const { container } = render(<BenefitsSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b", "border-border", "py-20");
	});

	it("applies correct styling to title heading", () => {
		render(<BenefitsSection />);
		const heading = screen.getByRole("heading", {
			level: 2,
			name: /Tudo que você precisa/,
		});
		expect(heading).toHaveClass("text-3xl", "font-bold", "tracking-tight");
	});
});
