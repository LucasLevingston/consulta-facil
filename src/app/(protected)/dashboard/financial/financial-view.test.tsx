import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));
vi.mock("@/components/appointments/hooks", () => ({
	useAllAdminAppointments: vi.fn(),
	useProfessionalAppointments: vi.fn(),
}));
vi.mock("@/components/professionals/hooks", () => ({
	useMyProfessionalProfile: vi.fn(),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<div>{icon}</div>
		</div>
	),
}));
vi.mock("@/components/custom/error-boundary/error-boundary", () => ({
	ErrorBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="error-boundary">{children}</div>
	),
}));
vi.mock("@/components/financial/financial-content", () => ({
	FinancialContent: ({ appointments }: { appointments: unknown[] }) => (
		<div data-testid="financial-content">
			{(appointments as never[]).length} appointments
		</div>
	),
}));
vi.mock("@/components/ui/skeleton", () => ({
	Skeleton: ({ className }: { className: string }) => (
		<div data-testid="skeleton" className={className}>
			Loading...
		</div>
	),
}));
vi.mock("@/providers/query-boundary", () => ({
	QueryBoundary: ({
		isLoading,
		error,
		children,
	}: {
		isLoading: boolean;
		error: unknown;
		children: React.ReactNode;
	}) => (
		<div data-testid="query-boundary">
			{isLoading && <div data-testid="loading-state">Loading</div>}
			{error && <div data-testid="error-state">Error</div>}
			{!isLoading && !error && children}
		</div>
	),
}));

import {
	useAllAdminAppointments,
	useProfessionalAppointments,
} from "@/components/appointments/hooks";
import { usePermission } from "@/components/auth/hooks";
import { useMyProfessionalProfile } from "@/components/professionals/hooks";
import { FinancialView } from "./financial-view";

const mockUsePermission = vi.mocked(usePermission);
const mockUseAllAdminAppointments = vi.mocked(useAllAdminAppointments);
const mockUseProfessionalAppointments = vi.mocked(useProfessionalAppointments);
const mockUseMyProfessionalProfile = vi.mocked(useMyProfessionalProfile);

describe("FinancialView", () => {
	it("renders admin financial view when user is admin", () => {
		mockUsePermission.mockReturnValue({
			role: "ADMIN",
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);

		render(<FinancialView />);

		expect(
			screen.getByText(
				"Receita, ticket médio e evolução dos pagamentos de toda a plataforma.",
			),
		).toBeInTheDocument();
	});

	it("renders professional financial view when user is professional", () => {
		mockUsePermission.mockReturnValue({
			role: "PROFESSIONAL",
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-123" },
			isLoading: false,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [], totalElements: 2 },
			isLoading: false,
			error: null,
		} as never);

		render(<FinancialView />);

		expect(
			screen.getByText("Receita, ticket médio e evolução dos pagamentos."),
		).toBeInTheDocument();
		expect(mockUseProfessionalAppointments).toHaveBeenCalledWith(
			"prof-123",
			0,
			500,
		);
	});

	it("displays page header with title 'Financeiro'", () => {
		mockUsePermission.mockReturnValue({
			role: "PATIENT",
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);

		render(<FinancialView />);

		expect(screen.getByText("Financeiro")).toBeInTheDocument();
		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("displays loading state", () => {
		mockUsePermission.mockReturnValue({
			role: "ADMIN",
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: undefined,
			isLoading: true,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);

		render(<FinancialView />);

		expect(screen.getByTestId("loading-state")).toBeInTheDocument();
	});

	it("displays error state", () => {
		mockUsePermission.mockReturnValue({
			role: "ADMIN",
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: new Error("Failed to load data"),
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);

		render(<FinancialView />);

		expect(screen.getByTestId("error-state")).toBeInTheDocument();
	});

	it("renders financial content with appointments", () => {
		mockUsePermission.mockReturnValue({
			role: "ADMIN",
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: {
				content: [
					{ id: "appt-1", status: "COMPLETED" },
					{ id: "appt-2", status: "COMPLETED" },
					{ id: "appt-3", status: "COMPLETED" },
				],
				totalElements: 3,
			},
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);

		render(<FinancialView />);

		expect(screen.getByTestId("financial-content")).toBeInTheDocument();
		expect(screen.getByText("3 appointments")).toBeInTheDocument();
	});

	it("uses correct pagination limits for admin query", () => {
		mockUsePermission.mockReturnValue({
			role: "ADMIN",
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);

		render(<FinancialView />);

		expect(mockUseAllAdminAppointments).toHaveBeenCalledWith(0, 1000);
	});

	it("renders error boundary wrapper", () => {
		mockUsePermission.mockReturnValue({
			role: "PROFESSIONAL",
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-456" },
			isLoading: false,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [], totalElements: 0 },
			isLoading: false,
			error: null,
		} as never);

		render(<FinancialView />);

		expect(screen.getByTestId("error-boundary")).toBeInTheDocument();
	});
});
