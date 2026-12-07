import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/professionals/hooks", () => ({
	useApplicationStatus: vi.fn(),
}));
vi.mock("@/components/services/consultation-price-card", () => ({
	ConsultationPriceCard: ({
		consultationPrice,
	}: {
		consultationPrice: number | null;
	}) => <div>ConsultationPriceCard:{String(consultationPrice)}</div>,
}));
vi.mock("@/components/services/payment-settings-card", () => ({
	PaymentSettingsCard: ({
		acceptedPaymentMethods,
		paymentTiming,
	}: {
		acceptedPaymentMethods: string[];
		paymentTiming: string | null;
	}) => (
		<div>
			PaymentSettingsCard:{acceptedPaymentMethods.join(",")}:
			{String(paymentTiming)}
		</div>
	),
}));
vi.mock("@/components/services/services-card", () => ({
	ServicesCard: ({ professionalId }: { professionalId: string }) => (
		<div>ServicesCard:{professionalId}</div>
	),
}));

import { useApplicationStatus } from "@/components/professionals/hooks";
import { ServicesContent } from "./ServicesContent";

const mockUseApplicationStatus = vi.mocked(useApplicationStatus);

describe("ServicesContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renderiza os três cards repassando os dados do profissional", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: {
				id: "prof-1",
				consultationPrice: 150,
				acceptedPaymentMethods: ["PIX"],
				paymentTiming: "AT_CONSULTATION",
			},
		} as never);
		render(<ServicesContent />);
		expect(screen.getByText("ConsultationPriceCard:150")).toBeInTheDocument();
		expect(
			screen.getByText("PaymentSettingsCard:PIX:AT_CONSULTATION"),
		).toBeInTheDocument();
		expect(screen.getByText("ServicesCard:prof-1")).toBeInTheDocument();
	});

	it("usa string vazia como professionalId quando não há perfil", () => {
		mockUseApplicationStatus.mockReturnValue({
			data: undefined,
		} as never);
		render(<ServicesContent />);
		expect(screen.getByText("ServicesCard:")).toBeInTheDocument();
	});
});
