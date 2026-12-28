import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FeaturesSection } from "./FeaturesSection";

vi.mock("@/components/ui/carousel", () => ({
	Carousel: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
	CarouselContent: ({ children }: React.PropsWithChildren) => (
		<div>{children}</div>
	),
	CarouselItem: ({ children }: React.PropsWithChildren) => (
		<div>{children}</div>
	),
	CarouselNext: () => null,
	CarouselPrevious: () => null,
}));

describe("FeaturesSection", () => {
	it("mostra o título e o link para os profissionais", () => {
		render(<FeaturesSection />);
		expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
			"Encontre o profissional certo",
		);
		expect(
			screen
				.getAllByRole("link")
				.some((l) => l.getAttribute("href") === "/professionals"),
		).toBe(true);
	});
});
