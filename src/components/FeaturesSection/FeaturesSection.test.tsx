import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	ChevronRight: () => null,
}));

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, ...props }: { children: React.ReactNode }) => (
		<button type="button" {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h3>{children}</h3>
	),
}));

vi.mock("@/components/ui/carousel", () => ({
	Carousel: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="carousel">{children}</div>
	),
	CarouselContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="carousel-content">{children}</div>
	),
	CarouselItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="carousel-item">{children}</div>
	),
	CarouselNext: () => <button type="button" data-testid="carousel-next" />,
	CarouselPrevious: () => (
		<button type="button" data-testid="carousel-previous" />
	),
}));

vi.mock("@/utils/constants/area", () => ({
	areasData: [
		{
			name: "Cardiologia",
			icon: () => <span>CardioIcon</span>,
		},
		{
			name: "Ortopedia",
			icon: () => <span>OrthoIcon</span>,
		},
	],
}));

import { FeaturesSection } from "./FeaturesSection";

describe("FeaturesSection", () => {
	it("renders the specialties section header", () => {
		render(<FeaturesSection />);
		expect(screen.getByText("Especialidades")).toBeInTheDocument();
		expect(
			screen.getByText("Encontre o profissional certo"),
		).toBeInTheDocument();
	});

	it("renders the section description", () => {
		render(<FeaturesSection />);
		expect(
			screen.getByText(
				"Descubra como o ConsultaFácil simplifica o agendamento de consultas médicas em diversas especialidades.",
			),
		).toBeInTheDocument();
	});

	it("renders carousel component with areas", () => {
		render(<FeaturesSection />);
		expect(screen.getByTestId("carousel")).toBeInTheDocument();
		expect(screen.getByTestId("carousel-content")).toBeInTheDocument();
	});

	it("renders area cards for each specialty", () => {
		render(<FeaturesSection />);
		const cards = screen.getAllByTestId("card");
		expect(cards.length).toBeGreaterThan(0);
	});

	it("renders links with correct professional search URLs", () => {
		render(<FeaturesSection />);
		const links = screen.getAllByRole("link");
		expect(links.length).toBeGreaterThan(0);
		expect(links[0]).toHaveAttribute(
			"href",
			expect.stringContaining("/professionals?specialty="),
		);
	});
});
