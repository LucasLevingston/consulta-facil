import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClinicPriceBreakdown } from "./ClinicPriceBreakdown";

describe("ClinicPriceBreakdown", () => {
	it("renders price composition heading", () => {
		render(<ClinicPriceBreakdown extraProfessionals={0} calcPrice={100} />);
		expect(screen.getByText("Composição do preço:")).toBeInTheDocument();
	});

	it("renders total price", () => {
		render(<ClinicPriceBreakdown extraProfessionals={0} calcPrice={199.9} />);
		expect(screen.getByText(/Total:/i)).toBeInTheDocument();
		expect(screen.getByText(/199,90/)).toBeInTheDocument();
	});

	it("renders extra professional rows when extraProfessionals > 0", () => {
		const { container } = render(
			<ClinicPriceBreakdown extraProfessionals={2} calcPrice={300} />,
		);
		expect(container.textContent).toMatch(/\+20%/);
	});

	it("does not render extra rows when extraProfessionals is 0", () => {
		const { container } = render(
			<ClinicPriceBreakdown extraProfessionals={0} calcPrice={100} />,
		);
		expect(container.textContent).not.toMatch(/\+20%/);
	});
});
