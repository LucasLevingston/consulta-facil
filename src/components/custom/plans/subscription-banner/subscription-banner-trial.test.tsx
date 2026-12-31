import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SubscriptionBanner } from "./subscription-banner";

function makeSubscription(overrides = {}) {
	return {
		planId: "free",
		status: "ACTIVE",
		expiresAt: null,
		trialDaysRemaining: 9,
		...overrides,
	};
}

describe("SubscriptionBanner during the free trial", () => {
	it("shows the active trial with the days left", () => {
		render(<SubscriptionBanner subscription={makeSubscription() as never} />);
		expect(screen.getByText("Pro (teste gratuito)")).toBeInTheDocument();
		expect(
			screen.getByText("Período de teste: 9 dias restantes"),
		).toBeInTheDocument();
	});

	it("shows no trial notice without a trial", () => {
		render(
			<SubscriptionBanner
				subscription={makeSubscription({ trialDaysRemaining: null }) as never}
			/>,
		);
		expect(screen.queryByText(/Período de teste/)).not.toBeInTheDocument();
	});
});
