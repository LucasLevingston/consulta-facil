import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	BadgeCheck: () => null,
}));

vi.mock("next/navigation", () => ({
	useRouter: vi.fn(),
}));

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		icon: _icon,
	}: {
		title: string;
		description: string;
		icon: unknown;
	}) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/store/useUserStore", () => ({
	useUserStore: vi.fn(),
}));

vi.mock("./usage-stats-content", () => ({
	UsageStatsContent: () => (
		<div data-testid="usage-stats-content">Usage Stats Content</div>
	),
}));

import { useRouter } from "next/navigation";
import { usePermission } from "@/components/auth/hooks";
import { useUserStore } from "@/store/useUserStore";
import { AdminUsageView } from "./admin-usage-view";

const mockUseRouter = vi.mocked(useRouter);
const mockUsePermission = vi.mocked(usePermission);
const mockUseUserStore = vi.mocked(useUserStore);

describe("AdminUsageView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders page header with correct title", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminUsageView />);

		expect(screen.getByText("Uso da Plataforma")).toBeInTheDocument();
	});

	it("renders page header with correct description", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminUsageView />);

		expect(
			screen.getByText("Métricas e estatísticas gerais do sistema."),
		).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminUsageView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders usage stats content inside suspense boundary", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminUsageView />);

		expect(screen.getByTestId("usage-stats-content")).toBeInTheDocument();
	});

	it("renders page header component", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminUsageView />);

		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("redirects to dashboard when user lacks admin permission", () => {
		const mockPush = vi.fn();
		mockUseRouter.mockReturnValue({
			push: mockPush,
		} as never);

		mockUsePermission.mockReturnValue({
			can: () => false,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		render(<AdminUsageView />);

		expect(mockPush).toHaveBeenCalledWith("/dashboard");
	});

	it("does not redirect when user is loading", () => {
		const mockPush = vi.fn();
		mockUseRouter.mockReturnValue({
			push: mockPush,
		} as never);

		mockUsePermission.mockReturnValue({
			can: () => false,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: true,
		} as never);

		render(<AdminUsageView />);

		expect(mockPush).not.toHaveBeenCalled();
	});

	it("does not redirect when user has admin permission", () => {
		const mockPush = vi.fn();
		mockUseRouter.mockReturnValue({
			push: mockPush,
		} as never);

		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		render(<AdminUsageView />);

		expect(mockPush).not.toHaveBeenCalled();
	});

	it("renders entire view structure correctly", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		const { container } = render(<AdminUsageView />);

		expect(container.querySelector(".space-y-6")).toBeInTheDocument();
	});

	it("redirects with correct route path", () => {
		const mockPush = vi.fn();
		mockUseRouter.mockReturnValue({
			push: mockPush,
		} as never);

		mockUsePermission.mockReturnValue({
			can: () => false,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		render(<AdminUsageView />);

		expect(mockPush).toHaveBeenCalledWith("/dashboard");
		expect(mockPush).toHaveBeenCalledTimes(1);
	});

	it("renders without errors when all permissions granted", () => {
		mockUsePermission.mockReturnValue({
			can: (permission: string) => permission === "admin:access",
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		expect(() => {
			render(<AdminUsageView />);
		}).not.toThrow();

		expect(screen.getByText("Uso da Plataforma")).toBeInTheDocument();
	});
});
