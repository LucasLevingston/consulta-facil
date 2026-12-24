import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/plans/hooks", () => ({
	useMySubscription: vi.fn(),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description }: { title: string; description: string }) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: unknown }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));
vi.mock("next/link", () => ({
	default: ({ children, href }: { children: unknown; href: string }) => (
		<a href={href}>{children}</a>
	),
}));

import { useMySubscription } from "@/components/custom/plans/hooks";
import { PaymentMethodView } from "./payment-method-view";

const mockUseMySubscription = vi.mocked(useMySubscription);

describe("PaymentMethodView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders the page header with title and description", () => {
		mockUseMySubscription.mockReturnValue({
			data: { status: "ACTIVE" },
		} as never);

		render(<PaymentMethodView />);

		expect(screen.getByText("Método de Pagamento")).toBeInTheDocument();
		expect(
			screen.getByText("Gerencie o método de pagamento da sua assinatura."),
		).toBeInTheDocument();
	});

	it("renders the suspense boundary", () => {
		mockUseMySubscription.mockReturnValue({
			data: { status: "ACTIVE" },
		} as never);

		render(<PaymentMethodView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("displays no subscription alert when subscription is not active", () => {
		mockUseMySubscription.mockReturnValue({
			data: { status: "INACTIVE" },
		} as never);

		render(<PaymentMethodView />);

		expect(screen.getByText("Sem assinatura ativa")).toBeInTheDocument();
		expect(
			screen.getByText(
				/Você não possui uma assinatura ativa. Assine um plano para gerenciar/,
			),
		).toBeInTheDocument();
	});

	it("displays payment card when subscription is active", () => {
		mockUseMySubscription.mockReturnValue({
			data: { status: "ACTIVE" },
		} as never);

		render(<PaymentMethodView />);

		expect(screen.getByText("Pagamento via gateway")).toBeInTheDocument();
		expect(
			screen.getByText(/Seu método de pagamento é gerenciado pelo gateway/),
		).toBeInTheDocument();
	});

	it("displays management instructions when subscription is active", () => {
		mockUseMySubscription.mockReturnValue({
			data: { status: "ACTIVE" },
		} as never);

		render(<PaymentMethodView />);

		expect(screen.getByText("Gerenciamento externo")).toBeInTheDocument();
		expect(
			screen.getByText(/Para atualizar seu cartão ou método de pagamento/),
		).toBeInTheDocument();
	});

	it("renders back button with link to billing settings", () => {
		mockUseMySubscription.mockReturnValue({
			data: { status: "ACTIVE" },
		} as never);

		render(<PaymentMethodView />);

		const backLink = screen.getByRole("link", { hidden: true });
		expect(backLink).toHaveAttribute("href", "/settings/billing");
	});

	it("hides active subscription content when subscription is not active", () => {
		mockUseMySubscription.mockReturnValue({
			data: { status: "INACTIVE" },
		} as never);

		render(<PaymentMethodView />);

		expect(screen.queryByText("Pagamento via gateway")).not.toBeInTheDocument();
	});
});
