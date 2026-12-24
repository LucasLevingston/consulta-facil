import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FREE_CONSULTS_PER_PROFESSIONAL } from "@/utils/constants/free-consults-per-professional";
import { FREE_PROFESSIONALS } from "@/utils/constants/free-professionals";
import { ClinicFreemiumInfo } from "./ClinicFreemiumInfo";

describe("ClinicFreemiumInfo", () => {
	it("renders profissionais grátis label", () => {
		render(<ClinicFreemiumInfo />);
		expect(
			screen.getByText(`${FREE_PROFESSIONALS} profissionais grátis`),
		).toBeInTheDocument();
	});

	it("renders consultas por profissional label", () => {
		render(<ClinicFreemiumInfo />);
		expect(
			screen.getByText(
				`${FREE_CONSULTS_PER_PROFESSIONAL} consultas por profissional`,
			),
		).toBeInTheDocument();
	});

	it("renders +20% por profissional extra", () => {
		render(<ClinicFreemiumInfo />);
		expect(screen.getByText("+20% por profissional extra")).toBeInTheDocument();
	});

	it("renders 3 cards total", () => {
		const { container } = render(<ClinicFreemiumInfo />);
		const cards = container.querySelectorAll(
			'[class*="border"][class*="rounded"]',
		);
		expect(cards.length).toBeGreaterThanOrEqual(3);
	});
});
