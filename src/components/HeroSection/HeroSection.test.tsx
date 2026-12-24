import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeroSection } from "./HeroSection";

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		children,
		className,
		variant,
	}: {
		children: React.ReactNode;
		className?: string;
		variant?: string;
	}) => (
		<button type="button" className={className} data-variant={variant}>
			{children}
		</button>
	),
}));

describe("HeroSection", () => {
	it("renders the headline and value proposition", () => {
		render(<HeroSection />);

		expect(
			screen.getByRole("heading", {
				level: 1,
				name: /Agende consultas médicas/,
			}),
		).toBeInTheDocument();
		expect(screen.getByText("em poucos segundos")).toBeInTheDocument();
		expect(screen.getByText("Sem filas")).toBeInTheDocument();
		expect(screen.getByText("Profissionais verificados")).toBeInTheDocument();
	});

	it("links to sign up and sign in", () => {
		render(<HeroSection />);

		expect(
			screen.getByRole("link", { name: "Criar conta grátis" }),
		).toHaveAttribute("href", "/auth/register");
		expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute(
			"href",
			"/auth/login",
		);
	});

	it("shows the three platform stats", () => {
		render(<HeroSection />);

		const stats = screen.getAllByRole("heading", { level: 3 });
		expect(stats.map((s) => s.textContent)).toEqual(["10k+", "500+", "98%"]);
		expect(screen.getByText("Consultas realizadas")).toBeInTheDocument();
	});

	it("renders platform label", () => {
		render(<HeroSection />);
		expect(screen.getByText("Plataforma de saúde digital")).toBeInTheDocument();
	});

	it("renders tagline features", () => {
		render(<HeroSection />);
		expect(screen.getByText("Sem filas")).toBeInTheDocument();
		expect(screen.getByText("Agendamento online")).toBeInTheDocument();
		expect(screen.getByText("Profissionais verificados")).toBeInTheDocument();
	});

	it("renders secondary tagline", () => {
		render(<HeroSection />);
		expect(
			screen.getByText(
				"Conectamos você aos melhores profissionais da saúde com uma experiência rápida, moderna e segura.",
			),
		).toBeInTheDocument();
	});

	it("displays all three statistics", () => {
		render(<HeroSection />);
		expect(screen.getByText("10k+")).toBeInTheDocument();
		expect(screen.getByText("500+")).toBeInTheDocument();
		expect(screen.getByText("98%")).toBeInTheDocument();
	});

	it("displays stat labels", () => {
		render(<HeroSection />);
		expect(screen.getByText("Consultas realizadas")).toBeInTheDocument();
		expect(screen.getByText("Profissionais cadastrados")).toBeInTheDocument();
		expect(screen.getByText("Satisfação")).toBeInTheDocument();
	});

	it("renders two main action links", () => {
		render(<HeroSection />);
		const links = screen.getAllByRole("link");
		expect(links.length).toBeGreaterThanOrEqual(2);
	});

	it("applies correct styling to main heading", () => {
		render(<HeroSection />);
		const heading = screen.getByRole("heading", {
			level: 1,
			name: /Agende consultas médicas/,
		});
		expect(heading).toHaveClass("text-4xl", "font-bold");
	});

	it("renders section with correct layout class", () => {
		const { container } = render(<HeroSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b", "border-border");
	});
});
