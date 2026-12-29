import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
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

vi.mock("@/components/pricing/PricingCard", () => ({
	PricingCard: ({ name, tier }: { name: string; tier: string }) => (
		<div data-testid={`pricing-card-${tier}`}>{name}</div>
	),
}));

vi.mock("@/components/pricing/pricing.data", () => ({
	professionalPlans: [
		{ tier: "ESSENTIAL", name: "Essencial" },
		{ tier: "PRO", name: "Pro" },
		{ tier: "PREMIUM", name: "Premium" },
	],
}));

import { TrialPage } from "./trial-page";

describe("TrialPage", () => {
	it("renders '14 dias grátis' headline", () => {
		render(<TrialPage />);
		expect(screen.getByText(/14 dias grátis/)).toBeInTheDocument();
	});

	it("renders trust badges (Sem cartão de crédito)", () => {
		render(<TrialPage />);
		expect(screen.getAllByText(/Sem cartão de crédito/)).toHaveLength(3);
	});

	it("does not render invented metrics (1.200+)", () => {
		render(<TrialPage />);
		expect(screen.queryByText("1.200+")).not.toBeInTheDocument();
	});

	it("does not render fake profile cards", () => {
		render(<TrialPage />);
		expect(
			screen.queryByText("Seu perfil aparece aqui"),
		).not.toBeInTheDocument();
	});

	it("renders features section (Agenda inteligente)", () => {
		render(<TrialPage />);
		expect(screen.getByText("Agenda inteligente")).toBeInTheDocument();
	});

	it("renders trial offer (14 dias para testar tudo)", () => {
		render(<TrialPage />);
		expect(screen.getByText(/14 dias para testar tudo/)).toBeInTheDocument();
	});

	it("renders pricing section (after trial)", () => {
		render(<TrialPage />);
		expect(screen.getByText(/Escolha o plano ideal/)).toBeInTheDocument();
	});

	it("renders final CTA", () => {
		render(<TrialPage />);
		expect(screen.getByText("Pronto para começar?")).toBeInTheDocument();
	});
});
