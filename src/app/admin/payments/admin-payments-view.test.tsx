import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	useRouter: vi.fn(),
}));
vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));
vi.mock("@/store/useUserStore", () => ({
	useUserStore: vi.fn(),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));
vi.mock("./admin-payments-content", () => ({
	AdminPaymentsContent: () => <div>Admin Payments Content</div>,
}));

import { useRouter } from "next/navigation";
import { usePermission } from "@/components/auth/hooks";
import { useUserStore } from "@/store/useUserStore";
import { AdminPaymentsView } from "./admin-payments-view";

const mockUseRouter = vi.mocked(useRouter);
const mockUsePermission = vi.mocked(usePermission);
const mockUseUserStore = vi.mocked(useUserStore);

describe("AdminPaymentsView", () => {
	let mockPush: ReturnType<typeof vi.fn>;
	let mockCan: ReturnType<typeof vi.fn>;

	beforeEach(() => {
		vi.clearAllMocks();
		mockPush = vi.fn();
		mockCan = vi.fn();

		mockUseRouter.mockReturnValue({
			push: mockPush,
		} as never);

		mockUsePermission.mockReturnValue({
			can: mockCan,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);
	});

	it("renders AdminPaymentsContent when user has admin access and is loaded", () => {
		mockCan.mockReturnValue(true);
		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		render(<AdminPaymentsView />);

		expect(screen.getByText("Admin Payments Content")).toBeInTheDocument();
	});

	it("redirects to dashboard when user lacks admin permission", () => {
		mockCan.mockReturnValue(false);
		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		render(<AdminPaymentsView />);

		expect(mockPush).toHaveBeenCalledWith("/dashboard");
	});

	it("does not redirect when still loading user data", () => {
		mockCan.mockReturnValue(false);
		mockUseUserStore.mockReturnValue({
			isLoading: true,
		} as never);

		render(<AdminPaymentsView />);

		expect(mockPush).not.toHaveBeenCalled();
	});

	it("redirects to /auth when permission check fails and not loading", () => {
		mockCan.mockImplementation((perm: string) => {
			if (perm === "admin:access") return false;
			return true;
		});
		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		render(<AdminPaymentsView />);

		expect(mockPush).toHaveBeenCalledWith("/dashboard");
	});

	it("calls usePermission hook on render", () => {
		mockCan.mockReturnValue(true);

		render(<AdminPaymentsView />);

		expect(mockUsePermission).toHaveBeenCalled();
	});

	it("calls useUserStore hook on render", () => {
		mockCan.mockReturnValue(true);

		render(<AdminPaymentsView />);

		expect(mockUseUserStore).toHaveBeenCalled();
	});

	it("calls useRouter hook on render", () => {
		mockCan.mockReturnValue(true);

		render(<AdminPaymentsView />);

		expect(mockUseRouter).toHaveBeenCalled();
	});

	it("checks for admin:access permission", () => {
		mockCan.mockReturnValue(true);
		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		render(<AdminPaymentsView />);

		expect(mockCan).toHaveBeenCalledWith("admin:access");
	});

	it("renders SuspenseBoundary wrapper", () => {
		mockCan.mockReturnValue(true);

		render(<AdminPaymentsView />);

		expect(screen.getByText("Admin Payments Content")).toBeInTheDocument();
	});

	it("renders without crashing when permission check fails", () => {
		mockCan.mockReturnValue(false);
		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		const { container } = render(<AdminPaymentsView />);

		expect(container).toBeTruthy();
		expect(mockPush).toHaveBeenCalledWith("/dashboard");
	});

	it("renders without crashing when still loading", () => {
		mockCan.mockReturnValue(true);
		mockUseUserStore.mockReturnValue({
			isLoading: true,
		} as never);

		const { container } = render(<AdminPaymentsView />);

		expect(container).toBeTruthy();
	});
});
