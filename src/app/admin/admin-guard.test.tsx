import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	useRouter: vi.fn(),
}));

vi.mock("@/store/useUserStore", () => ({
	useUserStore: vi.fn(),
}));

import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import { AdminGuard } from "./admin-guard";

const mockUseRouter = vi.mocked(useRouter);
const mockUseUserStore = vi.mocked(useUserStore);

const mockReplace = vi.fn();

describe("AdminGuard", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseRouter.mockReturnValue({
			replace: mockReplace,
		} as never);
	});

	it("renders null while loading", () => {
		mockUseUserStore.mockReturnValue({
			user: null,
			isLoading: true,
		} as never);

		const { container } = render(
			<AdminGuard>
				<div>Protected content</div>
			</AdminGuard>,
		);

		expect(container.firstChild).toBeNull();
	});

	it("redirects to dashboard when user is not admin", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "1", role: "PROFESSIONAL", name: "John" },
			isLoading: false,
		} as never);

		render(
			<AdminGuard>
				<div>Protected content</div>
			</AdminGuard>,
		);

		expect(mockReplace).toHaveBeenCalledWith("/dashboard");
	});

	it("redirects to login when user is not authenticated", () => {
		mockUseUserStore.mockReturnValue({
			user: null,
			isLoading: false,
		} as never);

		render(
			<AdminGuard>
				<div>Protected content</div>
			</AdminGuard>,
		);

		expect(mockReplace).toHaveBeenCalledWith("/auth/login");
	});

	it("renders children when user is admin", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "1", role: "ADMIN", name: "Admin User" },
			isLoading: false,
		} as never);

		const { getByText } = render(
			<AdminGuard>
				<div>Protected admin content</div>
			</AdminGuard>,
		);

		expect(getByText("Protected admin content")).toBeInTheDocument();
		expect(mockReplace).not.toHaveBeenCalled();
	});

	it("returns null when user role is not admin after loading completes", () => {
		mockUseUserStore.mockReturnValue({
			user: { id: "1", role: "PATIENT", name: "John" },
			isLoading: false,
		} as never);

		const { container } = render(
			<AdminGuard>
				<div>Protected content</div>
			</AdminGuard>,
		);

		expect(container.firstChild).toBeNull();
	});

	it("triggers redirect when user changes from admin to non-admin", () => {
		const { rerender } = render(
			<AdminGuard>
				<div>Protected content</div>
			</AdminGuard>,
		);

		mockUseUserStore.mockReturnValue({
			user: { id: "1", role: "ADMIN", name: "Admin" },
			isLoading: false,
		} as never);

		rerender(
			<AdminGuard>
				<div>Protected content</div>
			</AdminGuard>,
		);

		mockUseUserStore.mockReturnValue({
			user: { id: "1", role: "PROFESSIONAL", name: "Admin" },
			isLoading: false,
		} as never);

		rerender(
			<AdminGuard>
				<div>Protected content</div>
			</AdminGuard>,
		);

		expect(mockReplace).toHaveBeenCalledWith("/dashboard");
	});
});
