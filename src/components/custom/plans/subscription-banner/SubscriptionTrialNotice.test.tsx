import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SubscriptionTrialNotice } from "./SubscriptionTrialNotice";

describe("SubscriptionTrialNotice", () => {
	it("shows the days left in the trial", () => {
		render(<SubscriptionTrialNotice daysRemaining={9} />);
		expect(
			screen.getByText("Período de teste: 9 dias restantes"),
		).toBeInTheDocument();
	});
});
