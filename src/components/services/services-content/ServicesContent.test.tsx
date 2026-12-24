import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/professionals/hooks", () => ({
	useApplicationStatus: vi.fn(),
}));

vi.mock("@/components/services/consultation-price-card", () => ({
	ConsultationPriceCard: ({
		consultationPrice,
	}: {
		consultationPrice: number | null;
	}) => (
		<div data-testid="consultation-price-card">
			Consultation Price: {consultationPrice ?? "N/A"}
		</div>
	),
}));

vi.mock("@/components/services/payment-settings-card", () => ({
	PaymentSettingsCard: ({
		acceptedPaymentMethods,
		paymentTiming,
	}: {
		acceptedPaymentMethods: string[];
		paymentTiming: string | null;
	}) => (
		<div data-testid="payment-settings-card">
			Payment Methods: {acceptedPaymentMethods.join(", ")} | Timing:{" "}
			{paymentTiming ?? "N/A"}
		</div>
	),
}));

vi.mock("@/components/services/services-card", () => ({
	ServicesCard: ({ professionalId }: { professionalId: string }) => (
		<div data-testid="services-card">Services for {professionalId}</div>
	),
}));

vi.mock("@/providers/query-boundary", () => ({
	QueryBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

import { useApplicationStatus } from "@/components/professionals/hooks";
import { ServicesContent } from "./ServicesContent";

describe("ServicesContent", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders all three service cards with profile data", () => {
		const mockUseApplicationStatus =
			useApplicationStatus as unknown as typeof vi.fn;
		mockUseApplicationStatus.mockReturnValue({
			data: {
				id: "prof-123",
				consultationPrice: 150,
				acceptedPaymentMethods: ["credit_card", "pix"],
				paymentTiming: "on_completion",
			},
		});

		render(<ServicesContent />);

		expect(screen.getByTestId("consultation-price-card")).toBeInTheDocument();
		expect(screen.getByTestId("payment-settings-card")).toBeInTheDocument();
		expect(screen.getByTestId("services-card")).toBeInTheDocument();
	});

	it("passes consultation price and payment methods to child components", () => {
		const mockUseApplicationStatus =
			useApplicationStatus as unknown as typeof vi.fn;
		mockUseApplicationStatus.mockReturnValue({
			data: {
				id: "prof-456",
				consultationPrice: 200,
				acceptedPaymentMethods: ["credit_card", "pix", "bank_transfer"],
				paymentTiming: "before_consultation",
			},
		});

		render(<ServicesContent />);

		expect(screen.getByText("Consultation Price: 200")).toBeInTheDocument();
		expect(
			screen.getByText(/credit_card, pix, bank_transfer/),
		).toBeInTheDocument();
	});

	it("handles null consultation price and renders professional id to services card", () => {
		const mockUseApplicationStatus =
			useApplicationStatus as unknown as typeof vi.fn;
		mockUseApplicationStatus.mockReturnValue({
			data: {
				id: "prof-789",
				consultationPrice: null,
				acceptedPaymentMethods: ["pix"],
				paymentTiming: "on_completion",
			},
		});

		render(<ServicesContent />);

		expect(screen.getByText("Consultation Price: N/A")).toBeInTheDocument();
		expect(screen.getByText("Services for prof-789")).toBeInTheDocument();
	});

	it("renders with container styling and uses empty string when profile is missing", () => {
		const mockUseApplicationStatus =
			useApplicationStatus as unknown as typeof vi.fn;
		mockUseApplicationStatus.mockReturnValue({
			data: null,
		});

		const { container } = render(<ServicesContent />);
		const mainDiv = container.querySelector(".space-y-6");

		expect(mainDiv).toBeInTheDocument();
		expect(mainDiv).toHaveClass("max-w-3xl");
		expect(screen.getByText("Services for")).toBeInTheDocument();
	});

	it("applies default empty arrays for missing payment data", () => {
		const mockUseApplicationStatus =
			useApplicationStatus as unknown as typeof vi.fn;
		mockUseApplicationStatus.mockReturnValue({
			data: {
				id: "prof-111",
				consultationPrice: 100,
			},
		});

		render(<ServicesContent />);

		expect(screen.getByText(/Payment Methods: /)).toBeInTheDocument();
	});
});
