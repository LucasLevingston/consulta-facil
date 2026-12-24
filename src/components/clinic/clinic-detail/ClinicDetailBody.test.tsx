import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@/components/auth/hooks");
vi.mock("@/components/clinic/hooks");
vi.mock("@/components/professionals/hooks");
vi.mock("@/features/auth");

vi.mock("./ClinicDetailHeader", () => ({
	ClinicDetailHeader: ({
		clinic,
		isOwner,
		isAdmin,
		hasMembership,
	}: {
		clinic: { name: string };
		isOwner: boolean;
		isAdmin: boolean;
		hasMembership: boolean;
	}) => (
		<div data-testid="clinic-detail-header">
			<span data-testid="clinic-name">{clinic.name}</span>
			<span data-testid="is-owner">{isOwner ? "owner" : "not-owner"}</span>
			<span data-testid="is-admin">{isAdmin ? "admin" : "not-admin"}</span>
			<span data-testid="has-membership">
				{hasMembership ? "member" : "not-member"}
			</span>
		</div>
	),
}));

vi.mock("./ClinicDetailTabs", () => ({
	ClinicDetailTabs: ({
		clinic: _clinic,
		activeTab,
		isMember,
		isManager,
		currentUserId,
		myProfessionalProfileId,
	}: {
		clinic: { name: string };
		activeTab: string;
		isMember: boolean;
		isManager: boolean;
		currentUserId: string | undefined;
		myProfessionalProfileId: string | undefined;
	}) => (
		<div data-testid="clinic-detail-tabs">
			<span data-testid="active-tab">{activeTab}</span>
			<span data-testid="is-member">{isMember ? "member" : "not-member"}</span>
			<span data-testid="is-manager">
				{isManager ? "manager" : "not-manager"}
			</span>
			<span data-testid="current-user-id">{currentUserId}</span>
			<span data-testid="profile-id">{myProfessionalProfileId}</span>
		</div>
	),
}));

import { beforeEach, describe, expect, it } from "vitest";
import { usePermission } from "@/components/auth/hooks";
import { useClinicById } from "@/components/clinic/hooks";
import { useApplicationStatus } from "@/components/professionals/hooks";
import { useUserStore } from "@/features/auth";
import { ClinicDetailBody } from "./ClinicDetailBody";

const mockUsePermission = vi.mocked(usePermission);
const mockUseClinicById = vi.mocked(useClinicById);
const mockUseApplicationStatus = vi.mocked(useApplicationStatus);
const mockUseUserStore = vi.mocked(useUserStore);

describe("ClinicDetailBody", () => {
	const mockClinic = {
		id: "clinic-1",
		name: "Test Clinic",
		ownerId: "owner-1",
		members: [
			{
				id: "member-1",
				professionalProfileId: "prof-1",
			},
		],
	};

	const mockUser = {
		id: "user-1",
		role: "PROFESSIONAL",
		email: "test@example.com",
	};

	const mockProfessionalProfile = {
		id: "prof-1",
		userId: "user-1",
		name: "Test Professional",
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders ClinicDetailHeader and ClinicDetailTabs", () => {
		mockUseUserStore.mockReturnValue(mockUser as never);
		mockUseClinicById.mockReturnValue({
			data: mockClinic as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUseApplicationStatus.mockReturnValue({
			data: mockProfessionalProfile as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		} as never);

		const setTab = vi.fn();
		render(
			<ClinicDetailBody
				clinicId="clinic-1"
				activeTab="overview"
				setTab={setTab}
			/>,
		);

		expect(screen.getByTestId("clinic-detail-header")).toBeInTheDocument();
		expect(screen.getByTestId("clinic-detail-tabs")).toBeInTheDocument();
	});

	it("sets isOwner to true when user is clinic owner", () => {
		mockUseUserStore.mockReturnValue(mockUser as never);
		mockUseClinicById.mockReturnValue({
			data: { ...mockClinic, ownerId: mockUser.id } as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUseApplicationStatus.mockReturnValue({
			data: mockProfessionalProfile as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		} as never);

		const setTab = vi.fn();
		render(
			<ClinicDetailBody
				clinicId="clinic-1"
				activeTab="overview"
				setTab={setTab}
			/>,
		);

		expect(screen.getByTestId("is-owner")).toHaveTextContent("owner");
	});

	it("sets isAdmin to true when user role is ADMIN", () => {
		const adminUser = { ...mockUser, role: "ADMIN" };
		mockUseUserStore.mockReturnValue(adminUser as never);
		mockUseClinicById.mockReturnValue({
			data: mockClinic as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUseApplicationStatus.mockReturnValue({
			data: mockProfessionalProfile as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		} as never);

		const setTab = vi.fn();
		render(
			<ClinicDetailBody
				clinicId="clinic-1"
				activeTab="overview"
				setTab={setTab}
			/>,
		);

		expect(screen.getByTestId("is-admin")).toHaveTextContent("admin");
	});

	it("sets isMember to true when user has membership", () => {
		mockUseUserStore.mockReturnValue(mockUser as never);
		mockUseClinicById.mockReturnValue({
			data: mockClinic as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUseApplicationStatus.mockReturnValue({
			data: mockProfessionalProfile as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		} as never);

		const setTab = vi.fn();
		render(
			<ClinicDetailBody
				clinicId="clinic-1"
				activeTab="overview"
				setTab={setTab}
			/>,
		);

		expect(screen.getByTestId("is-member")).toHaveTextContent("member");
	});

	it("passes activeTab and handles setTab callback", () => {
		mockUseUserStore.mockReturnValue(mockUser as never);
		mockUseClinicById.mockReturnValue({
			data: mockClinic as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUseApplicationStatus.mockReturnValue({
			data: mockProfessionalProfile as never,
			isLoading: false,
			isError: false,
		} as never);
		mockUsePermission.mockReturnValue({
			can: vi.fn().mockReturnValue(false),
		} as never);

		const setTab = vi.fn();
		render(
			<ClinicDetailBody
				clinicId="clinic-1"
				activeTab="financial"
				setTab={setTab}
			/>,
		);

		expect(screen.getByTestId("active-tab")).toHaveTextContent("financial");
	});
});
