import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClinicFinancialSummaryCards } from "./ClinicFinancialSummaryCards";

describe("ClinicFinancialSummaryCards", () => {
	it("renders total completed count", () => {
		render(
			<ClinicFinancialSummaryCards
				totalCompleted={42}
				totalFreeUsed={5}
				totalFreeQuota={10}
				extraProfessionals={0}
			/>,
		);
		expect(screen.getByText("42")).toBeInTheDocument();
	});

	it("renders free quota usage", () => {
		render(
			<ClinicFinancialSummaryCards
				totalCompleted={0}
				totalFreeUsed={3}
				totalFreeQuota={10}
				extraProfessionals={0}
			/>,
		);
		expect(screen.getByText("3")).toBeInTheDocument();
		expect(screen.getByText(/\/10/)).toBeInTheDocument();
	});

	it("renders remaining quota", () => {
		render(
			<ClinicFinancialSummaryCards
				totalCompleted={0}
				totalFreeUsed={3}
				totalFreeQuota={10}
				extraProfessionals={0}
			/>,
		);
		expect(screen.getByText("7 restantes")).toBeInTheDocument();
	});

	it("renders dentro do limite gratuito when no extra professionals", () => {
		render(
			<ClinicFinancialSummaryCards
				totalCompleted={0}
				totalFreeUsed={0}
				totalFreeQuota={10}
				extraProfessionals={0}
			/>,
		);
		expect(screen.getByText("dentro do limite gratuito")).toBeInTheDocument();
	});

	it("renders extra professionals percentage", () => {
		render(
			<ClinicFinancialSummaryCards
				totalCompleted={0}
				totalFreeUsed={0}
				totalFreeQuota={10}
				extraProfessionals={2}
			/>,
		);
		expect(screen.getByText(/\+40% no plano/)).toBeInTheDocument();
	});
});
