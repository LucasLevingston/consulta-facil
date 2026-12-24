import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "./Footer";

vi.mock("next/link", () => ({
	default: ({ children, href }: Record<string, unknown>) => (
		<a href={href as string}>{children}</a>
	),
}));

describe("Footer", () => {
	it("renders footer semantic element", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toBeInTheDocument();
	});

	it("displays copyright text", () => {
		render(<Footer />);
		expect(screen.getByText(/© 2024 Saúde Fácil/)).toBeInTheDocument();
	});

	it("displays reserved rights text", () => {
		render(<Footer />);
		expect(
			screen.getByText(/Todos os direitos reservados/),
		).toBeInTheDocument();
	});

	it("renders navigation element", () => {
		const { container } = render(<Footer />);
		const nav = container.querySelector("nav");
		expect(nav).toBeInTheDocument();
	});

	it("renders terms of service link", () => {
		render(<Footer />);
		const termsLink = screen.getByRole("link", { name: /Termos de Serviço/ });
		expect(termsLink).toBeInTheDocument();
		expect(termsLink).toHaveAttribute("href", "/terms-of-service");
	});

	it("renders privacy policy link", () => {
		render(<Footer />);
		const privacyLink = screen.getByRole("link", { name: /Privacidade/ });
		expect(privacyLink).toBeInTheDocument();
		expect(privacyLink).toHaveAttribute("href", "/privacy-policy");
	});

	it("renders exactly two footer links", () => {
		render(<Footer />);
		const links = screen.getAllByRole("link");
		expect(links).toHaveLength(2);
	});

	it("applies flex layout classes to footer", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("flex");
		expect(footer).toHaveClass("w-full");
		expect(footer).toHaveClass("shrink-0");
	});

	it("applies border and padding classes", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("border-t");
		expect(footer).toHaveClass("px-4");
		expect(footer).toHaveClass("py-6");
	});

	it("copyright text has muted color styling", () => {
		const { container } = render(<Footer />);
		const copyrightParagraph = container.querySelector("p");
		expect(copyrightParagraph).toHaveClass("text-xs");
		expect(copyrightParagraph).toHaveClass("text-gray-500");
	});

	it("footer links are clickable", () => {
		render(<Footer />);
		const links = screen.getAllByRole("link");
		links.forEach((link) => {
			expect(link.getAttribute("href")).toBeTruthy();
		});
	});

	it("all footer links are present in navigation", () => {
		const { container } = render(<Footer />);
		const navLinks = container.querySelectorAll("nav a");
		expect(navLinks.length).toBeGreaterThan(0);
	});
});
