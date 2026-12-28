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
	it("should render the section label", () => {
		render(<BottomCtaSection />);
		expect(screen.getByText("Comece agora")).toBeInTheDocument();
	});

	it("should render the main heading", () => {
		render(<BottomCtaSection />);
		expect(screen.getByText(/Sua saúde merece/i)).toBeInTheDocument();
	});

	it("should render the section description", () => {
		render(<BottomCtaSection />);
		expect(
			screen.getByText(/Crie sua conta grátis e agende/i),
		).toBeInTheDocument();
	});

	it("should render call-to-action buttons with correct text", () => {
		render(<BottomCtaSection />);
		expect(
			screen.getByRole("link", { name: /Criar conta grátis/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: /Explorar profissionais/i }),
		).toBeInTheDocument();
	});

	it("should link to registration page", () => {
		render(<BottomCtaSection />);
		const registerLink = screen.getByRole("link", {
			name: /Criar conta grátis/i,
		});
		expect(registerLink).toHaveAttribute("href", "/auth/register");
	});

	it("should link to professionals page", () => {
		render(<BottomCtaSection />);
		const profLink = screen.getByRole("link", {
			name: /Explorar profissionais/i,
		});
		expect(profLink).toHaveAttribute("href", "/professionals");
	});

	it("should render both action buttons", () => {
		render(<BottomCtaSection />);
		const links = screen.getAllByRole("link");
		expect(links.length).toBeGreaterThanOrEqual(2);
	});

	it("should render footer text about free trial", () => {
		render(<BottomCtaSection />);
		expect(screen.getByText(/Sem cartão de crédito/i)).toBeInTheDocument();
		expect(screen.getByText(/Sem cartão de crédito/i)).toBeInTheDocument();
		expect(screen.getByText(/Cancele quando quiser/i)).toBeInTheDocument();
	});

	it("should render section with overflow-hidden styling", () => {
		const { container } = render(<BottomCtaSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("relative", "overflow-hidden", "py-32");
	});

	it("should have h2 heading for main title", () => {
		render(<BottomCtaSection />);
		const headings = screen.getAllByRole("heading", { level: 2 });
		expect(headings.length).toBeGreaterThan(0);
	});
});
