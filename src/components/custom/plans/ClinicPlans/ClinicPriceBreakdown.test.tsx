import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BASE_PRICE } from "@/utils/constants/base-price";
import { FREE_PROFESSIONALS } from "@/utils/constants/free-professionals";
import { ClinicPriceBreakdown } from "./ClinicPriceBreakdown";

describe("ClinicPriceBreakdown", () => {
	it("renders Composição do preço heading", () => {
		render(
			<ClinicPriceBreakdown extraProfessionals={0} calcPrice={BASE_PRICE} />,
		);
		expect(screen.getByText("Composição do preço:")).toBeInTheDocument();
	});

	it("renders base price line with FREE_PROFESSIONALS and BASE_PRICE", () => {
		render(
			<ClinicPriceBreakdown extraProfessionals={0} calcPrice={BASE_PRICE} />,
		);
		const basePrice = BASE_PRICE.toLocaleString("pt-BR", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		});
		expect(
			screen.getByText(
				`Base (${FREE_PROFESSIONALS} profissionais): R$ ${basePrice}`,
			),
		).toBeInTheDocument();
	});

	it("renders Total with formatted calcPrice", () => {
		render(<ClinicPriceBreakdown extraProfessionals={0} calcPrice={840} />);
		expect(screen.getByText("Total: R$ 840,00/mês")).toBeInTheDocument();
	});

	it("renders extra professional lines when extraProfessionals > 0", () => {
		render(
			<ClinicPriceBreakdown
				extraProfessionals={1}
				calcPrice={BASE_PRICE * 1.2}
			/>,
		);
		expect(screen.getByText(/\+20%/)).toBeInTheDocument();
	});
});
