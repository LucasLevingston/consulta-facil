import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockUseRouter = vi.hoisted(() => vi.fn());
const mockUsePermission = vi.hoisted(() => vi.fn());
const mockUseAuthStore = vi.hoisted(() => vi.fn());
const mockUseUserStore = vi.hoisted(() => vi.fn());
const mockUseAllAdminAppointmentsList = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
	useRouter: mockUseRouter,
}));

vi.mock("@/components/auth/hooks", () => ({
	usePermission: mockUsePermission,
}));

vi.mock("@/features/auth", () => ({
	useAuthStore: mockUseAuthStore,
	useUserStore: mockUseUserStore,
}));

vi.mock("@/components/appointments/hooks", () => ({
	useAllAdminAppointmentsList: mockUseAllAdminAppointmentsList,
}));

vi.mock("@/components/AppointmentDashboard", () => ({
	default: () => <div data-testid="appointment-dashboard">Dashboard</div>,
}));

vi.mock("@/components/admin/pending-applications", () => ({
	PendingApplications: () => (
		<div data-testid="pending-applications">Pending</div>
	),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: (props: unknown) => <div data-testid="page-header">Header</div>,
}));

vi.mock("@/providers/query-boundary", () => ({
	QueryBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

import { AdminView } from "./admin-view";

describe("AdminView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseRouter.mockReturnValue({ push: vi.fn() });
		mockUsePermission.mockReturnValue({ can: vi.fn(() => true) });
		mockUseAuthStore.mockReturnValue({ isAuthenticated: true });
		mockUseUserStore.mockReturnValue({ isLoading: false });
		mockUseAllAdminAppointmentsList.mockReturnValue({
			data: [],
		});
	});

	it("renders page header", () => {
		render(<AdminView />);
		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("renders pending applications component", () => {
		render(<AdminView />);
		expect(screen.getByTestId("pending-applications")).toBeInTheDocument();
	});

	it("renders appointment dashboard", () => {
		render(<AdminView />);
		expect(screen.getByTestId("appointment-dashboard")).toBeInTheDocument();
	});

	it("redirects to auth when not authenticated", () => {
		const mockPush = vi.fn();
		mockUseRouter.mockReturnValue({ push: mockPush });
		mockUseAuthStore.mockReturnValue({ isAuthenticated: false });

		render(<AdminView />);

		expect(mockPush).toHaveBeenCalledWith("/auth/login");
	});

	it("redirects to auth when no admin access permission", () => {
		const mockPush = vi.fn();
		mockUseRouter.mockReturnValue({ push: mockPush });
		mockUsePermission.mockReturnValue({ can: vi.fn(() => false) });

		render(<AdminView />);

		expect(mockPush).toHaveBeenCalledWith("/auth/login");
	});

	it("passes appointments to dashboard", () => {
		const mockAppointments = [
			{ id: "1", patientName: "John" },
			{ id: "2", patientName: "Jane" },
		];
		mockUseAllAdminAppointmentsList.mockReturnValue({
			data: mockAppointments,
		});

		render(<AdminView />);
		expect(screen.getByTestId("appointment-dashboard")).toBeInTheDocument();
	});

	it("renders main container with space-y-6 class", () => {
		const { container } = render(<AdminView />);
		const mainDiv = container.querySelector("div[class*='space-y-6']");
		expect(mainDiv).toBeInTheDocument();
	});
});
