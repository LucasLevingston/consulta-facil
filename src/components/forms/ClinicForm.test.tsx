import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ClinicForm/ClinicForm", () => ({
	ClinicForm: () => <div data-testid="clinic-form">Clinic Form</div>,
}));

import { ClinicForm } from "./ClinicForm";

describe("ClinicForm barrel export", () => {
	it("exports ClinicForm component", () => {
		render(<ClinicForm />);

		expect(screen.getByTestId("clinic-form")).toBeInTheDocument();
	});

	it("renders without props", () => {
		const { container } = render(<ClinicForm />);

		expect(container.firstChild).toBeInTheDocument();
	});

	it("component is a valid React component", () => {
		expect(ClinicForm).toBeDefined();
		expect(typeof ClinicForm).toBe("function");
	});

	it("renders correctly when mounted", () => {
		render(<ClinicForm />);

		const element = screen.getByTestId("clinic-form");
		expect(element).toHaveTextContent("Clinic Form");
	});

	it("accepts clinic prop and renders", () => {
		render(<ClinicForm clinic={undefined} />);

		expect(screen.getByTestId("clinic-form")).toBeInTheDocument();
	});

	it("component is callable and returns JSX", () => {
		const result = ClinicForm({ clinic: undefined });

		expect(result).toBeDefined();
		expect(result.type).toBeDefined();
	});
});
