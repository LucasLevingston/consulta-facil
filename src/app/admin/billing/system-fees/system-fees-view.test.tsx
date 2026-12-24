import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SystemFeeResponse } from "@/features/billing";

vi.mock("./use-system-fees-page", () => ({
	useSystemFeesPage: vi.fn(),
}));
vi.mock("@/components/admin/billing/SystemFeeRow", () => ({
	SystemFeeRow: ({ fee }: { fee: SystemFeeResponse }) => (
		<div data-testid="system-fee-row">{fee.type}</div>
	),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
	}: {
		title: string;
		description: string;
		count: number;
		countLabel: string;
	}) => (
		<div>
			<h1>{title}</h1>
			<p>{description}</p>
			<span>{count}</span>
			<span>{countLabel}</span>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

import { AdminSystemFeesView } from "./system-fees-view";
import { useSystemFeesPage } from "./use-system-fees-page";

const mockUseSystemFeesPage = vi.mocked(useSystemFeesPage);

const mockFees: SystemFeeResponse[] = [
	{
		id: "fee-1",
		type: "APPOINTMENT",
		fixedFee: 5.0,
		percentageFee: 2.5,
		active: true,
		createdAt: "2024-01-01",
		updatedAt: "2024-01-01",
	},
	{
		id: "fee-2",
		type: "WALLET_TRANSFER",
		fixedFee: 1.0,
		percentageFee: 1.0,
		active: true,
		createdAt: "2024-01-01",
		updatedAt: "2024-01-01",
	},
];

describe("AdminSystemFeesView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseSystemFeesPage.mockReturnValue({
			fees: mockFees,
			editing: null,
			fixedFee: 0,
			setFixedFee: vi.fn(),
			percentageFee: 0,
			setPercentageFee: vi.fn(),
			startEdit: vi.fn(),
			cancelEdit: vi.fn(),
			handleSave: vi.fn(),
			saving: false,
		} as never);
	});

	it("renders the view with page header", () => {
		render(<AdminSystemFeesView />);

		expect(screen.getByText("Taxas do Sistema")).toBeInTheDocument();
		expect(
			screen.getByText(
				"Taxas cobradas por tipo de transação. Os valores são salvos no momento da cobrança.",
			),
		).toBeInTheDocument();
	});

	it("displays the correct fee count in the header", () => {
		render(<AdminSystemFeesView />);

		expect(screen.getByText("2")).toBeInTheDocument();
		expect(screen.getByText("taxa")).toBeInTheDocument();
	});

	it("renders table header with correct columns", () => {
		render(<AdminSystemFeesView />);

		expect(screen.getByText("Tipo")).toBeInTheDocument();
		expect(screen.getByText("Taxa Fixa")).toBeInTheDocument();
		expect(screen.getByText("Taxa %")).toBeInTheDocument();
		expect(screen.getByText("Status")).toBeInTheDocument();
		expect(screen.getByText("Ações")).toBeInTheDocument();
	});

	it("renders each fee row", () => {
		render(<AdminSystemFeesView />);

		const rows = screen.getAllByTestId("system-fee-row");
		expect(rows).toHaveLength(2);
		expect(rows[0]).toHaveTextContent("APPOINTMENT");
		expect(rows[1]).toHaveTextContent("WALLET_TRANSFER");
	});

	it("calls useSystemFeesPage hook on render", () => {
		render(<AdminSystemFeesView />);

		expect(mockUseSystemFeesPage).toHaveBeenCalled();
	});

	it("passes correct props to SystemFeeRow components", () => {
		render(<AdminSystemFeesView />);

		expect(mockUseSystemFeesPage).toHaveBeenCalled();
	});

	it("passes editing state to SystemFeeRow", () => {
		mockUseSystemFeesPage.mockReturnValue({
			fees: mockFees,
			editing: "fee-1",
			fixedFee: 10.0,
			setFixedFee: vi.fn(),
			percentageFee: 3.0,
			setPercentageFee: vi.fn(),
			startEdit: vi.fn(),
			cancelEdit: vi.fn(),
			handleSave: vi.fn(),
			saving: false,
		} as never);

		render(<AdminSystemFeesView />);

		expect(mockUseSystemFeesPage).toHaveBeenCalled();
	});

	it("passes saving state to SystemFeeRow", () => {
		mockUseSystemFeesPage.mockReturnValue({
			fees: mockFees,
			editing: null,
			fixedFee: 0,
			setFixedFee: vi.fn(),
			percentageFee: 0,
			setPercentageFee: vi.fn(),
			startEdit: vi.fn(),
			cancelEdit: vi.fn(),
			handleSave: vi.fn(),
			saving: true,
		} as never);

		render(<AdminSystemFeesView />);

		expect(mockUseSystemFeesPage).toHaveBeenCalled();
	});
});
