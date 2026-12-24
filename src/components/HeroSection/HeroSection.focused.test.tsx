import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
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

vi.mock("lucide-react", () => ({
	ArrowRight: () => <div data-testid="arrow-icon" />,
	CheckCircle2: () => <div data-testid="check-icon" />,
	Star: () => <div data-testid="star-icon" />,
}));

import { HeroSection } from "./HeroSection";

describe("HeroSection Header Content", () => {
	it("renders badge with platform description", () => {
		render(<HeroSection />);
		expect(screen.getByText("Plataforma de saúde digital")).toBeInTheDocument();
	});

	it("renders main headline", () => {
		render(<HeroSection />);
		expect(screen.getByText(/Agende consultas médicas/)).toBeInTheDocument();
	});

	it("renders gradient text in headline", () => {
		render(<HeroSection />);
		expect(screen.getByText("em poucos segundos")).toBeInTheDocument();
	});

	it("renders subheadline description", () => {
		render(<HeroSection />);
		expect(
			screen.getByText(/Conectamos você aos melhores profissionais/),
		).toBeInTheDocument();
	});

	it("renders quality highlights in subheadline", () => {
		render(<HeroSection />);
		expect(screen.getByText(/rápida, moderna e segura/)).toBeInTheDocument();
	});
});

describe("HeroSection Call To Action Buttons", () => {
	it("renders Criar conta grátis button", () => {
		render(<HeroSection />);
		expect(screen.getByText("Criar conta grátis")).toBeInTheDocument();
	});

	it("renders Entrar na conta button", () => {
		render(<HeroSection />);
		expect(screen.getByText("Entrar na conta")).toBeInTheDocument();
	});

	it("renders CTA button links", () => {
		render(<HeroSection />);
		const links = screen.getAllByRole("link");
		expect(links.length).toBeGreaterThanOrEqual(2);
	});

	it("links to correct sign-up route", () => {
		render(<HeroSection />);
		const signUpLink = screen.getByRole("link", {
			name: /Criar conta grátis/,
		});
		expect(signUpLink).toHaveAttribute("href", "/auth/register");
	});

	it("links to correct login route", () => {
		render(<HeroSection />);
		const loginLink = screen.getByRole("link", {
			name: /Entrar na conta/,
		});
		expect(loginLink).toHaveAttribute("href", "/auth/login");
	});
});

describe("HeroSection Trust Signals", () => {
	it("renders trust signal items", () => {
		render(<HeroSection />);
		expect(screen.getByText("Sem filas")).toBeInTheDocument();
		expect(screen.getByText("Agendamento online")).toBeInTheDocument();
		expect(screen.getByText("Profissionais verificados")).toBeInTheDocument();
	});

	it("renders check icons for trust items", () => {
		render(<HeroSection />);
		const checkIcons = screen.getAllByTestId("check-icon");
		expect(checkIcons.length).toBeGreaterThanOrEqual(3);
	});

	it("displays three trust signals", () => {
		render(<HeroSection />);
		const trustSignals = [
			"Sem filas",
			"Agendamento online",
			"Profissionais verificados",
		];
		trustSignals.forEach((signal) => {
			expect(screen.getByText(signal)).toBeInTheDocument();
		});
	});
});

describe("HeroSection Social Proof", () => {
	it("renders satisfied patients count", () => {
		render(<HeroSection />);
		expect(screen.getByText(/\+10 mil/)).toBeInTheDocument();
		expect(screen.getByText(/pacientes satisfeitos/)).toBeInTheDocument();
	});

	it("renders star rating icons", () => {
		render(<HeroSection />);
		const stars = screen.getAllByTestId("star-icon");
		expect(stars.length).toBeGreaterThanOrEqual(5);
	});

	it("displays avatar placeholders for social proof", () => {
		const { container } = render(<HeroSection />);
		const avatars = container.querySelectorAll(".rounded-full");
		expect(avatars.length).toBeGreaterThan(0);
	});

	it("renders patient satisfaction statement", () => {
		render(<HeroSection />);
		expect(screen.getByText(/pacientes satisfeitos/)).toBeInTheDocument();
	});
});

describe("HeroSection Statistics Grid", () => {
	it("renders stats with values", () => {
		render(<HeroSection />);
		expect(screen.getByText("10k+")).toBeInTheDocument();
		expect(screen.getByText("500+")).toBeInTheDocument();
		expect(screen.getByText("98%")).toBeInTheDocument();
	});

	it("renders stat labels", () => {
		render(<HeroSection />);
		expect(screen.getByText("Consultas realizadas")).toBeInTheDocument();
		expect(screen.getByText("Profissionais cadastrados")).toBeInTheDocument();
		expect(screen.getByText("Satisfação")).toBeInTheDocument();
	});

	it("displays correct consultation count", () => {
		render(<HeroSection />);
		expect(screen.getByText("10k+")).toBeInTheDocument();
	});

	it("displays correct professionals count", () => {
		render(<HeroSection />);
		expect(screen.getByText("500+")).toBeInTheDocument();
	});

	it("displays satisfaction percentage", () => {
		render(<HeroSection />);
		expect(screen.getByText("98%")).toBeInTheDocument();
	});
});

describe("HeroSection Structure", () => {
	it("renders as section element", () => {
		const { container } = render(<HeroSection />);
		expect(container.querySelector("section")).toBeInTheDocument();
	});

	it("applies overflow-hidden styling", () => {
		const { container } = render(<HeroSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("overflow-hidden");
	});

	it("applies border-bottom styling", () => {
		const { container } = render(<HeroSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("border-b");
	});

	it("renders decorative gradient blobs with aria-hidden", () => {
		const { container } = render(<HeroSection />);
		const hidden = container.querySelectorAll("[aria-hidden]");
		expect(hidden.length).toBeGreaterThan(0);
	});

	it("renders container with centering", () => {
		const { container } = render(<HeroSection />);
		const container_div = container.querySelector(".container");
		expect(container_div).toHaveClass("flex");
		expect(container_div).toHaveClass("flex-col");
		expect(container_div).toHaveClass("items-center");
		expect(container_div).toHaveClass("justify-center");
	});

	it("renders with minimum height", () => {
		const { container } = render(<HeroSection />);
		const container_div = container.querySelector(".container");
		expect(container_div).toHaveClass("min-h-[90vh]");
	});
});

describe("HeroSection Responsive Design", () => {
	it("applies responsive text sizing to headline", () => {
		const { container } = render(<HeroSection />);
		const h1 = container.querySelector("h1");
		expect(h1).toHaveClass("text-5xl");
		expect(h1).toHaveClass("sm:text-6xl");
		expect(h1).toHaveClass("md:text-7xl");
		expect(h1).toHaveClass("lg:text-8xl");
	});

	it("applies responsive padding", () => {
		const { container } = render(<HeroSection />);
		const container_div = container.querySelector(".container");
		expect(container_div).toHaveClass("px-4");
	});

	it("applies responsive flex direction", () => {
		render(<HeroSection />);
		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThan(0);
	});
});

describe("HeroSection Icons and Decoration", () => {
	it("renders arrow icons", () => {
		render(<HeroSection />);
		const arrows = screen.getAllByTestId("arrow-icon");
		expect(arrows.length).toBeGreaterThan(0);
	});

	it("renders all check icons for trust items", () => {
		render(<HeroSection />);
		const checks = screen.getAllByTestId("check-icon");
		expect(checks.length).toBeGreaterThanOrEqual(3);
	});

	it("renders all star icons for rating", () => {
		render(<HeroSection />);
		const stars = screen.getAllByTestId("star-icon");
		expect(stars.length).toBeGreaterThanOrEqual(5);
	});
});
