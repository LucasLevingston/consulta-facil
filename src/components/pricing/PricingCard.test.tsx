import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PricingCard } from "./PricingCard";

const baseProps = {
	name: "Pro",
	monthlyPrice: 9900,
	annualPrice: 7900,
	features: ["Feature A", "Feature B"],
	isAnnual: false,
	tier: "PRO",
};

describe("PricingCard", () => {
	it("renders plan name", () => {
		render(<PricingCard {...baseProps} />);
		expect(screen.getByText("Pro")).toBeInTheDocument();
	});

	it("renders monthly price when not annual", () => {
		render(<PricingCard {...baseProps} isAnnual={false} monthlyPrice={9900} />);
		expect(screen.getByText("9900,00")).toBeInTheDocument();
	});

	it("renders Grátis for FREE tier", () => {
		render(<PricingCard {...baseProps} tier="FREE" />);
		expect(screen.getByText("Grátis")).toBeInTheDocument();
	});

	it("renders Mais popular badge when isPopular", () => {
		render(<PricingCard {...baseProps} isPopular={true} />);
		expect(screen.getByText("Mais popular")).toBeInTheDocument();
	});

	it("renders features list", () => {
		render(<PricingCard {...baseProps} />);
		expect(screen.getByText("Feature A")).toBeInTheDocument();
		expect(screen.getByText("Feature B")).toBeInTheDocument();
	});

	it("renders Começar grátis CTA for FREE tier", () => {
		render(<PricingCard {...baseProps} tier="FREE" />);
		expect(screen.getByText("Começar grátis")).toBeInTheDocument();
	});

	it("renders 14 dias grátis CTA for paid tier", () => {
		render(<PricingCard {...baseProps} />);
		expect(screen.getByText("14 dias grátis")).toBeInTheDocument();
	});
});
