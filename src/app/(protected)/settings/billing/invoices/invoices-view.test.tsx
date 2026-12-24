import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/billing/invoice-table", () => ({
	InvoiceTable: ({ invoices }: { invoices: unknown[] }) => (
		<div data-testid="invoice-table">
			<p>{(invoices as never[]).length} invoices</p>
		</div>
	),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<div>{icon}</div>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));
vi.mock("./use-my-invoices", () => ({
	useMyInvoices: vi.fn(),
}));

import { UserInvoicesView } from "./invoices-view";
import { useMyInvoices } from "./use-my-invoices";

const mockUseMyInvoices = vi.mocked(useMyInvoices);

describe("UserInvoicesView", () => {
	it("renders page header with correct title and description", () => {
		mockUseMyInvoices.mockReturnValue({
			data: [],
		} as never);

		render(<UserInvoicesView />);

		expect(screen.getByText("Notas Fiscais")).toBeInTheDocument();
		expect(
			screen.getByText("Notas fiscais dos pagamentos realizados."),
		).toBeInTheDocument();
	});

	it("renders page header with file text icon", () => {
		mockUseMyInvoices.mockReturnValue({
			data: [],
		} as never);

		render(<UserInvoicesView />);

		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("renders suspense boundary component", () => {
		mockUseMyInvoices.mockReturnValue({
			data: [],
		} as never);

		render(<UserInvoicesView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders invoice table with empty data", () => {
		mockUseMyInvoices.mockReturnValue({
			data: [],
		} as never);

		render(<UserInvoicesView />);

		expect(screen.getByTestId("invoice-table")).toBeInTheDocument();
		expect(screen.getByText("0 invoices")).toBeInTheDocument();
	});

	it("renders invoice table with multiple invoices", () => {
		const mockInvoices = [
			{ id: "inv-1", amount: 100 },
			{ id: "inv-2", amount: 200 },
			{ id: "inv-3", amount: 300 },
		];

		mockUseMyInvoices.mockReturnValue({
			data: mockInvoices,
		} as never);

		render(<UserInvoicesView />);

		expect(screen.getByText("3 invoices")).toBeInTheDocument();
	});

	it("renders content wrapper with correct spacing", () => {
		mockUseMyInvoices.mockReturnValue({
			data: [],
		} as never);

		const { container } = render(<UserInvoicesView />);

		const wrapper = container.querySelector(".space-y-6");
		expect(wrapper).toBeInTheDocument();
	});

	it("calls useMyInvoices hook on render", () => {
		mockUseMyInvoices.mockClear();
		mockUseMyInvoices.mockReturnValue({
			data: [],
		} as never);

		render(<UserInvoicesView />);

		expect(mockUseMyInvoices).toHaveBeenCalledTimes(1);
	});
});
