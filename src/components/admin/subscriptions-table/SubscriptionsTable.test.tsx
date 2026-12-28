import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Ban: () => null,
	Loader2: () => null,
}));

vi.mock("@/components/ui/table", () => ({
	Table: ({ children }: { children: React.ReactNode }) => (
		<table data-testid="subscriptions-table">{children}</table>
	),
	TableHeader: ({ children }: { children: React.ReactNode }) => (
		<thead>{children}</thead>
	),
	TableHead: ({ children }: { children: React.ReactNode }) => (
		<th>{children}</th>
	),
	TableRow: ({ children }: { children: React.ReactNode }) => (
		<tr>{children}</tr>
	),
	TableBody: ({ children }: { children: React.ReactNode }) => (
		<tbody>{children}</tbody>
	),
	TableCell: ({ children }: { children: React.ReactNode }) => (
		<td>{children}</td>
	),
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		...props
	}: {
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<span {...props} data-testid="badge">
			{children}
		</span>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
	),
}));

import type { AdminSubscriptionResponse } from "@/features/subscriptions";
import { SubscriptionsTable } from "./SubscriptionsTable";

describe("SubscriptionsTable", () => {
	it("renders table headers", () => {
		render(
			<SubscriptionsTable
				subscriptions={[]}
				onCancel={vi.fn()}
				cancelPending={false}
			/>,
		);
		expect(screen.getByText("Usuário")).toBeInTheDocument();
		expect(screen.getByText("Plano")).toBeInTheDocument();
		expect(screen.getByText("Tipo")).toBeInTheDocument();
		expect(screen.getByText("Status")).toBeInTheDocument();
		expect(screen.getByText("Expira em")).toBeInTheDocument();
		expect(screen.getByText("Criado em")).toBeInTheDocument();
		expect(screen.getByText("Ações")).toBeInTheDocument();
	});

	it("renders subscription rows with data", () => {
		const subscriptions: AdminSubscriptionResponse[] = [
			{
				id: "sub-1",
				userEmail: "user@example.com",
				planName: "Professional",
				ownerType: "PROFESSIONAL",
				status: "ACTIVE",
				expiresAt: "2026-12-31",
				createdAt: "2026-01-01",
			},
		];

		render(
			<SubscriptionsTable
				subscriptions={subscriptions}
				onCancel={vi.fn()}
				cancelPending={false}
			/>,
		);

		expect(screen.getByText("user@example.com")).toBeInTheDocument();
		expect(screen.getByText("Professional")).toBeInTheDocument();
		expect(screen.getByText("Profissional")).toBeInTheDocument();
	});

	it("renders multiple subscription rows", () => {
		const subscriptions: AdminSubscriptionResponse[] = [
			{
				id: "sub-1",
				userEmail: "prof@example.com",
				planName: "Professional",
				ownerType: "PROFESSIONAL",
				status: "ACTIVE",
				expiresAt: "2026-12-31",
				createdAt: "2026-01-01",
			},
			{
				id: "sub-2",
				userEmail: "clinic@example.com",
				planName: "Clinic",
				ownerType: "CLINIC",
				status: "CANCELLED",
				expiresAt: null,
				createdAt: "2025-01-01",
			},
		];

		render(
			<SubscriptionsTable
				subscriptions={subscriptions}
				onCancel={vi.fn()}
				cancelPending={false}
			/>,
		);

		expect(screen.getByText("prof@example.com")).toBeInTheDocument();
		expect(screen.getByText("clinic@example.com")).toBeInTheDocument();
		expect(screen.getByText("Professional")).toBeInTheDocument();
		expect(screen.getByText("Clinic")).toBeInTheDocument();
	});

	it("calls onCancel when cancel button clicked", async () => {
		const onCancel = vi.fn();
		const subscriptions: AdminSubscriptionResponse[] = [
			{
				id: "sub-1",
				userEmail: "user@example.com",
				planName: "Professional",
				ownerType: "PROFESSIONAL",
				status: "ACTIVE",
				expiresAt: "2026-12-31",
				createdAt: "2026-01-01",
			},
		];

		render(
			<SubscriptionsTable
				subscriptions={subscriptions}
				onCancel={onCancel}
				cancelPending={false}
			/>,
		);

		const cancelButton = screen.getByText("Cancelar");
		await userEvent.click(cancelButton);

		expect(onCancel).toHaveBeenCalledWith(subscriptions[0]);
	});

	it("displays dash when expiresAt is null", () => {
		const subscriptions: AdminSubscriptionResponse[] = [
			{
				id: "sub-1",
				userEmail: "user@example.com",
				planName: "Professional",
				ownerType: "PROFESSIONAL",
				status: "CANCELLED",
				expiresAt: null,
				createdAt: "2026-01-01",
			},
		];

		render(
			<SubscriptionsTable
				subscriptions={subscriptions}
				onCancel={vi.fn()}
				cancelPending={false}
			/>,
		);

		expect(screen.getByText("—")).toBeInTheDocument();
	});
});
