import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FeaturesSection } from "./FeaturesSection";

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, className, ...props }: unknown) => (
		<button className={className} {...props} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children, className }: unknown) => (
		<div data-testid="card" className={className}>
			{children}
		</div>
	),
	CardHeader: ({ children, className }: unknown) => (
		<div data-testid="card-header" className={className}>
			{children}
		</div>
	),
	CardTitle: ({ children, className }: unknown) => (
		<h3 data-testid="card-title" className={className}>
			{children}
		</h3>
	),
	CardContent: ({ children, className }: unknown) => (
		<div data-testid="card-content" className={className}>
			{children}
		</div>
	),
}));

vi.mock("@/components/ui/carousel", () => ({
	Carousel: ({ children, opts: _opts }: unknown) => (
		<div data-testid="carousel">{children}</div>
	),
	CarouselContent: ({ children, className }: unknown) => (
		<div data-testid="carousel-content" className={className}>
			{children}
		</div>
	),
	CarouselItem: ({ children, className, key }: unknown) => (
		<div data-testid="carousel-item" className={className} key={key}>
			{children}
		</div>
	),
	CarouselPrevious: ({ className }: unknown) => (
		<button data-testid="carousel-prev" className={className} type="button">
			Previous
		</button>
	),
	CarouselNext: ({ className }: unknown) => (
		<button data-testid="carousel-next" className={className} type="button">
			Next
		</button>
	),
}));

vi.mock("next/link", () => ({
	default: ({ children, href }: unknown) => (
		<a href={href} data-testid={`link-${href}`}>
			{children}
		</a>
	),
}));

vi.mock("lucide-react", () => ({
	ChevronRight: (props: unknown) => (
		<span data-testid="chevron-icon" {...props} />
	),
}));

vi.mock("@/utils/constants/area", () => ({
	areasData: [
		{
			name: "Cardiologia",
			icon: vi.fn(() => <span>CardioIcon</span>),
		},
		{
			name: "Dermatologia",
			icon: vi.fn(() => <span>DermaIcon</span>),
		},
		{
			name: "Oftalmologia",
			icon: vi.fn(() => <span>OftIcon</span>),
		},
	],
}));

describe("FeaturesSection", () => {
	it("renders section with correct title", () => {
		render(<FeaturesSection />);

		expect(
			screen.getByText("Encontre o profissional certo"),
		).toBeInTheDocument();
	});

	it("renders section subtitle", () => {
		render(<FeaturesSection />);

		expect(
			screen.getByText(
				/Descubra como o ConsultaFácil simplifica o agendamento/i,
			),
		).toBeInTheDocument();
	});

	it("renders specialty label", () => {
		render(<FeaturesSection />);

		expect(screen.getByText("Especialidades")).toBeInTheDocument();
	});

	it("renders carousel component", () => {
		render(<FeaturesSection />);

		expect(screen.getByTestId("carousel")).toBeInTheDocument();
	});

	it("renders carousel items for each area", () => {
		render(<FeaturesSection />);

		const items = screen.getAllByTestId("carousel-item");
		expect(items).toHaveLength(3);
	});

	it("renders area names as card titles", () => {
		render(<FeaturesSection />);

		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
		expect(screen.getByText("Dermatologia")).toBeInTheDocument();
		expect(screen.getByText("Oftalmologia")).toBeInTheDocument();
	});

	it("renders view professionals button for each area", () => {
		render(<FeaturesSection />);

		const buttons = screen.getAllByRole("button", {
			name: /ver profissionais/i,
		});
		expect(buttons).toHaveLength(3);
	});

	it("creates correct links for each specialty", () => {
		render(<FeaturesSection />);

		const cardioLink = screen.getByTestId(
			"link-/professionals?specialty=Cardiologia",
		);
		const dermaLink = screen.getByTestId(
			"link-/professionals?specialty=Dermatologia",
		);

		expect(cardioLink).toBeInTheDocument();
		expect(dermaLink).toBeInTheDocument();
	});

	it("renders chevron icons in buttons", () => {
		render(<FeaturesSection />);

		const chevrons = screen.getAllByTestId("chevron-icon");
		expect(chevrons.length).toBeGreaterThanOrEqual(1);
	});

	it("renders carousel navigation buttons", () => {
		render(<FeaturesSection />);

		const prevButton = screen.getByTestId("carousel-prev");
		const nextButton = screen.getByTestId("carousel-next");

		expect(prevButton).toBeInTheDocument();
		expect(nextButton).toBeInTheDocument();
	});

	it("applies correct CSS classes to section", () => {
		const { container } = render(<FeaturesSection />);
		const section = container.querySelector("section");

		expect(section).toHaveClass("border-b", "border-border", "py-20");
	});

	it("renders specialty descriptions", () => {
		render(<FeaturesSection />);

		expect(
			screen.getByText(
				/Encontre o melhor profissional da área de cardiologia/i,
			),
		).toBeInTheDocument();
		expect(
			screen.getByText(
				/Encontre o melhor profissional da área de dermatologia/i,
			),
		).toBeInTheDocument();
	});

	it("displays correct heading level hierarchy", () => {
		render(<FeaturesSection />);

		const h2 = screen.getByRole("heading", {
			level: 2,
		});
		expect(h2).toHaveTextContent("Encontre o profissional certo");
	});
});
