import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProfessionalStep } from "./ProfessionalStep";

vi.mock("./ProfessionalFormField", () => ({
	ProfessionalFormField: () => (
		<div data-testid="professional-form-field">Professional Field</div>
	),
}));

vi.mock("./SelectedProfessionalCard", () => ({
	SelectedProfessionalCard: () => (
		<div data-testid="selected-professional-card">Selected Card</div>
	),
}));

describe("ProfessionalStep", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	const mockHook = {
		form: {
			control: {},
			setValue: vi.fn(),
		},
		professionals: [
			{
				id: "prof-1",
				name: "Dr. Silva",
				specialty: "Cardiologia",
			},
			{
				id: "prof-2",
				name: "Dr. Santos",
				specialty: "Neurologia",
			},
		],
		professionalsLoading: false,
		professionalIdParam: null,
		selectedProfessional: null,
		setSelectedTime: vi.fn(),
		setSelectedServiceId: vi.fn(),
	};

	it("renders step number indicator", () => {
		render(<ProfessionalStep hook={mockHook} />);
		expect(screen.getByText("1")).toBeInTheDocument();
	});

	it("renders step title", () => {
		render(<ProfessionalStep hook={mockHook} />);
		expect(screen.getByText("Escolha o profissional")).toBeInTheDocument();
	});

	it("renders professional form field", () => {
		render(<ProfessionalStep hook={mockHook} />);
		expect(screen.getByTestId("professional-form-field")).toBeInTheDocument();
	});

	it("renders selected professional card when professional is selected", () => {
		const hookWithSelected = {
			...mockHook,
			selectedProfessional: { id: "prof-1", name: "Dr. Silva" },
		};

		render(<ProfessionalStep hook={hookWithSelected} />);
		expect(
			screen.getByTestId("selected-professional-card"),
		).toBeInTheDocument();
	});

	it("does not render selected professional card when no professional selected", () => {
		render(<ProfessionalStep hook={mockHook} />);
		expect(
			screen.queryByTestId("selected-professional-card"),
		).not.toBeInTheDocument();
	});

	it("accepts and uses initialSpecialtyFilter prop", () => {
		render(
			<ProfessionalStep hook={mockHook} initialSpecialtyFilter="Cardiologia" />,
		);
		expect(screen.getByTestId("professional-form-field")).toBeInTheDocument();
	});

	it("renders without initialSpecialtyFilter prop", () => {
		render(<ProfessionalStep hook={mockHook} />);
		expect(screen.getByTestId("professional-form-field")).toBeInTheDocument();
	});
});
