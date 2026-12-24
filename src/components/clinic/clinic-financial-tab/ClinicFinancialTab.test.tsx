import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("./use-clinic-financial-stats");
vi.mock("./ClinicFinancialSummaryCards", () => ({
	ClinicFinancialSummaryCards: ({
		totalCompleted,
		totalFreeUsed,
		totalFreeQuota,
		extraProfessionals,
	}: {
		totalCompleted: number;
		totalFreeUsed: number;
		totalFreeQuota: number;
		extraProfessionals: number;
	}) => (
		<div data-testid="financial-summary-cards">
			<span data-testid="total-completed">{totalCompleted}</span>
			<span data-testid="total-free-used">{totalFreeUsed}</span>
			<span data-testid="total-free-quota">{totalFreeQuota}</span>
			<span data-testid="extra-professionals">{extraProfessionals}</span>
		</div>
	),
}));

vi.mock("./ClinicMemberUsageCard", () => ({
	ClinicMemberUsageCard: ({
		memberStats: _memberStats,
		membersCount,
		totalFreeQuota: _totalFreeQuota,
		totalPaid,
		extraProfessionals: _extraProfessionals,
	}: {
		memberStats: unknown[];
		membersCount: number;
		totalFreeQuota: number;
		totalPaid: number;
		extraProfessionals: number;
	}) => (
		<div data-testid="member-usage-card">
			<span data-testid="members-count">{membersCount}</span>
			<span data-testid="total-paid">{totalPaid}</span>
		</div>
	),
}));

vi.mock("@/components/custom/error-state/error-state", () => ({
	ErrorState: ({ message }: { message: string }) => (
		<div data-testid="error-state">{message}</div>
	),
}));

import { beforeEach, describe, expect, it } from "vitest";
import { ClinicFinancialTab } from "./ClinicFinancialTab";
import type { ClinicFinancialTabProps } from "./ClinicFinancialTab.types";
import { useClinicFinancialStats } from "./use-clinic-financial-stats";

const mockUseClinicFinancialStats = vi.mocked(useClinicFinancialStats);

describe("ClinicFinancialTab", () => {
	const mockClinic: ClinicFinancialTabProps["clinic"] = {
		id: "clinic-1",
		name: "Test Clinic",
		members: [
			{
				id: "member-1",
				professionalProfileId: "prof-1",
				joinedAt: new Date(),
			} as never,
		],
	} as never;

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders loading spinner when isLoading is true", () => {
		mockUseClinicFinancialStats.mockReturnValue({
			isLoading: true,
			isError: false,
			memberStats: [],
			totalCompleted: 0,
			totalFreeUsed: 0,
			totalFreeQuota: 0,
			totalPaid: 0,
			extraProfessionals: 0,
		} as never);

		const { container } = render(<ClinicFinancialTab clinic={mockClinic} />);
		expect(container.querySelector(".animate-spin")).toBeInTheDocument();
	});

	it("renders error state when isError is true", () => {
		mockUseClinicFinancialStats.mockReturnValue({
			isLoading: false,
			isError: true,
			memberStats: [],
			totalCompleted: 0,
			totalFreeUsed: 0,
			totalFreeQuota: 0,
			totalPaid: 0,
			extraProfessionals: 0,
		} as never);

		render(<ClinicFinancialTab clinic={mockClinic} />);

		const errorState = screen.getByTestId("error-state");
		expect(errorState).toBeInTheDocument();
		expect(errorState).toHaveTextContent(
			"Erro ao carregar dados financeiros da clínica.",
		);
	});

	it("renders ClinicFinancialSummaryCards and ClinicMemberUsageCard with correct props", () => {
		mockUseClinicFinancialStats.mockReturnValue({
			isLoading: false,
			isError: false,
			memberStats: [{ id: "stat-1", usage: 50 }],
			totalCompleted: 100,
			totalFreeUsed: 30,
			totalFreeQuota: 50,
			totalPaid: 20,
			extraProfessionals: 5,
		} as never);

		render(<ClinicFinancialTab clinic={mockClinic} />);

		expect(screen.getByTestId("total-completed")).toHaveTextContent("100");
		expect(screen.getByTestId("total-free-used")).toHaveTextContent("30");
		expect(screen.getByTestId("total-free-quota")).toHaveTextContent("50");
		expect(screen.getByTestId("extra-professionals")).toHaveTextContent("5");
		expect(screen.getByTestId("member-usage-card")).toBeInTheDocument();
		expect(screen.getByTestId("total-paid")).toHaveTextContent("20");
	});

	it("renders with no members when clinic.members is undefined", () => {
		const clinicWithoutMembers: ClinicFinancialTabProps["clinic"] = {
			id: "clinic-1",
			name: "Test Clinic",
			members: undefined,
		} as never;

		mockUseClinicFinancialStats.mockReturnValue({
			isLoading: false,
			isError: false,
			memberStats: [],
			totalCompleted: 0,
			totalFreeUsed: 0,
			totalFreeQuota: 0,
			totalPaid: 0,
			extraProfessionals: 0,
		} as never);

		render(<ClinicFinancialTab clinic={clinicWithoutMembers} />);

		expect(screen.getByTestId("members-count")).toHaveTextContent("0");
		expect(screen.getByTestId("financial-summary-cards")).toBeInTheDocument();
	});

	it("passes correct data to useClinicFinancialStats hook", () => {
		mockUseClinicFinancialStats.mockReturnValue({
			isLoading: false,
			isError: false,
			memberStats: [],
			totalCompleted: 0,
			totalFreeUsed: 0,
			totalFreeQuota: 0,
			totalPaid: 0,
			extraProfessionals: 0,
		} as never);

		render(<ClinicFinancialTab clinic={mockClinic} />);

		expect(mockUseClinicFinancialStats).toHaveBeenCalledWith(
			mockClinic.members,
		);
	});
});
