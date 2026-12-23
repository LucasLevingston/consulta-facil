import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PatientDetailInfoRow } from "./PatientDetailInfoRow";

function MockIcon() {
	return <svg data-testid="icon" />;
}

describe("PatientDetailInfoRow", () => {
	it("renders label and value", () => {
		render(
			<PatientDetailInfoRow icon={MockIcon} label="Email" value="a@b.com" />,
		);
		expect(screen.getByText("Email")).toBeInTheDocument();
		expect(screen.getByText("a@b.com")).toBeInTheDocument();
	});

	it("renders icon", () => {
		render(
			<PatientDetailInfoRow icon={MockIcon} label="Email" value="a@b.com" />,
		);
		expect(screen.getByTestId("icon")).toBeInTheDocument();
	});

	it("renders nothing when value is null", () => {
		const { container } = render(
			<PatientDetailInfoRow icon={MockIcon} label="Email" value={null} />,
		);
		expect(container.firstChild).toBeNull();
	});

	it("renders nothing when value is undefined", () => {
		const { container } = render(
			<PatientDetailInfoRow icon={MockIcon} label="Email" />,
		);
		expect(container.firstChild).toBeNull();
	});
});
