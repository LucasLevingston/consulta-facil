import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		children,
		_asChild,
	}: {
		children: React.ReactNode;
		asChild?: boolean;
	}) => (
		<button type="button" data-testid="custom-button">
			{children}
		</button>
	),
}));

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
		className,
	}: {
		href: string;
		children: React.ReactNode;
		className?: string;
	}) => (
		<a href={href} className={className}>
			{children}
		</a>
	),
}));

import NotFound from "./not-found";

describe("NotFound", () => {
	it("renders the 404 heading", () => {
		render(<NotFound />);

		const headings = screen.getAllByText("404");
		expect(headings.length).toBeGreaterThan(0);
	});

	it("displays not found message in portuguese", () => {
		render(<NotFound />);

		expect(screen.getByText("Página não encontrada")).toBeInTheDocument();
	});

	it("renders button to go home", () => {
		render(<NotFound />);

		const homeButton = screen.getByRole("button", {
			name: /Voltar ao início/i,
		});
		expect(homeButton).toBeInTheDocument();
	});

	it("renders link to home with correct href", () => {
		render(<NotFound />);

		const homeLink = screen.getByRole("link", { name: /Voltar ao início/i });
		expect(homeLink).toHaveAttribute("href", "/");
	});

	it("renders link to professionals", () => {
		render(<NotFound />);

		const professionalsLink = screen.getByRole("link", {
			name: /Ver profissionais/i,
		});
		expect(professionalsLink).toBeInTheDocument();
		expect(professionalsLink).toHaveAttribute("href", "/professionals");
	});

	it("renders home icon within the button", () => {
		render(<NotFound />);

		expect(screen.getByRole("button")).toBeInTheDocument();
	});

	it("renders container with proper layout classes", () => {
		const { container } = render(<NotFound />);

		const mainDiv = container.firstChild;
		expect(mainDiv).toHaveClass("flex");
		expect(mainDiv).toHaveClass("items-center");
		expect(mainDiv).toHaveClass("justify-center");
	});

	it("renders both home link and professionals link", () => {
		render(<NotFound />);

		const links = screen.getAllByRole("link");
		expect(links.length).toBeGreaterThanOrEqual(2);
		expect(links.some((link) => link.getAttribute("href") === "/")).toBe(true);
		expect(
			links.some((link) => link.getAttribute("href") === "/professionals"),
		).toBe(true);
	});

	it("renders the professional text link with muted styling", () => {
		render(<NotFound />);

		const profLink = screen.getByRole("link", {
			name: /Ver profissionais/i,
		});
		expect(profLink).toHaveClass("text-muted-foreground");
	});
});
