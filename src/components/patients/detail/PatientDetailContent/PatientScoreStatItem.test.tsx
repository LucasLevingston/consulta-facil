import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PatientScoreStatItem } from "./PatientScoreStatItem";

describe("PatientScoreStatItem", () => {
	it("renders label, value and subtitle", () => {
		render(
			<PatientScoreStatItem
				iconBg="bg-blue-100"
				icon={<span>icon</span>}
				label="Consultas"
				value="12"
				subtitle="nos últimos 6 meses"
			/>,
		);
		expect(screen.getByText("Consultas")).toBeInTheDocument();
		expect(screen.getByText("12")).toBeInTheDocument();
		expect(screen.getByText("nos últimos 6 meses")).toBeInTheDocument();
	});

	it("renders icon slot", () => {
		render(
			<PatientScoreStatItem
				iconBg="bg-green-100"
				icon={<span data-testid="my-icon">★</span>}
				label="Label"
				value="5"
				subtitle="sub"
			/>,
		);
		expect(screen.getByTestId("my-icon")).toBeInTheDocument();
	});
});
