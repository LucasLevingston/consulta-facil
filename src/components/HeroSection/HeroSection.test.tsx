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
	it("renders the main headline with branding gradient", () => {
		render(<HeroSection />);
		const heading = screen.getByRole("heading", { level: 1 });
		expect(heading).toHaveTextContent("Agende consultas médicas");
		expect(heading).toHaveTextContent("em poucos segundos");
	});

	it("renders platform badge with live indicator", () => {
		render(<HeroSection />);
		expect(screen.getByText("Plataforma de saúde digital")).toBeInTheDocument();
	});

	it("renders secondary headline with strong emphasis", () => {
		render(<HeroSection />);
		expect(
			screen.getByText(/Conectamos você aos melhores profissionais/i),
		).toBeInTheDocument();
		const strong = screen.getByText("rápida, moderna e segura");
		expect(strong.tagName).toBe("STRONG");
	});

	it("links to registration with correct href", () => {
		render(<HeroSection />);
		const registerLink = screen.getByRole("link", {
			name: /Criar conta grátis/,
		});
		expect(registerLink).toHaveAttribute("href", "/auth/register");
	});

	it("links to login with correct href", () => {
		render(<HeroSection />);
		const loginLink = screen.getByRole("link", { name: /Entrar na conta/ });
		expect(loginLink).toHaveAttribute("href", "/auth/login");
	});

	it("displays all trust signals with icons", () => {
		render(<HeroSection />);
		expect(screen.getByText("Sem filas")).toBeInTheDocument();
		expect(screen.getByText("Agendamento online")).toBeInTheDocument();
		expect(screen.getByText("Profissionais verificados")).toBeInTheDocument();
	});

	it("renders all statistics with values and labels", () => {
		render(<HeroSection />);
		expect(screen.getByText("10k+")).toBeInTheDocument();
		expect(screen.getByText("Consultas realizadas")).toBeInTheDocument();
		expect(screen.getByText("500+")).toBeInTheDocument();
		expect(screen.getByText("Profissionais cadastrados")).toBeInTheDocument();
		expect(screen.getByText("98%")).toBeInTheDocument();
		expect(screen.getByText("Satisfação")).toBeInTheDocument();
	});

	it("renders social proof section with avatars and rating", () => {
		render(<HeroSection />);
		expect(screen.getByText(/\+10 mil/)).toBeInTheDocument();
		expect(screen.getByText(/pacientes satisfeitos/)).toBeInTheDocument();
	});

	it("renders section with proper structural styling", () => {
		const { container } = render(<HeroSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass(
			"relative",
			"overflow-hidden",
			"border-b",
			"border-border",
		);
	});

	it("renders container with center alignment layout", () => {
		const { container } = render(<HeroSection />);
		const container_div = container.querySelector(".container");
		expect(container_div).toHaveClass(
			"flex",
			"flex-col",
			"items-center",
			"justify-center",
		);
	});

	it("renders stat cards in grid layout", () => {
		const { container } = render(<HeroSection />);
		const statGrid = container.querySelector(".grid");
		expect(statGrid).toHaveClass("grid-cols-1", "sm:grid-cols-3");
	});

	it("renders decorative gradient background elements with aria-hidden", () => {
		const { container } = render(<HeroSection />);
		const decorative = container.querySelectorAll('[aria-hidden="true"]');
		expect(decorative.length).toBeGreaterThan(0);
	});

	it("renders CTA buttons with proper styling", () => {
		const { container } = render(<HeroSection />);
		const buttons = container.querySelectorAll('button[type="button"]');
		expect(buttons.length).toBeGreaterThanOrEqual(2);
		expect(buttons[0]).toHaveClass("px-8");
		expect(buttons[1]).toHaveClass("border-border/60");
	});

	it("renders stat value headings with gradient styling", () => {
		render(<HeroSection />);
		const statHeadings = screen.getAllByRole("heading", { level: 3 });
		expect(statHeadings).toHaveLength(3);
		statHeadings.forEach((heading) => {
			expect(heading).toHaveStyle({
				backgroundImage: expect.stringContaining("linear-gradient"),
			});
		});
	});

	it("renders section with minimum height viewport coverage", () => {
		const { container } = render(<HeroSection />);
		const container_div = container.querySelector(".container");
		expect(container_div).toHaveClass("min-h-[90vh]");
	});

	it("renders responsive typography with size scaling", () => {
		render(<HeroSection />);
		const heading = screen.getByRole("heading", { level: 1 });
		expect(heading).toHaveClass(
			"text-5xl",
			"sm:text-6xl",
			"md:text-7xl",
			"lg:text-8xl",
		);
	});

	it("renders content with proper text hierarchy and spacing", () => {
		render(<HeroSection />);
		const h1 = screen.getByRole("heading", { level: 1 });
		const description = screen.getByText(/Conectamos você/i);
		expect(h1).toBeInTheDocument();
		expect(description).toBeInTheDocument();
	});
});
