import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProfessionalInfoRow } from "./ProfessionalInfoRow";

function MockIcon() {
	return <svg data-testid="icon" />;
}

describe("ProfessionalInfoRow", () => {
	it("renders label and value", () => {
		render(
			<ProfessionalInfoRow icon={MockIcon} label="CRM" value="12345-SP" />,
		);
		expect(screen.getByText("CRM")).toBeInTheDocument();
		expect(screen.getByText("12345-SP")).toBeInTheDocument();
	});

	it("renders icon component", () => {
		render(
			<ProfessionalInfoRow icon={MockIcon} label="CRM" value="12345-SP" />,
		);
		expect(screen.getByTestId("icon")).toBeInTheDocument();
	});
});
