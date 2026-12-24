import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BottomCtaSection } from "./BottomCtaSection";

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		children,
		className,
		variant,
	}: {
		children: React.ReactNode;
		className?: string;
		variant?: string;
	}) => (
		<button type="button" className={className} data-variant={variant}>
			{children}
		</button>
	),
}));

describe("BottomCtaSection", () => {
	it("invites the visitor to start", () => {
		render(<BottomCtaSection />);

		expect(
			screen.getByRole("heading", { name: "Pronto para começar?" }),
		).toBeInTheDocument();
	});

	it("links to free sign up and to the professionals list", () => {
		render(<BottomCtaSection />);

		expect(
			screen.getByRole("link", { name: /Criar conta grátis/ }),
		).toHaveAttribute("href", "/auth/register");
		expect(
			screen.getByRole("link", { name: "Explorar profissionais" }),
		).toHaveAttribute("href", "/professionals");
	});

	it("renders section label", () => {
		render(<BottomCtaSection />);
		expect(screen.getByText("Comece agora")).toBeInTheDocument();
	});

	it("renders section description", () => {
		render(<BottomCtaSection />);
		expect(
			screen.getByText(
				"Junte-se a milhares de pacientes que já cuidam da saúde com mais praticidade.",
			),
		).toBeInTheDocument();
	});

	it("renders two action buttons", () => {
		render(<BottomCtaSection />);
		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThanOrEqual(2);
	});

	it("renders free account creation button", () => {
		render(<BottomCtaSection />);
		const createButton = screen.getByRole("link", {
			name: /Criar conta grátis/,
		});
		expect(createButton).toBeInTheDocument();
	});

	it("renders explore professionals button", () => {
		render(<BottomCtaSection />);
		const exploreButton = screen.getByRole("link", {
			name: "Explorar profissionais",
		});
		expect(exploreButton).toBeInTheDocument();
	});

	it("applies correct styling to section", () => {
		const { container } = render(<BottomCtaSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("py-24");
	});

	it("renders both links with correct target attributes", () => {
		render(<BottomCtaSection />);
		const links = screen.getAllByRole("link");
		expect(links.length).toBeGreaterThanOrEqual(2);
		links.forEach((link) => {
			expect(link).toHaveAttribute("href");
		});
	});
});
