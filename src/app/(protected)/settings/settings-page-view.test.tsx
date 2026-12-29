import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/features/auth", () => ({
	useUserStore: vi.fn(),
}));
vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));
vi.mock("@/components/professionals/hooks", () => ({
	useApplicationStatus: vi.fn(),
}));
vi.mock("@/components/custom/avatar-upload", () => ({
	AvatarUpload: ({ size }: { size: string }) => (
		<div data-testid="avatar-upload">Avatar Upload ({size})</div>
	),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description }: { title: string; description: string }) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));
vi.mock("@/components/profile/notification-preferences", () => ({
	NotificationPreferencesCard: () => (
		<div data-testid="notification-preferences">Notification Preferences</div>
	),
}));
vi.mock("@/components/profile/data-privacy", () => ({
	DataPrivacyCard: () => <div data-testid="data-privacy">Data Privacy</div>,
}));
vi.mock("./patient-settings-fields", () => ({
	PatientSettingsFields: ({ userId }: { userId: string }) => (
		<div data-testid="patient-settings">Patient Settings ({userId})</div>
	),
}));
vi.mock("./professional-settings-fields", () => ({
	ProfessionalSettingsFields: ({ userId }: { userId: string }) => (
		<div data-testid="professional-settings">
			Professional Settings ({userId})
		</div>
	),
}));

import { usePermission } from "@/components/auth/hooks";
import { useApplicationStatus } from "@/components/professionals/hooks";
import { useUserStore } from "@/features/auth";
import { SettingsPageView } from "./settings-page-view";

const mockUseUserStore = vi.mocked(useUserStore);
const mockUsePermission = vi.mocked(usePermission);
const mockUseApplicationStatus = vi.mocked(useApplicationStatus);

describe("SettingsPageView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-123",
				email: "test@example.com",
				role: "PATIENT",
			} as never,
			setUser: vi.fn(),
		});
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => false),
		} as never);
		mockUseApplicationStatus.mockReturnValue({
			data: undefined,
		} as never);
	});

	it("renders the page header with title and description", () => {
		render(<SettingsPageView />);

		expect(screen.getByText("Configurações")).toBeInTheDocument();
		expect(
			screen.getByText("Gerencie suas informações pessoais e preferências."),
		).toBeInTheDocument();
	});

	it("renders the avatar upload component", () => {
		render(<SettingsPageView />);

		expect(screen.getByTestId("avatar-upload")).toBeInTheDocument();
		expect(screen.getByText("Avatar Upload (lg)")).toBeInTheDocument();
	});

	it("renders the notification preferences card", () => {
		render(<SettingsPageView />);

		expect(screen.getByTestId("notification-preferences")).toBeInTheDocument();
		expect(screen.getByText("Notification Preferences")).toBeInTheDocument();
	});

	it("renders patient settings fields when user is not a professional", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => false),
		} as never);

		render(<SettingsPageView />);

		expect(screen.getByTestId("patient-settings")).toBeInTheDocument();
		expect(
			screen.queryByTestId("professional-settings"),
		).not.toBeInTheDocument();
	});

	it("hides the health record from receptionists", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "u-1",
				email: "r@example.com",
				role: "RECEPTIONIST",
			} as never,
			setUser: vi.fn(),
		});

		render(<SettingsPageView />);

		expect(screen.queryByTestId("patient-settings")).not.toBeInTheDocument();
	});

	it("renders professional settings fields when user is a professional", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn((permission: string) => permission === "professional:manage"),
		} as never);

		render(<SettingsPageView />);

		expect(screen.getByTestId("professional-settings")).toBeInTheDocument();
		expect(screen.queryByTestId("patient-settings")).not.toBeInTheDocument();
	});

	it("passes correct user data to settings fields", () => {
		mockUseUserStore.mockReturnValue({
			user: {
				id: "user-456",
				email: "other@example.com",
				role: "PATIENT",
			} as never,
			setUser: vi.fn(),
		});

		render(<SettingsPageView />);

		expect(screen.getByText("Patient Settings (user-456)")).toBeInTheDocument();
	});

	it("passes application profile to professional settings", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn((permission: string) => permission === "professional:manage"),
		} as never);
		mockUseApplicationStatus.mockReturnValue({
			data: { id: "profile-123" },
		} as never);

		render(<SettingsPageView />);

		expect(screen.getByTestId("professional-settings")).toBeInTheDocument();
	});

	it("renders profile settings card with correct title", () => {
		render(<SettingsPageView />);

		expect(screen.getByText("Foto de perfil")).toBeInTheDocument();
		expect(
			screen.getByText("Clique na câmera para alterar sua foto."),
		).toBeInTheDocument();
	});
});
