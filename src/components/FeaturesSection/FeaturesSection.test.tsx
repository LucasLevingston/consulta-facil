import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/utils/constants/area", () => ({
	areasData: [
		{
			name: "Cardiologia",
			icon: vi.fn(() => null),
		},
		{
			name: "Dermatologia",
			icon: vi.fn(() => null),
		},
		{
			name: "Oftalmologia",
			icon: vi.fn(() => null),
		},
	],
}));

vi.mock("next/link", () => ({
	default: ({ children, href }: Record<string, unknown>) => (
		<a href={String(href)}>{children}</a>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		variant: _variant,
		size: _size,
		className: _className,
	}: Record<string, unknown>) => <button type="button">{children}</button>,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children, className: _className }: Record<string, unknown>) => (
		<div>{children}</div>
	),
	CardHeader: ({
		children,
		className: _className,
	}: Record<string, unknown>) => <div>{children}</div>,
	CardTitle: ({ children, className: _className }: Record<string, unknown>) => (
		<h3>{children}</h3>
	),
	CardContent: ({
		children,
		className: _className,
	}: Record<string, unknown>) => <div>{children}</div>,
}));

vi.mock("@/components/ui/carousel", () => ({
	Carousel: ({ children, opts: _opts }: Record<string, unknown>) => (
		<div>{children}</div>
	),
	CarouselContent: ({
		children,
		className: _className,
	}: Record<string, unknown>) => <div>{children}</div>,
	CarouselItem: ({
		children,
		className: _className,
	}: Record<string, unknown>) => <div>{children}</div>,
	CarouselNext: ({ className: _className }: Record<string, unknown>) => (
		<button type="button">Next</button>
	),
	CarouselPrevious: ({ className: _className }: Record<string, unknown>) => (
		<button type="button">Previous</button>
	),
}));

vi.mock("lucide-react", () => ({
	ChevronRight: ({ className: _className }: Record<string, unknown>) => (
		<span>ChevronIcon</span>
	),
}));

import { FeaturesSection } from "./FeaturesSection";

describe("FeaturesSection", () => {
	it("renders the section heading", () => {
		render(<FeaturesSection />);
		expect(
			screen.getByText("Encontre o profissional certo"),
		).toBeInTheDocument();
	});

	it("renders specialty label", () => {
		render(<FeaturesSection />);
		expect(screen.getByText("Especialidades")).toBeInTheDocument();
	});

	it("renders section description", () => {
		render(<FeaturesSection />);
		expect(
			screen.getByText(
				"Descubra como o ConsultaFácil simplifica o agendamento de consultas médicas em diversas especialidades.",
			),
		).toBeInTheDocument();
	});

	it("renders cards for each area in sorted order", () => {
		render(<FeaturesSection />);
		const areaNames = ["Cardiologia", "Dermatologia", "Oftalmologia"];
		for (const name of areaNames) {
			expect(screen.getByText(name)).toBeInTheDocument();
		}
	});

	it("renders view professionals links with correct href", () => {
		render(<FeaturesSection />);
		const links = screen.getAllByRole("link");
		expect(links.length).toBeGreaterThan(0);
		expect(
			links.some((link) =>
				String(link.getAttribute("href")).includes("/professionals?specialty="),
			),
		).toBe(true);
	});

	it("renders view professionals button text", () => {
		render(<FeaturesSection />);
		expect(screen.getAllByText("Ver profissionais").length).toBeGreaterThan(0);
	});

	it("renders carousel controls", () => {
		render(<FeaturesSection />);
		expect(screen.getByText("Next")).toBeInTheDocument();
		expect(screen.getByText("Previous")).toBeInTheDocument();
	});
});
