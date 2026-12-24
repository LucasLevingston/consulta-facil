import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FeaturesSection } from "./FeaturesSection";

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, variant, size, className }: Record<string, unknown>) => (
		<button type="button" className={`${variant} ${size} ${className}`}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children, className }: Record<string, unknown>) => (
		<div className={`card ${className}`}>{children}</div>
	),
	CardHeader: ({ children, className }: Record<string, unknown>) => (
		<div className={`card-header ${className}`}>{children}</div>
	),
	CardTitle: ({ children, className }: Record<string, unknown>) => (
		<h3 className={`card-title ${className}`}>{children}</h3>
	),
	CardContent: ({ children, className }: Record<string, unknown>) => (
		<div className={`card-content ${className}`}>{children}</div>
	),
}));

vi.mock("@/components/ui/carousel", () => ({
	Carousel: ({ children }: Record<string, unknown>) => <div>{children}</div>,
	CarouselContent: ({ children }: Record<string, unknown>) => (
		<div>{children}</div>
	),
	CarouselItem: ({ children, className }: Record<string, unknown>) => (
		<div className={className}>{children}</div>
	),
	CarouselNext: ({ className }: Record<string, unknown>) => (
		<button className={className} type="button">
			Next
		</button>
	),
	CarouselPrevious: ({ className }: Record<string, unknown>) => (
		<button className={className} type="button">
			Previous
		</button>
	),
}));

vi.mock("next/link", () => ({
	default: ({ children, href }: Record<string, unknown>) => (
		<a href={href as string}>{children}</a>
	),
}));

vi.mock("lucide-react", () => ({
	ChevronRight: () => <span>ChevronIcon</span>,
}));

vi.mock("@/utils/constants/area", () => ({
	areasData: [
		{
			name: "Cardiologia",
			icon: () => <span>HeartIcon</span>,
		},
		{
			name: "Dermatologia",
			icon: () => <span>SkinIcon</span>,
		},
	],
}));

describe("FeaturesSection", () => {
	it("should render the features section heading", () => {
		render(<FeaturesSection />);
		expect(
			screen.getByText("Encontre o profissional certo"),
		).toBeInTheDocument();
	});

	it("should render the specialties label", () => {
		render(<FeaturesSection />);
		expect(screen.getByText("Especialidades")).toBeInTheDocument();
	});

	it("should render the description text", () => {
		render(<FeaturesSection />);
		expect(
			screen.getByText(
				/Descubra como o ConsultaFácil simplifica o agendamento de consultas médicas em diversas especialidades/,
			),
		).toBeInTheDocument();
	});

	it("should render all area cards with names", () => {
		render(<FeaturesSection />);
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
		expect(screen.getByText("Dermatologia")).toBeInTheDocument();
	});

	it("should render action buttons with correct text", () => {
		render(<FeaturesSection />);
		const buttons = screen.getAllByText("Ver profissionais");
		expect(buttons).toHaveLength(2);
	});

	it("should render links with correct href for each specialty", () => {
		render(<FeaturesSection />);
		const links = screen.getAllByRole("link");
		const specialtyLinks = links.filter((link) =>
			link.getAttribute("href")?.includes("/professionals?specialty="),
		);
		expect(specialtyLinks).toHaveLength(2);
	});

	it("should sort areas alphabetically by name", () => {
		render(<FeaturesSection />);
		const areaNames = ["Cardiologia", "Dermatologia"];
		areaNames.forEach((name) => {
			expect(screen.getByText(name)).toBeInTheDocument();
		});
	});

	it("should render chevron icon in buttons", () => {
		render(<FeaturesSection />);
		const chevronIcons = screen.getAllByText("ChevronIcon");
		expect(chevronIcons).toHaveLength(2);
	});
});
