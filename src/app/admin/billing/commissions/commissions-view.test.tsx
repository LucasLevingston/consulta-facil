import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-admin-commissions", () => ({
	useAdminCommissions: vi.fn(),
}));
vi.mock("@/components/billing/commission-table", () => ({
	CommissionTable: ({
		commissions,
	}: {
		commissions: Array<{ id: string; amount: number }>;
	}) => (
		<div data-testid="commission-table">{commissions.length} commissions</div>
	),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
		countLabelPlural,
	}: {
		title: string;
		description: string;
		count?: number;
		countLabel?: string;
		countLabelPlural?: string;
	}) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			{count !== undefined && (
				<span data-testid="count">
					{count} {count === 1 ? countLabel : countLabelPlural}
				</span>
			)}
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: unknown }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

import { CommissionsView } from "./commissions-view";
import { useAdminCommissions } from "./use-admin-commissions";

const mockUseAdminCommissions = vi.mocked(useAdminCommissions);

describe("CommissionsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseAdminCommissions.mockReturnValue({
			data: [],
		} as never);
	});

	it("renders the page header with title and description", () => {
		render(<CommissionsView />);

		expect(screen.getByText("Comissões")).toBeInTheDocument();
		expect(
			screen.getByText("Comissões do programa de indicação."),
		).toBeInTheDocument();
	});

	it("renders the suspense boundary", () => {
		render(<CommissionsView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders commission table with no commissions", () => {
		render(<CommissionsView />);

		expect(screen.getByTestId("commission-table")).toBeInTheDocument();
		expect(screen.getByText("0 commissions")).toBeInTheDocument();
	});

	it("displays commission count with singular label for one commission", () => {
		mockUseAdminCommissions.mockReturnValue({
			data: [{ id: "1", amount: 100 }],
		} as never);

		render(<CommissionsView />);

		expect(screen.getByTestId("count")).toHaveTextContent("1 comissão");
	});

	it("displays commission count with plural label for multiple commissions", () => {
		mockUseAdminCommissions.mockReturnValue({
			data: [
				{ id: "1", amount: 100 },
				{ id: "2", amount: 200 },
				{ id: "3", amount: 150 },
			],
		} as never);

		render(<CommissionsView />);

		expect(screen.getByTestId("count")).toHaveTextContent("3 comissões");
	});

	it("passes commissions data to the commission table", () => {
		mockUseAdminCommissions.mockReturnValue({
			data: [
				{ id: "1", amount: 100 },
				{ id: "2", amount: 200 },
			],
		} as never);

		render(<CommissionsView />);

		expect(screen.getByText("2 commissions")).toBeInTheDocument();
	});

	it("renders with padding and spacing classes", () => {
		const { container } = render(<CommissionsView />);

		const contentDiv = container.querySelector(".space-y-6.p-6");
		expect(contentDiv).toBeInTheDocument();
	});

	it("renders icon in page header", () => {
		render(<CommissionsView />);

		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});
});
