import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";

describe("Footer", () => {
	it("renders copyright text", () => {
		render(<Footer />);
		expect(
			screen.getByText(/Todos os direitos reservados/i),
		).toBeInTheDocument();
	});

	it("renders Termos de Serviço link", () => {
		render(<Footer />);
		const link = screen.getByRole("link", { name: "Termos de Serviço" });
		expect(link).toHaveAttribute("href", "/terms-of-service");
	});

	it("renders Privacidade link", () => {
		render(<Footer />);
		const link = screen.getByRole("link", { name: "Privacidade" });
		expect(link).toHaveAttribute("href", "/privacy-policy");
	});

	it("renders footer as semantic footer element", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toBeInTheDocument();
	});

	it("renders both navigation links", () => {
		render(<Footer />);
		const links = screen.getAllByRole("link");
		expect(links).toHaveLength(2);
	});
});
