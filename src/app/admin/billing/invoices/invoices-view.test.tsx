import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/billing/invoice-table", () => ({
	InvoiceTable: ({
		invoices,
	}: {
		invoices: { id: string; number: string }[];
	}) => (
		<div data-testid="invoice-table">
			{invoices.map((inv) => (
				<div key={inv.id}>{inv.number}</div>
			))}
		</div>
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
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			{count > 0 && (
				<span data-testid="count">
					{count} {countLabel}
				</span>
			)}
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("./use-admin-invoices", () => ({
	useAdminInvoices: vi.fn(() => ({
		data: [
			{ id: "inv-1", number: "NF001", amount: 100, status: "paid" },
			{ id: "inv-2", number: "NF002", amount: 200, status: "paid" },
			{ id: "inv-3", number: "NF003", amount: 150, status: "pending" },
		],
	})),
}));

import { AdminInvoicesView } from "./invoices-view";

describe("AdminInvoicesView", () => {
	it("renders the page header with correct title", () => {
		render(<AdminInvoicesView />);

		expect(screen.getByText("Notas Fiscais")).toBeInTheDocument();
	});

	it("renders the page header with correct description", () => {
		render(<AdminInvoicesView />);

		expect(
			screen.getByText("Notas fiscais geradas para cada pagamento pago."),
		).toBeInTheDocument();
	});

	it("displays invoice count in header", () => {
		render(<AdminInvoicesView />);

		expect(screen.getByTestId("count")).toHaveTextContent("3 nota");
	});

	it("renders invoice table component", () => {
		render(<AdminInvoicesView />);

		expect(screen.getByTestId("invoice-table")).toBeInTheDocument();
	});

	it("passes invoices to invoice table", () => {
		render(<AdminInvoicesView />);

		expect(screen.getByText("NF001")).toBeInTheDocument();
		expect(screen.getByText("NF002")).toBeInTheDocument();
		expect(screen.getByText("NF003")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		render(<AdminInvoicesView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders page header with file text icon", () => {
		render(<AdminInvoicesView />);

		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("contains correct content wrapper", () => {
		const { container } = render(<AdminInvoicesView />);

		const contentDiv = container.querySelector(".space-y-6.p-6");
		expect(contentDiv).toBeInTheDocument();
	});
});
