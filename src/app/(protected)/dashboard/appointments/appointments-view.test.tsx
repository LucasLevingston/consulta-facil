import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/auth", () => ({
	useUserStore: vi.fn(),
}));
vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));
vi.mock("@/components/appointments/hooks", () => ({
	useAllAdminAppointmentsList: vi.fn(),
	usePatientAppointmentsList: vi.fn(),
	useProfessionalAppointmentsList: vi.fn(),
}));
vi.mock("@/components/professionals/hooks", () => ({
	useMyProfessionalProfile: vi.fn(),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon, count, countLabel }: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<div>{icon}</div>
			{count && <span>{count}</span>}
			{countLabel && <span>{countLabel}</span>}
		</div>
	),
}));
vi.mock("@/components/AppointmentDashboard", () => ({
	default: ({ appointments }: { appointments: unknown[] }) => (
		<div data-testid="appointments-dashboard">
			{(appointments as never[]).length} appointments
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
			{isLoading && <div>Loading...</div>}
			{error && <div>Error</div>}
			{!isLoading && !error && children}
		</div>
	),
}));

import {
	useAllAdminAppointmentsList,
	usePatientAppointmentsList,
	useProfessionalAppointmentsList,
} from "@/components/appointments/hooks";
import { usePermission } from "@/components/auth/hooks";
import { useMyProfessionalProfile } from "@/components/professionals/hooks";
import { useUserStore } from "@/features/auth";
import { AppointmentsView } from "./appointments-view";

const mockUseUserStore = vi.mocked(useUserStore);
const mockUsePermission = vi.mocked(usePermission);
const mockUsePatientAppointments = vi.mocked(usePatientAppointmentsList);
const mockUseProfessionalAppointments = vi.mocked(
	useProfessionalAppointmentsList,
);
const mockUseAllAdminAppointments = vi.mocked(useAllAdminAppointmentsList);
const mockUseMyProfessionalProfile = vi.mocked(useMyProfessionalProfile);

describe("AppointmentsView", () => {
	it("renders patient appointments view when user is a patient", () => {
		mockUseUserStore.mockReturnValue({ user: { id: "patient-123" } } as never);
		mockUsePermission.mockReturnValue({
			can: () => false,
		} as never);
		mockUsePatientAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);

		render(<AppointmentsView />);

		expect(screen.getByText("Minhas Consultas")).toBeInTheDocument();
		expect(
			screen.getByText("Acompanhe e gerencie seus agendamentos."),
		).toBeInTheDocument();
	});

	it("renders admin appointments view when user is an admin", () => {
		mockUseUserStore.mockReturnValue({ user: { id: "admin-123" } } as never);
		mockUsePermission.mockReturnValue({
			can: (permission) => permission === "admin:access",
		} as never);
		mockUsePatientAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);

		render(<AppointmentsView />);

		expect(screen.getByText("Consultas")).toBeInTheDocument();
		expect(
			screen.getByText("Todas as consultas do sistema."),
		).toBeInTheDocument();
	});

	it("mostra o total da lista completa no cabeçalho", () => {
		mockUseUserStore.mockReturnValue({ user: { id: "patient-123" } } as never);
		mockUsePermission.mockReturnValue({ can: () => false } as never);
		mockUsePatientAppointments.mockReturnValue({
			data: [{ id: "a-1" }, { id: "a-2" }],
			isLoading: false,
			error: null,
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);

		render(<AppointmentsView />);

		expect(screen.getByText("2 appointments")).toBeInTheDocument();
		expect(screen.getByText("2")).toBeInTheDocument();
	});

	it("displays loading state", () => {
		mockUseUserStore.mockReturnValue({ user: { id: "patient-123" } } as never);
		mockUsePermission.mockReturnValue({
			can: () => false,
		} as never);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: true,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);

		render(<AppointmentsView />);

		expect(screen.getByText("Loading...")).toBeInTheDocument();
	});

	it("displays error state when query has error", () => {
		mockUseUserStore.mockReturnValue({ user: { id: "patient-123" } } as never);
		mockUsePermission.mockReturnValue({
			can: () => false,
		} as never);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: new Error("Failed to fetch"),
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);

		render(<AppointmentsView />);

		expect(screen.getByText("Error")).toBeInTheDocument();
	});

	it("renders professional appointments view when user is a professional", () => {
		mockUseUserStore.mockReturnValue({ user: { id: "prof-123" } } as never);
		mockUsePermission.mockReturnValue({
			can: (permission) => permission === "professional:manage",
		} as never);
		mockUsePatientAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-profile-123" },
			isLoading: false,
		} as never);

		render(<AppointmentsView />);

		expect(screen.getByText("Minhas Consultas")).toBeInTheDocument();
		expect(mockUseProfessionalAppointments).toHaveBeenCalledWith(
			"prof-profile-123",
		);
	});

	it("admin com perfil profissional inexistente vê a lista, sem erro", () => {
		// Real admin permissions include professional:manage; /professionals/me answers 404 for them.
		mockUseUserStore.mockReturnValue({ user: { id: "admin-123" } } as never);
		mockUsePermission.mockReturnValue({
			can: (permission) =>
				permission === "admin:access" || permission === "professional:manage",
		} as never);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: [],
			isLoading: false,
			error: null,
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: new Error("404"),
		} as never);

		render(<AppointmentsView />);

		expect(
			screen.getByText("Todas as consultas do sistema."),
		).toBeInTheDocument();
		expect(screen.queryByText("Error")).not.toBeInTheDocument();
	});

	it("mostra erro quando o perfil profissional falha, em vez de lista vazia", () => {
		mockUseUserStore.mockReturnValue({ user: { id: "prof-123" } } as never);
		mockUsePermission.mockReturnValue({
			can: (permission) => permission === "professional:manage",
		} as never);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseAllAdminAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as never);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: new Error("perfil indisponível"),
		} as never);

		render(<AppointmentsView />);

		expect(screen.getByText("Error")).toBeInTheDocument();
	});
});
