import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Trophy: () => <div data-testid="trophy-icon" />,
}));

vi.mock("@/features/billing", () => ({
	FEE_PAYMENT_METHOD_LABELS: {
		CREDIT_CARD: "Cartão de crédito",
		DEBIT_CARD: "Cartão de débito",
		PIX: "PIX",
		BOLETO: "Boleto",
	},
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value.toFixed(2)}`,
}));

import { FeeComparisonTable } from "./FeeComparisonTable";

describe("FeeComparisonTable", () => {
	it("renders table with headers", () => {
		const comparison = [];
		render(
			<FeeComparisonTable
				comparison={comparison}
				bestPaymentMethod={undefined}
				profAbsorbs={false}
			/>,
		);
		expect(screen.getByText("Método")).toBeInTheDocument();
		expect(screen.getByText("Taxa MP")).toBeInTheDocument();
		expect(screen.getByText("Plataforma")).toBeInTheDocument();
		expect(screen.getByText("Paciente paga")).toBeInTheDocument();
	});

	it("renders single payment method row with fees", () => {
		const comparison = [
			{
				paymentMethod: "CREDIT_CARD",
				mpFeeAmount: 100,
				platformFeeAmount: 50,
				professionalReceives: 850,
				patientPays: 1000,
			},
		];

		render(
			<FeeComparisonTable
				comparison={comparison}
				bestPaymentMethod={undefined}
				profAbsorbs={false}
			/>,
		);
		expect(screen.getByText("Cartão de crédito")).toBeInTheDocument();
		expect(screen.getByText("R$ 100.00")).toBeInTheDocument();
		expect(screen.getByText("R$ 50.00")).toBeInTheDocument();
		expect(screen.getByText("R$ 1000.00")).toBeInTheDocument();
	});

	it("renders multiple payment methods", () => {
		const comparison = [
			{
				paymentMethod: "CREDIT_CARD",
				mpFeeAmount: 100,
				platformFeeAmount: 50,
				professionalReceives: 850,
				patientPays: 1000,
			},
			{
				paymentMethod: "PIX",
				mpFeeAmount: 10,
				platformFeeAmount: 30,
				professionalReceives: 960,
				patientPays: 1000,
			},
		];

		render(
			<FeeComparisonTable
				comparison={comparison}
				bestPaymentMethod="PIX"
				profAbsorbs={false}
			/>,
		);
		expect(screen.getByText("Cartão de crédito")).toBeInTheDocument();
		expect(screen.getByText("PIX")).toBeInTheDocument();
	});

	it("highlights best payment method with trophy icon and green styling", () => {
		const comparison = [
			{
				paymentMethod: "CREDIT_CARD",
				mpFeeAmount: 100,
				platformFeeAmount: 50,
				professionalReceives: 850,
				patientPays: 1000,
			},
			{
				paymentMethod: "PIX",
				mpFeeAmount: 10,
				platformFeeAmount: 30,
				professionalReceives: 960,
				patientPays: 1000,
			},
		];

		render(
			<FeeComparisonTable
				comparison={comparison}
				bestPaymentMethod="PIX"
				profAbsorbs={false}
			/>,
		);
		expect(screen.getByTestId("trophy-icon")).toBeInTheDocument();
	});

	it("shows 'Você recebe' header when profAbsorbs is true", () => {
		const comparison = [
			{
				paymentMethod: "CREDIT_CARD",
				mpFeeAmount: 100,
				platformFeeAmount: 50,
				professionalReceives: 850,
				patientPays: 1000,
			},
		];

		render(
			<FeeComparisonTable
				comparison={comparison}
				bestPaymentMethod={undefined}
				profAbsorbs={true}
			/>,
		);
		expect(screen.getByText("Você recebe")).toBeInTheDocument();
		expect(screen.queryByText("Paciente paga")).not.toBeInTheDocument();
	});

	it("shows professional receives amount when profAbsorbs is true", () => {
		const comparison = [
			{
				paymentMethod: "DEBIT_CARD",
				mpFeeAmount: 50,
				platformFeeAmount: 25,
				professionalReceives: 925,
				patientPays: 1000,
			},
		];

		render(
			<FeeComparisonTable
				comparison={comparison}
				bestPaymentMethod={undefined}
				profAbsorbs={true}
			/>,
		);
		expect(screen.getByText("R$ 925.00")).toBeInTheDocument();
	});
});
