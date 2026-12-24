import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const { mockAdminPlanRow } = vi.hoisted(() => ({
	mockAdminPlanRow: vi.fn(
		({
			plan,
			onDeactivate,
		}: {
			plan: { id: string; name: string };
			onDeactivate: (plan: unknown) => void;
		}) => (
			<tr>
				<td>
					<button
						type="button"
						onClick={() => onDeactivate(plan)}
						data-testid={`deactivate-${plan.id}`}
					>
						{plan.name}
					</button>
				</td>
			</tr>
		),
	),
}));

vi.mock("lucide-react", () => ({
	Layers: () => null,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/ui/table", () => ({
	Table: ({ children }: { children: React.ReactNode }) => (
		<table data-testid="plans-table">{children}</table>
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
		icon: React.ReactNode;
	}) => (
		<div>
			<h1>{title}</h1>
			<p>{description}</p>
			<span>
				{count} {countLabel}
			</span>
		</div>
	),
}));

vi.mock("./AdminPlanRow", () => ({
	AdminPlanRow: mockAdminPlanRow,
}));

vi.mock("@/features/plans", () => ({
	useAdminPlans: vi.fn(() => ({
		data: [
			{
				id: "plan-1",
				name: "Plano Básico",
				slug: "basic",
				tier: "basic",
				billingPeriod: "MONTHLY",
				price: 99.99,
				maxConsultations: 10,
				active: true,
			},
			{
				id: "plan-2",
				name: "Plano Pro",
				slug: "pro",
				tier: "pro",
				billingPeriod: "MONTHLY",
				price: 199.99,
				maxConsultations: 50,
				active: true,
			},
		],
	})),
	useAdminDeactivatePlan: vi.fn(() => ({
		mutate: vi.fn(
			(
				_planId: string,
				callbacks: { onSuccess: () => void; onError: () => void },
			) => {
				callbacks.onSuccess();
			},
		),
		isPending: false,
	})),
}));

import { AdminPlansContent } from "./AdminPlansContent";

describe("AdminPlansContent", () => {
	it("renders page header with title and description", () => {
		render(<AdminPlansContent />);
		expect(screen.getByText("Planos")).toBeInTheDocument();
		expect(
			screen.getByText("Planos de assinatura disponíveis na plataforma."),
		).toBeInTheDocument();
	});

	it("renders plan count in header", () => {
		render(<AdminPlansContent />);
		expect(screen.getByText(/2 plano/)).toBeInTheDocument();
	});

	it("renders table with correct headers", () => {
		render(<AdminPlansContent />);
		expect(screen.getByTestId("plans-table")).toBeInTheDocument();
		expect(screen.getByText("Nome")).toBeInTheDocument();
		expect(screen.getByText("Slug")).toBeInTheDocument();
		expect(screen.getByText("Tier")).toBeInTheDocument();
	});

	it("renders plan rows with AdminPlanRow component", () => {
		render(<AdminPlansContent />);
		expect(screen.getByText("Plano Básico")).toBeInTheDocument();
		expect(screen.getByText("Plano Pro")).toBeInTheDocument();
	});

	it("passes correct props to AdminPlanRow including deactivate callback", () => {
		render(<AdminPlansContent />);
		expect(mockAdminPlanRow).toHaveBeenCalled();
		const calls = mockAdminPlanRow.mock.calls;
		expect(calls.length).toBeGreaterThan(0);
		const firstCall = calls[0][0];
		expect(firstCall).toHaveProperty("plan");
		expect(firstCall).toHaveProperty("onDeactivate");
		expect(firstCall.isDeactivating).toBe(false);
	});
});
