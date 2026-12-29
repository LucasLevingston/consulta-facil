import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PricingCard } from "./PricingCard";

const baseProps = {
	name: "Pro",
	monthlyPrice: 9900,
	features: ["Feature A", "Feature B"],
};

describe("PricingCard", () => {
	it("renders plan name, price and features", () => {
		render(<PricingCard {...baseProps} />);
		expect(screen.getByText("Pro")).toBeInTheDocument();
		expect(screen.getByText("9900,00")).toBeInTheDocument();
		expect(screen.getByText("Feature A")).toBeInTheDocument();
		expect(screen.getByText("Feature B")).toBeInTheDocument();
	});

	it("renders Grátis and its CTA for a zero price", () => {
		render(<PricingCard {...baseProps} monthlyPrice={0} />);
		expect(screen.getByText("Grátis")).toBeInTheDocument();
		expect(screen.getByText("Começar grátis")).toBeInTheDocument();
	});

	it("renders Mais popular badge when isPopular", () => {
		render(<PricingCard {...baseProps} isPopular={true} />);
		expect(screen.getByText("Mais popular")).toBeInTheDocument();
	});

	it("renders 14 dias grátis CTA for a paid plan", () => {
		render(<PricingCard {...baseProps} />);
		expect(screen.getByText("14 dias grátis")).toBeInTheDocument();
	});
});
