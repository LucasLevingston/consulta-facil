import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Plan } from "@/components/custom/plans/types";
import { PricingCard } from "./PricingCard";

const plan: Plan = {
	id: "pro",
	title: "Pro",
	monthlyEquiv: "149,90",
	totalPrice: "149,90",
	period: "/mês",
	description: "",
	features: ["Feature A", "Feature B"],
	highlight: false,
	isFree: false,
	icon: null,
	maxAppointments: 200,
};

describe("PricingCard", () => {
	it("renders name, price, period and features", () => {
		render(<PricingCard plan={plan} />);
		expect(screen.getByText("Pro")).toBeInTheDocument();
		expect(screen.getByText("149,90")).toBeInTheDocument();
		expect(screen.getByText("/mês")).toBeInTheDocument();
		expect(screen.getByText("Feature A")).toBeInTheDocument();
		expect(screen.getByText("Feature B")).toBeInTheDocument();
		expect(screen.getByText("7 dias grátis")).toBeInTheDocument();
	});

	it("renders a free plan", () => {
		render(<PricingCard plan={{ ...plan, isFree: true }} />);
		expect(screen.getByText("Grátis")).toBeInTheDocument();
		expect(screen.getByRole("link")).toHaveAttribute("href", "/auth/register");
	});

	it("renders Mais popular badge when highlighted", () => {
		render(<PricingCard plan={{ ...plan, highlight: true }} />);
		expect(screen.getByText("Mais popular")).toBeInTheDocument();
	});
});
