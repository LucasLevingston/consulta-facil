import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HowItWorksSection } from "./HowItWorksSection";

vi.mock("lucide-react", () => ({
	Search: () => <div data-testid="search-icon" />,
	ClipboardList: () => <div data-testid="clipboard-icon" />,
	UserCheck: () => <div data-testid="usercheck-icon" />,
}));

describe("HowItWorksSection", () => {
	it("renders the section header badge", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("Como funciona")).toBeInTheDocument();
	});

	it("renders the main heading with intro text", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText(/Agende em/i)).toBeInTheDocument();
	});

	it("renders the highlighted heading with gradient effect", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("3 passos simples")).toBeInTheDocument();
	});

	it("renders the section tagline about timing", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByText(/Do cadastro à consulta em menos de 2 minutos/i),
		).toBeInTheDocument();
	});

	it("renders all three step cards with titles", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("Encontre um profissional")).toBeInTheDocument();
		expect(screen.getByText("Escolha data e horário")).toBeInTheDocument();
		expect(screen.getByText("Compareça e seja atendido")).toBeInTheDocument();
	});

	it("renders step one description about search functionality", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByText(/Busque por especialidade, localização ou clínica/i),
		).toBeInTheDocument();
		expect(
			screen.getByText(
				/Veja perfis, avaliações e disponibilidade em tempo real/i,
			),
		).toBeInTheDocument();
	});

	it("renders step two description about scheduling", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByText(/Selecione o melhor horário disponível/i),
		).toBeInTheDocument();
		expect(
			screen.getByText(/entre na fila de espera da clínica com um clique/i),
		).toBeInTheDocument();
	});

	it("renders step three description about check-in process", () => {
		render(<HowItWorksSection />);
		expect(
			screen.getByText(/Chegue na clínica, faça check-in digital/i),
		).toBeInTheDocument();
		expect(
			screen.getByText(/acompanhe sua posição na fila em tempo real/i),
		).toBeInTheDocument();
	});

	it("renders all step counter badges with numbers", () => {
		render(<HowItWorksSection />);
		expect(screen.getByText("01")).toBeInTheDocument();
		expect(screen.getByText("02")).toBeInTheDocument();
		expect(screen.getByText("03")).toBeInTheDocument();
	});

	it("renders all step icons from lucide-react", () => {
		render(<HowItWorksSection />);
		expect(screen.getByTestId("search-icon")).toBeInTheDocument();
		expect(screen.getByTestId("clipboard-icon")).toBeInTheDocument();
		expect(screen.getByTestId("usercheck-icon")).toBeInTheDocument();
	});

	it("renders section with muted background and border", () => {
		const { container } = render(<HowItWorksSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass(
			"border-b",
			"border-border",
			"bg-muted/20",
			"py-28",
		);
	});

	it("renders grid layout with three columns on desktop", () => {
		const { container } = render(<HowItWorksSection />);
		const grid = container.querySelector(".grid");
		expect(grid).toHaveClass("md:grid-cols-3", "gap-8");
	});

	it("renders step cards with interactive group styling", () => {
		const { container } = render(<HowItWorksSection />);
		const cards = container.querySelectorAll(".group");
		expect(cards.length).toBe(3);
		cards.forEach((card) => {
			expect(card).toHaveClass(
				"flex",
				"flex-col",
				"items-center",
				"text-center",
			);
		});
	});

	it("renders decorative connector line with aria-hidden", () => {
		const { container } = render(<HowItWorksSection />);
		const line = container.querySelector('[aria-hidden="true"]');
		expect(line).toBeInTheDocument();
	});

	it("renders h2 heading for section title", () => {
		render(<HowItWorksSection />);
		const headings = screen.getAllByRole("heading", { level: 2 });
		expect(headings.length).toBeGreaterThan(0);
		expect(headings[0]).toHaveTextContent("Agende em");
	});

	it("renders h3 headings for each step title", () => {
		render(<HowItWorksSection />);
		const h3Headings = screen.getAllByRole("heading", { level: 3 });
		expect(h3Headings).toHaveLength(3);
		expect(h3Headings[0]).toHaveTextContent("Encontre um profissional");
		expect(h3Headings[1]).toHaveTextContent("Escolha data e horário");
		expect(h3Headings[2]).toHaveTextContent("Compareça e seja atendido");
	});

	it("renders step counter with badge styling", () => {
		const { container } = render(<HowItWorksSection />);
		const badges = container.querySelectorAll(".absolute.-right-2");
		expect(badges.length).toBe(3);
	});

	it("renders container with responsive padding", () => {
		const { container } = render(<HowItWorksSection />);
		const containerDiv = container.querySelector(".container");
		expect(containerDiv).toHaveClass("mx-auto", "px-4");
	});
});
