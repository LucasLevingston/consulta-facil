import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RatingDistributionCard } from "./RatingDistributionCard";

describe("RatingDistributionCard", () => {
	it("renders empty state when totalRatings is 0", () => {
		render(
			<RatingDistributionCard
				ratings={{ totalRatings: 0, averageRating: null, distribution: {} }}
			/>,
		);
		expect(screen.getByText("Nenhuma avaliação ainda.")).toBeInTheDocument();
	});

	it("renders average rating", () => {
		render(
			<RatingDistributionCard
				ratings={{
					totalRatings: 10,
					averageRating: 4.5,
					distribution: { "5": 8, "4": 2 },
				}}
			/>,
		);
		expect(screen.getByText("4,5")).toBeInTheDocument();
	});

	it("renders total ratings count", () => {
		render(
			<RatingDistributionCard
				ratings={{
					totalRatings: 10,
					averageRating: 4.5,
					distribution: { "5": 8 },
				}}
			/>,
		);
		expect(screen.getByText(/10.*avaliações/)).toBeInTheDocument();
	});

	it("renders singular avaliação for 1 rating", () => {
		render(
			<RatingDistributionCard
				ratings={{
					totalRatings: 1,
					averageRating: 5,
					distribution: { "5": 1 },
				}}
			/>,
		);
		expect(screen.getByText(/1.*avaliação/)).toBeInTheDocument();
	});
});
