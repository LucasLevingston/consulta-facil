import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ReferralStatus } from "@/features/billing";

vi.mock("./use-admin-referrals", () => ({
	useAdminReferrals: vi.fn(),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
		countLabelPlural,
		icon,
	}: unknown) => (
		<div>
			{icon}
			<h1>{title}</h1>
			<p>{description}</p>
			{count && (
				<span>
					{count} {count === 1 ? countLabel : countLabelPlural}
				</span>
			)}
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: unknown }) => <>{children}</>,
}));
vi.mock("@/components/ui/badge", () => ({
	Badge: ({ children, variant }: { children: unknown; variant: string }) => (
		<span data-variant={variant}>{children}</span>
	),
}));
vi.mock("@/components/ui/table", () => ({
	Table: ({ children }: { children: unknown }) => <table>{children}</table>,
	TableHeader: ({ children }: { children: unknown }) => (
		<thead>{children}</thead>
	),
	TableBody: ({ children }: { children: unknown }) => <tbody>{children}</tbody>,
	TableHead: ({ children }: { children: unknown }) => <th>{children}</th>,
	TableRow: ({ children }: { children: unknown }) => <tr>{children}</tr>,
	TableCell: ({ children }: { children: unknown }) => <td>{children}</td>,
}));
vi.mock("lucide-react", () => ({
	Users: () => <div>Users Icon</div>,
}));

import { AdminReferralsView } from "./referrals-view";
import { useAdminReferrals } from "./use-admin-referrals";

const mockUseAdminReferrals = vi.mocked(useAdminReferrals);

describe("AdminReferralsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseAdminReferrals.mockReturnValue({
			data: [
				{
					id: "ref-1",
					referrerId: "user-123456789",
					referredId: "user-987654321",
					status: "PENDING" as ReferralStatus,
					createdAt: "2024-01-15",
				},
				{
					id: "ref-2",
					referrerId: "user-111111111",
					referredId: "user-222222222",
					status: "APPROVED" as ReferralStatus,
					createdAt: "2024-01-10",
				},
				{
					id: "ref-3",
					referrerId: "user-333333333",
					referredId: "user-444444444",
					status: "REJECTED" as ReferralStatus,
					createdAt: "2024-01-05",
				},
			],
		} as never);
	});

	it("renders the referrals header", () => {
		render(<AdminReferralsView />);

		expect(screen.getByText("Indicações")).toBeInTheDocument();
		expect(
			screen.getByText("Programa de indicação dos usuários."),
		).toBeInTheDocument();
	});

	it("displays the referral count", () => {
		render(<AdminReferralsView />);

		expect(screen.getByText(/3\s+indicações/)).toBeInTheDocument();
	});

	it("renders table headers", () => {
		render(<AdminReferralsView />);

		expect(screen.getByText("Indicador")).toBeInTheDocument();
		expect(screen.getByText("Indicado")).toBeInTheDocument();
		expect(screen.getByText("Status")).toBeInTheDocument();
		expect(screen.getByText("Data")).toBeInTheDocument();
	});

	it("displays all referrals in table rows", () => {
		render(<AdminReferralsView />);

		const rows = screen.getAllByRole("row");
		expect(rows).toHaveLength(4);

		expect(screen.getByText(/user-123/)).toBeInTheDocument();
		expect(screen.getByText(/user-987/)).toBeInTheDocument();
		expect(screen.getByText(/user-111/)).toBeInTheDocument();
		expect(screen.getByText(/user-222/)).toBeInTheDocument();
	});

	it("displays referral statuses with badges", () => {
		render(<AdminReferralsView />);

		expect(screen.getByText("Pendente")).toBeInTheDocument();
		expect(screen.getByText("Aprovado")).toBeInTheDocument();
		expect(screen.getByText("Rejeitado")).toBeInTheDocument();
	});

	it("displays formatted dates in Brazilian format", () => {
		render(<AdminReferralsView />);

		expect(
			screen.getByText(
				new RegExp(new Date("2024-01-15").toLocaleDateString("pt-BR")),
			),
		).toBeInTheDocument();
		expect(
			screen.getByText(
				new RegExp(new Date("2024-01-10").toLocaleDateString("pt-BR")),
			),
		).toBeInTheDocument();
	});

	it("renders empty referrals table body when no data", () => {
		mockUseAdminReferrals.mockReturnValue({
			data: [],
		} as never);

		render(<AdminReferralsView />);

		const rows = screen.getAllByRole("row");
		expect(rows).toHaveLength(1);
	});
});
