import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RatingDistributionCard } from "./RatingDistributionCard";

describe("RatingDistributionCard with incomplete data", () => {
	it("does not throw when distribution is missing", () => {
		render(
			<RatingDistributionCard
				ratings={
					{
						averageRating: 4,
						totalRatings: 3,
						distribution: undefined,
					} as never
				}
			/>,
		);
		expect(screen.getByText(/3 avaliações/)).toBeInTheDocument();
	});

	it("does not throw when the ratings payload is null", () => {
		render(<RatingDistributionCard ratings={null as never} />);
		expect(screen.getByText("Nenhuma avaliação ainda.")).toBeInTheDocument();
	});
});
