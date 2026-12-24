import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "./Footer";

vi.mock("next/link", () => ({
	default: ({ children, href }: Record<string, unknown>) => (
		<a href={href as string}>{children}</a>
	),
}));

describe("Footer", () => {
	it("should render the copyright text", () => {
		render(<Footer />);
		expect(
			screen.getByText(/© 2024 Saúde Fácil. Todos os direitos reservados./),
		).toBeInTheDocument();
	});

	it("should render the terms of service link", () => {
		render(<Footer />);
		const termsLink = screen.getByRole("link", {
			name: /Termos de Serviço/,
		});
		expect(termsLink).toBeInTheDocument();
		expect(termsLink).toHaveAttribute("href", "/terms-of-service");
	});

	it("should render the privacy policy link", () => {
		render(<Footer />);
		const privacyLink = screen.getByRole("link", {
			name: /Privacidade/,
		});
		expect(privacyLink).toBeInTheDocument();
		expect(privacyLink).toHaveAttribute("href", "/privacy-policy");
	});

	it("should have correct number of navigation links", () => {
		render(<Footer />);
		const links = screen.getAllByRole("link");
		expect(links).toHaveLength(2);
	});

	it("should apply footer semantic HTML", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toBeInTheDocument();
	});

	it("should have flex layout classes", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("flex");
		expect(footer).toHaveClass("w-full");
	});

	it("should render all navigation links", () => {
		render(<Footer />);
		const links = screen.getAllByRole("link");
		expect(links).toHaveLength(2);
		links.forEach((link) => {
			expect(link.getAttribute("href")).toBeTruthy();
		});
	});

	it("should contain both terms and privacy links in nav element", () => {
		const { container } = render(<Footer />);
		const nav = container.querySelector("nav");
		expect(nav).toBeInTheDocument();
		expect(nav?.querySelectorAll("a")).toHaveLength(2);
	});
});
