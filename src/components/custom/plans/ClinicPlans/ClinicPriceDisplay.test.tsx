import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		className,
		variant,
	}: {
		children: React.ReactNode;
		className?: string;
		variant?: string;
	}) => (
		<div data-testid="badge" className={className} data-variant={variant}>
			{children}
		</div>
	),
}));

vi.mock("@/utils/constants/base-price", () => ({
	BASE_PRICE: 100,
}));

vi.mock("@/utils/constants/free-consults-per-professional", () => ({
	FREE_CONSULTS_PER_PROFESSIONAL: 5,
}));

import { ClinicPriceDisplay } from "./ClinicPriceDisplay";

describe("ClinicPriceDisplay", () => {
	it("renderiza 'Grátis' quando isFree é true", () => {
		render(
			<ClinicPriceDisplay
				isFree={true}
				calcPrice={0}
				extraProfessionals={0}
				calcProfessionals={1}
			/>,
		);
		expect(screen.getByText("Grátis")).toBeInTheDocument();
	});

	it("mostra número de consultas gratuitas quando isFree é true", () => {
		render(
			<ClinicPriceDisplay
				isFree={true}
				calcPrice={0}
				extraProfessionals={0}
				calcProfessionals={2}
			/>,
		);
		expect(
			screen.getByText(/10 consultas gratuitas incluídas/),
		).toBeInTheDocument();
	});

	it("renderiza preço formatado quando isFree é false", () => {
		render(
			<ClinicPriceDisplay
				isFree={false}
				calcPrice={150}
				extraProfessionals={1}
				calcProfessionals={1}
			/>,
		);
		expect(screen.getByText(/R\$ 150,00/)).toBeInTheDocument();
		expect(screen.getByText(/\/mês/)).toBeInTheDocument();
	});

	it("mostra breakdown de preço quando isFree é false", () => {
		const { container } = render(
			<ClinicPriceDisplay
				isFree={false}
				calcPrice={150}
				extraProfessionals={2}
				calcProfessionals={1}
			/>,
		);
		expect(container.textContent).toContain("Base R$");
		expect(container.textContent).toContain("2 profissional");
	});

	it("renderiza badge de plano grátis quando isFree é true", () => {
		render(
			<ClinicPriceDisplay
				isFree={true}
				calcPrice={0}
				extraProfessionals={0}
				calcProfessionals={1}
			/>,
		);
		expect(screen.getByText("Plano grátis")).toBeInTheDocument();
	});

	it("renderiza badge com número de profissionais extras quando isFree é false", () => {
		render(
			<ClinicPriceDisplay
				isFree={false}
				calcPrice={150}
				extraProfessionals={3}
				calcProfessionals={1}
			/>,
		);
		expect(screen.getByText("3 além do limite")).toBeInTheDocument();
	});
});
