import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockUseMyReferralStats = vi.hoisted(() => vi.fn());
const mockUseRegenerateCode = vi.hoisted(() => vi.fn());

vi.mock("./use-my-referral-stats", () => ({
	useMyReferralStats: mockUseMyReferralStats,
}));

vi.mock("./use-regenerate-code", () => ({
	useRegenerateCode: mockUseRegenerateCode,
}));

vi.mock("@/components/custom/page-header", () => ({
	default: (props: unknown) => <div data-testid="page-header">Header</div>,
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/referral/ReferralCodeCard", () => ({
	ReferralCodeCard: ({ code }: { code: string }) => (
		<div data-testid="referral-code-card">Code: {code}</div>
	),
}));

vi.mock("@/components/referral/ReferralStatsCard", () => ({
	ReferralStatsCard: (props: unknown) => (
		<div data-testid="referral-stats-card">Stats</div>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		disabled?: boolean;
	}) => (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			data-testid="regenerate-button"
		>
			{children}
		</button>
	),
}));

import { ReferralsSettingsView } from "./referrals-view";

describe("ReferralsSettingsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseMyReferralStats.mockReturnValue({
			data: {
				code: "REF123",
				totalReferrals: 5,
				totalEarnings: 1000,
			},
		});
		mockUseRegenerateCode.mockReturnValue({
			mutate: vi.fn(),
			isPending: false,
		});
	});

	it("renders page header", () => {
		render(<ReferralsSettingsView />);
		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		render(<ReferralsSettingsView />);
		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders referral code card when stats available", () => {
		render(<ReferralsSettingsView />);
		expect(screen.getByTestId("referral-code-card")).toBeInTheDocument();
	});

	it("renders referral stats card when stats available", () => {
		render(<ReferralsSettingsView />);
		expect(screen.getByTestId("referral-stats-card")).toBeInTheDocument();
	});

	it("renders regenerate button when stats available", () => {
		render(<ReferralsSettingsView />);
		expect(screen.getByTestId("regenerate-button")).toBeInTheDocument();
	});

	it("displays referral code value in card", () => {
		render(<ReferralsSettingsView />);
		expect(screen.getByText(/Code: REF123/i)).toBeInTheDocument();
	});

	it("renders container with space-y-6 class", () => {
		const { container } = render(<ReferralsSettingsView />);
		const mainDiv = container.querySelector("div[class*='space-y-6']");
		expect(mainDiv).toBeInTheDocument();
	});
});
