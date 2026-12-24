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
	it("renders the main headline", () => {
		render(<HeroSection />);

		expect(
			screen.getByRole("heading", {
				level: 1,
				name: /Agende consultas médicas/,
			}),
		).toBeInTheDocument();
	});

	it("renders the value proposition in headline", () => {
		render(<HeroSection />);
		expect(screen.getByText("em poucos segundos")).toBeInTheDocument();
	});

	it("renders the secondary tagline", () => {
		render(<HeroSection />);
		expect(
			screen.getByText(/Conectamos você aos melhores profissionais/i),
		).toBeInTheDocument();
		expect(screen.getByText(/rápida, moderna e segura/i)).toBeInTheDocument();
	});

	it("renders platform label", () => {
		render(<HeroSection />);
		expect(screen.getByText("Plataforma de saúde digital")).toBeInTheDocument();
	});

	it("renders sign up link to registration page", () => {
		render(<HeroSection />);
		expect(
			screen.getByRole("link", { name: "Criar conta grátis" }),
		).toHaveAttribute("href", "/auth/register");
	});

	it("renders sign in link to login page", () => {
		render(<HeroSection />);
		expect(
			screen.getByRole("link", { name: /Entrar na conta/i }),
		).toHaveAttribute("href", "/auth/login");
	});

	it("displays all three trust indicators", () => {
		render(<HeroSection />);
		expect(screen.getByText("Sem filas")).toBeInTheDocument();
		expect(screen.getByText("Agendamento online")).toBeInTheDocument();
		expect(screen.getByText("Profissionais verificados")).toBeInTheDocument();
	});

	it("displays all three statistics", () => {
		render(<HeroSection />);
		expect(screen.getByText("10k+")).toBeInTheDocument();
		expect(screen.getByText("500+")).toBeInTheDocument();
		expect(screen.getByText("98%")).toBeInTheDocument();
	});

	it("displays correct stat labels", () => {
		render(<HeroSection />);
		expect(screen.getByText("Consultas realizadas")).toBeInTheDocument();
		expect(screen.getByText("Profissionais cadastrados")).toBeInTheDocument();
		expect(screen.getByText("Satisfação")).toBeInTheDocument();
	});

	it("renders section with border styling", () => {
		const { container } = render(<HeroSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b", "border-border");
	});

	it("applies heading styling classes", () => {
		render(<HeroSection />);
		const heading = screen.getByRole("heading", {
			level: 1,
			name: /Agende consultas médicas/,
		});
		expect(heading).toHaveClass("font-extrabold", "tracking-tight");
	});

	it("renders two main action links", () => {
		render(<HeroSection />);
		const links = screen.getAllByRole("link");
		expect(links.length).toBeGreaterThanOrEqual(2);
	});

	it("renders stat values as h3 headings", () => {
		render(<HeroSection />);
		const statHeadings = screen.getAllByRole("heading", { level: 3 });
		expect(statHeadings.length).toBe(3);
		expect(statHeadings[0]).toHaveTextContent("10k+");
		expect(statHeadings[1]).toHaveTextContent("500+");
		expect(statHeadings[2]).toHaveTextContent("98%");
	});

	it("renders stat labels with correct styling", () => {
		render(<HeroSection />);
		const labels = screen.getAllByText(
			/Consultas realizadas|Profissionais cadastrados|Satisfação/,
		);
		expect(labels.length).toBe(3);
	});

	it("renders container with responsive layout", () => {
		const { container } = render(<HeroSection />);
		const div = container.querySelector(".container");
		expect(div).toHaveClass("mx-auto", "px-4");
	});

	it("renders trust indicators in flex layout", () => {
		const { container } = render(<HeroSection />);
		const trustSection = container.querySelector(".flex");
		expect(trustSection).toBeInTheDocument();
		expect(screen.getByText("Sem filas")).toBeInTheDocument();
	});
});
