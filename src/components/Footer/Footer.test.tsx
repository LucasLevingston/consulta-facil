import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({ children, href, className }: Record<string, unknown>) => (
		<a href={String(href)} className={String(className)}>
			{children}
		</a>
	),
}));

import { Footer } from "./Footer";

describe("Footer", () => {
	it("renders footer element", () => {
		const { container } = render(<Footer />);
		expect(container.querySelector("footer")).toBeInTheDocument();
	});

	it("renders copyright text", () => {
		render(<Footer />);
		expect(screen.getByText(/© 2024 Saúde Fácil/)).toBeInTheDocument();
	});

	it("renders all rights reserved text", () => {
		render(<Footer />);
		expect(
			screen.getByText(/Todos os direitos reservados/),
		).toBeInTheDocument();
	});

	it("renders terms of service link with correct href", () => {
		render(<Footer />);
		const termsLink = screen.getByRole("link", { name: /Termos de Serviço/ });
		expect(termsLink).toHaveAttribute("href", "/terms-of-service");
	});

	it("renders privacy policy link with correct href", () => {
		render(<Footer />);
		const privacyLink = screen.getByRole("link", { name: /Privacidade/ });
		expect(privacyLink).toHaveAttribute("href", "/privacy-policy");
	});

	it("renders both navigation links", () => {
		render(<Footer />);
		expect(
			screen.getByRole("link", { name: /Termos de Serviço/ }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: /Privacidade/ }),
		).toBeInTheDocument();
	});

	it("applies correct styling classes to links", () => {
		render(<Footer />);
		const termsLink = screen.getByRole("link", { name: /Termos de Serviço/ });
		expect(termsLink).toHaveClass("text-xs");
		expect(termsLink).toHaveClass("underline-offset-4");
		expect(termsLink).toHaveClass("hover:underline");
	});
});
