import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	ChevronLeft: () => null,
	ChevronRight: () => null,
	MoreHorizontal: () => null,
	Stethoscope: () => null,
}));

vi.mock("next/navigation", () => ({
	useRouter: vi.fn(),
}));

vi.mock("@/components/admin/pending-application-card", () => ({
	PendingApplicationCard: ({
		professional,
	}: {
		professional: { id: string; name: string };
	}) => (
		<div data-testid={`application-${professional.id}`}>
			{professional.name}
		</div>
	),
}));

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		icon: _icon,
		count,
		countLabel,
		countLabelPlural,
	}: {
		title: string;
		description: string;
		icon: unknown;
		count: number;
		countLabel: string;
		countLabelPlural: string;
	}) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			{count && <span data-testid="app-count">{count}</span>}
			{countLabel && <span>{countLabel}</span>}
			{countLabelPlural && <span>{countLabelPlural}</span>}
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/professionals/hooks", () => ({
	usePendingApplications: vi.fn(),
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant: _variant,
		className: _className,
	}: {
		children: React.ReactNode;
		variant: string;
		className: string;
	}) => (
		<span data-testid="badge" data-variant="destructive">
			{children}
		</span>
	),
}));

vi.mock("@/store/useUserStore", () => ({
	useUserStore: vi.fn(),
}));

import { useRouter } from "next/navigation";
import { usePermission } from "@/components/auth/hooks";
import { usePendingApplications } from "@/components/professionals/hooks";
import { useUserStore } from "@/store/useUserStore";
import { AdminRequestsView } from "./admin-requests-view";

const mockUseRouter = vi.mocked(useRouter);
const mockUsePermission = vi.mocked(usePermission);
const mockUsePendingApplications = vi.mocked(usePendingApplications);
const mockUseUserStore = vi.mocked(useUserStore);

describe("AdminRequestsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders suspense boundary", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUsePendingApplications.mockReturnValue({
			data: { content: [], totalElements: 0, totalPages: 0 },
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminRequestsView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders page header with correct title", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUsePendingApplications.mockReturnValue({
			data: { content: [], totalElements: 0, totalPages: 0 },
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminRequestsView />);

		expect(screen.getByText("Solicitações")).toBeInTheDocument();
		expect(
			screen.getByText("Solicitações pendentes de cadastro como profissional."),
		).toBeInTheDocument();
	});

	it("renders empty state when no applications", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUsePendingApplications.mockReturnValue({
			data: { content: [], totalElements: 0, totalPages: 0 },
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminRequestsView />);

		expect(
			screen.getByText("Nenhuma solicitação pendente."),
		).toBeInTheDocument();
	});

	it("renders pending applications list when applications exist", () => {
		const applications = [
			{ id: "app-1", name: "João Silva" },
			{ id: "app-2", name: "Maria Santos" },
		];

		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUsePendingApplications.mockReturnValue({
			data: {
				content: applications,
				totalElements: applications.length,
				totalPages: 1,
			},
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminRequestsView />);

		expect(screen.getByTestId("application-app-1")).toBeInTheDocument();
		expect(screen.getByTestId("application-app-2")).toBeInTheDocument();
		expect(screen.getByText("João Silva")).toBeInTheDocument();
		expect(screen.getByText("Maria Santos")).toBeInTheDocument();
	});

	it("displays badge with application count", () => {
		const applications = [
			{ id: "app-1", name: "João" },
			{ id: "app-2", name: "Maria" },
			{ id: "app-3", name: "Pedro" },
		];

		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUsePendingApplications.mockReturnValue({
			data: {
				content: applications,
				totalElements: applications.length,
				totalPages: 1,
			},
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminRequestsView />);

		expect(screen.getByTestId("badge")).toBeInTheDocument();
		expect(screen.getByTestId("badge")).toHaveTextContent("3");
	});

	it("shows pending approval heading", () => {
		const applications = [{ id: "app-1", name: "João" }];

		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUsePendingApplications.mockReturnValue({
			data: {
				content: applications,
				totalElements: applications.length,
				totalPages: 1,
			},
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminRequestsView />);

		expect(screen.getByText("Aguardando aprovação")).toBeInTheDocument();
	});

	it("redirects to dashboard when user lacks admin permission and not loading", () => {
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

		mockUsePendingApplications.mockReturnValue({
			data: { content: [], totalElements: 0, totalPages: 0 },
		} as never);

		render(<AdminRequestsView />);

		expect(mockPush).toHaveBeenCalledWith("/dashboard");
	});

	it("does not redirect when user is still loading", () => {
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

		mockUsePendingApplications.mockReturnValue({
			data: { content: [], totalElements: 0, totalPages: 0 },
		} as never);

		render(<AdminRequestsView />);

		expect(mockPush).not.toHaveBeenCalled();
	});

	it("renders single application card correctly", () => {
		const applications = [{ id: "single-app", name: "Dr. Silva" }];

		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUsePendingApplications.mockReturnValue({
			data: {
				content: applications,
				totalElements: applications.length,
				totalPages: 1,
			},
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminRequestsView />);

		expect(screen.getByTestId("application-single-app")).toBeInTheDocument();
		expect(screen.getByTestId("badge")).toHaveTextContent("1");
	});

	it("pages through applications and shows the total count", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);

		mockUseUserStore.mockReturnValue({
			isLoading: false,
		} as never);

		mockUsePendingApplications.mockReturnValue({
			data: {
				content: [{ id: "p1", name: "Ana" }],
				totalElements: 45,
				totalPages: 3,
			},
		} as never);

		mockUseRouter.mockReturnValue({
			push: vi.fn(),
		} as never);

		render(<AdminRequestsView />);

		expect(screen.getByTestId("app-count")).toHaveTextContent("45");
		expect(mockUsePendingApplications).toHaveBeenLastCalledWith(0, 20);

		fireEvent.click(screen.getByRole("button", { name: "Próxima página" }));

		expect(mockUsePendingApplications).toHaveBeenLastCalledWith(1, 20);
	});
});
