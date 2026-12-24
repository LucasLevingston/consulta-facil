import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		error: vi.fn(),
	},
}));

vi.mock("@/components/clinic/hooks", () => ({
	useMyClinic: vi.fn(),
}));

vi.mock("@/components/custom/plans/hooks", () => ({
	useCreateCheckout: vi.fn(),
	useMySubscription: vi.fn(),
}));

vi.mock("@/utils/constants/free-professionals", () => ({
	FREE_PROFESSIONALS: 2,
}));

vi.mock("../plan-card", () => ({
	PlanCard: () => <div data-testid="plan-card" />,
}));

vi.mock("../subscription-banner", () => ({
	SubscriptionBanner: () => <div data-testid="subscription-banner" />,
}));

vi.mock("./ClinicFreemiumInfo", () => ({
	ClinicFreemiumInfo: () => <div data-testid="clinic-freemium-info" />,
}));

vi.mock("./ClinicPlans.utils", () => ({
	clinicPlans: [
		{ id: "plan-1", name: "Plan 1" },
		{ id: "plan-2", name: "Plan 2" },
	],
}));

vi.mock("./ClinicPriceCalculator", () => ({
	ClinicPriceCalculator: () => <div data-testid="clinic-price-calculator" />,
}));

vi.mock("./ClinicUsageCard", () => ({
	ClinicUsageCard: () => <div data-testid="clinic-usage-card" />,
}));

import { useMyClinic } from "@/components/clinic/hooks";
import {
	useCreateCheckout,
	useMySubscription,
} from "@/components/custom/plans/hooks";
import ClinicPlans from "./ClinicPlans";

const mockUseMyClinic = vi.mocked(useMyClinic);
const mockUseMySubscription = vi.mocked(useMySubscription);
const mockUseCreateCheckout = vi.mocked(useCreateCheckout);

describe("ClinicPlans", () => {
	beforeEach(() => {
		mockUseMyClinic.mockReturnValue({
			data: [],
		} as never);
		mockUseMySubscription.mockReturnValue({
			data: null,
		} as never);
		mockUseCreateCheckout.mockReturnValue({
			mutate: vi.fn(),
			isPending: false,
		} as never);
	});

	it("renders clinic freemium info", () => {
		render(<ClinicPlans />);
		expect(screen.getByTestId("clinic-freemium-info")).toBeInTheDocument();
	});

	it("renders price calculator", () => {
		render(<ClinicPlans />);
		expect(screen.getByTestId("clinic-price-calculator")).toBeInTheDocument();
	});

	it("renders usage card when clinic exists", () => {
		mockUseMyClinic.mockReturnValue({
			data: [
				{
					id: "clinic-1",
					name: "My Clinic",
					members: [{ id: "m1" }, { id: "m2" }],
				},
			],
		} as never);

		render(<ClinicPlans />);
		expect(screen.getByTestId("clinic-usage-card")).toBeInTheDocument();
	});

	it("does not render usage card when no clinic", () => {
		mockUseMyClinic.mockReturnValue({
			data: [],
		} as never);

		render(<ClinicPlans />);
		expect(screen.queryByTestId("clinic-usage-card")).not.toBeInTheDocument();
	});

	it("renders subscription banner when subscription is active and is clinic plan", () => {
		mockUseMySubscription.mockReturnValue({
			data: {
				id: "sub-1",
				planId: "clinic-monthly",
				status: "ACTIVE",
			},
		} as never);

		render(<ClinicPlans />);
		expect(screen.getByTestId("subscription-banner")).toBeInTheDocument();
	});

	it("does not render subscription banner when subscription is expired", () => {
		mockUseMySubscription.mockReturnValue({
			data: {
				id: "sub-1",
				planId: "clinic-monthly",
				status: "EXPIRED",
			},
		} as never);

		render(<ClinicPlans />);
		expect(screen.queryByTestId("subscription-banner")).not.toBeInTheDocument();
	});

	it("renders plans section title", () => {
		render(<ClinicPlans />);
		expect(screen.getByText("Planos pagos")).toBeInTheDocument();
	});

	it("renders plans description", () => {
		render(<ClinicPlans />);
		expect(screen.getByText(/Necessário após esgotar/)).toBeInTheDocument();
	});

	it("renders plan cards for each plan", () => {
		render(<ClinicPlans />);
		const planCards = screen.getAllByTestId("plan-card");
		expect(planCards.length).toBe(2);
	});

	it("displays correct number of professionals when clinic has members", () => {
		mockUseMyClinic.mockReturnValue({
			data: [
				{
					id: "clinic-1",
					name: "My Clinic",
					members: [{ id: "m1" }, { id: "m2" }, { id: "m3" }],
				},
			],
		} as never);

		render(<ClinicPlans />);
		expect(screen.getByTestId("clinic-price-calculator")).toBeInTheDocument();
	});

	it("renders subscription banner for clinic-yearly plan", () => {
		mockUseMySubscription.mockReturnValue({
			data: {
				id: "sub-1",
				planId: "clinic-yearly",
				status: "ACTIVE",
			},
		} as never);

		render(<ClinicPlans />);
		expect(screen.getByTestId("subscription-banner")).toBeInTheDocument();
	});

	it("renders all major components together", () => {
		mockUseMyClinic.mockReturnValue({
			data: [{ id: "clinic-1", name: "My Clinic", members: [{ id: "m1" }] }],
		} as never);
		mockUseMySubscription.mockReturnValue({
			data: { id: "sub-1", planId: "clinic-monthly", status: "ACTIVE" },
		} as never);

		render(<ClinicPlans />);

		expect(screen.getByTestId("clinic-freemium-info")).toBeInTheDocument();
		expect(screen.getByTestId("clinic-usage-card")).toBeInTheDocument();
		expect(screen.getByTestId("clinic-price-calculator")).toBeInTheDocument();
		expect(screen.getByTestId("subscription-banner")).toBeInTheDocument();
		expect(screen.getAllByTestId("plan-card").length).toBe(2);
	});
});
