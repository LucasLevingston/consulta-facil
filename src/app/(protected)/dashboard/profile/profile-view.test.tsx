import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	usePatientAppointments,
	useProfessionalAppointments,
} from "@/components/appointments/hooks";
import { useMyProfessionalProfile } from "@/components/professionals/hooks";
import { useUserStore } from "@/features/auth";
import { ProfileView } from "./profile-view";

vi.mock("@/components/appointments/hooks");
vi.mock("@/components/professionals/hooks");
vi.mock("@/features/auth");
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));
vi.mock("@/components/profile/profile-hero", () => ({
	ProfileHero: () => <div data-testid="profile-hero">Hero</div>,
}));
vi.mock("@/components/profile/profile-next-appointment", () => ({
	ProfileNextAppointment: () => (
		<div data-testid="profile-next-appointment">Next Appointment</div>
	),
}));
vi.mock("@/components/profile/profile-personal-info", () => ({
	ProfilePersonalInfo: () => (
		<div data-testid="profile-personal-info">Personal Info</div>
	),
}));
vi.mock("@/components/profile/profile-appointment-stats", () => ({
	ProfileAppointmentStats: () => (
		<div data-testid="profile-appointment-stats">Stats</div>
	),
}));
vi.mock("@/components/profile/profile-stats-banner", () => ({
	ProfileStatsBanner: () => (
		<div data-testid="profile-stats-banner">Stats Banner</div>
	),
}));
vi.mock("./patient-medical-section", () => ({
	PatientMedicalSection: () => (
		<div data-testid="patient-medical-section">Medical Section</div>
	),
}));
vi.mock("@/providers/query-boundary", () => ({
	QueryBoundary: ({
		children,
		error,
	}: {
		children: React.ReactNode;
		error?: unknown;
	}) => <div>{error ? <p>Error</p> : children}</div>,
}));

const mockUsePatientAppointments = vi.mocked(usePatientAppointments);
const mockUseProfessionalAppointments = vi.mocked(useProfessionalAppointments);
const mockUseMyProfessionalProfile = vi.mocked(useMyProfessionalProfile);
const mockUseUserStore = vi.mocked(useUserStore);

describe("ProfileView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("should render skeleton loaders when user is not loaded", () => {
		mockUseUserStore.mockReturnValue({
			user: null,
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		const { container } = render(<ProfileView />);

		const skeletons = container.querySelectorAll('[data-slot="skeleton"]');
		expect(skeletons.length).toBeGreaterThan(0);
	});

	it("should render profile components when user is a patient", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-1",
				role: "PATIENT",
				name: "João Silva",
			},
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		render(<ProfileView />);

		expect(screen.getByTestId("profile-hero")).toBeInTheDocument();
		expect(screen.getByTestId("profile-personal-info")).toBeInTheDocument();
		expect(screen.getByTestId("patient-medical-section")).toBeInTheDocument();
	});

	it("should render profile components when user is a professional", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "prof-1",
				role: "PROFESSIONAL",
				name: "Dr. Silva",
			},
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-1" },
			isLoading: false,
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		render(<ProfileView />);

		expect(screen.getByTestId("profile-hero")).toBeInTheDocument();
		expect(screen.getByTestId("profile-appointment-stats")).toBeInTheDocument();
		expect(
			screen.queryByTestId("patient-medical-section"),
		).not.toBeInTheDocument();
	});

	it("should not render next appointment when no future appointments exist", () => {
		const pastDate = new Date();
		pastDate.setFullYear(pastDate.getFullYear() - 1);

		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-1",
				role: "PATIENT",
				name: "João Silva",
			},
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "appt-1",
						status: "CONFIRMED",
						scheduledAt: pastDate.toISOString(),
					},
				],
			},
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		render(<ProfileView />);

		expect(
			screen.queryByTestId("profile-next-appointment"),
		).not.toBeInTheDocument();
	});

	it("should render next appointment when future appointments exist", () => {
		const futureDate = new Date();
		futureDate.setFullYear(futureDate.getFullYear() + 1);

		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-1",
				role: "PATIENT",
				name: "João Silva",
			},
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "appt-1",
						status: "CONFIRMED",
						scheduledAt: futureDate.toISOString(),
					},
				],
			},
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		render(<ProfileView />);

		expect(screen.getByTestId("profile-next-appointment")).toBeInTheDocument();
	});

	it("should sort appointments by scheduled date", () => {
		const date1 = new Date();
		date1.setDate(date1.getDate() + 2);
		const date2 = new Date();
		date2.setDate(date2.getDate() + 1);

		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-1",
				role: "PATIENT",
				name: "João Silva",
			},
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: {
				content: [
					{
						id: "appt-1",
						status: "CONFIRMED",
						scheduledAt: date1.toISOString(),
					},
					{
						id: "appt-2",
						status: "CONFIRMED",
						scheduledAt: date2.toISOString(),
					},
				],
			},
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		render(<ProfileView />);

		expect(screen.getByTestId("profile-next-appointment")).toBeInTheDocument();
	});

	it("should render admin as professional", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "admin-1",
				role: "ADMIN",
				name: "Admin User",
			},
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		render(<ProfileView />);

		expect(screen.getByTestId("profile-appointment-stats")).toBeInTheDocument();
	});

	it("should load professional appointments by professional profile id, not user id", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-9",
				role: "PROFESSIONAL",
				name: "Dra. Ana",
			},
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: { id: "prof-profile-9" },
			isLoading: false,
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		render(<ProfileView />);

		expect(mockUseProfessionalAppointments).toHaveBeenCalledWith(
			"prof-profile-9",
		);
		expect(mockUseProfessionalAppointments).not.toHaveBeenCalledWith("user-9");
	});

	it("mostra erro quando o perfil profissional falha, em vez de exibir a página vazia", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "prof-1", role: "PROFESSIONAL", name: "Dr. Silva" },
			setUser: vi.fn(),
		} as unknown as ReturnType<typeof useUserStore>);
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof usePatientAppointments>);
		mockUseProfessionalAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useProfessionalAppointments>);
		mockUseMyProfessionalProfile.mockReturnValue({
			data: undefined,
			isLoading: false,
			error: new Error("perfil indisponível"),
		} as unknown as ReturnType<typeof useMyProfessionalProfile>);

		render(<ProfileView />);

		expect(screen.getByText("Error")).toBeInTheDocument();
		expect(screen.queryByTestId("profile-hero")).not.toBeInTheDocument();
	});
});
