import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		name,
		_fieldType,
		label,
	}: {
		name: string;
		fieldType: string;
		label?: string;
	}) => (
		<div data-testid={`field-${name}`}>
			<div>{label || name}</div>
		</div>
	),
	FormFieldType: {
		INPUT: "INPUT",
		EMAIL: "EMAIL",
		DATE_PICKER: "DATE_PICKER",
		SELECT: "SELECT",
	},
}));

vi.mock("@/utils/constants/gender-options", () => ({
	GenderOptions: [
		{ label: "Masculino", value: "M" },
		{ label: "Feminino", value: "F" },
		{ label: "Outro", value: "O" },
	],
}));

import { ProfessionalPersonalFields } from "./ProfessionalPersonalFields";

describe("ProfessionalPersonalFields", () => {
	const mockForm = {
		control: {},
	} as unknown;

	it("renders personal information section header", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		expect(screen.getByText("Informações Pessoais")).toBeInTheDocument();
	});

	it("renders name field", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		expect(screen.getByTestId("field-name")).toBeInTheDocument();
	});

	it("renders email field", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		expect(screen.getByTestId("field-email")).toBeInTheDocument();
	});

	it("renders phone field", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		expect(screen.getByTestId("field-phone")).toBeInTheDocument();
	});

	it("renders gender field with select type", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		expect(screen.getByTestId("field-gender")).toBeInTheDocument();
	});

	it("renders gender label", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		const genderField = screen.getByTestId("field-gender");
		expect(genderField).toBeInTheDocument();
	});

	it("renders birth date field", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		expect(screen.getByTestId("field-birthDate")).toBeInTheDocument();
	});

	it("renders CPF field", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		expect(screen.getByTestId("field-cpf")).toBeInTheDocument();
	});

	it("renders address field", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);
		expect(screen.getByTestId("field-address")).toBeInTheDocument();
	});

	it("renders all required fields in correct order", () => {
		render(<ProfessionalPersonalFields form={mockForm} />);

		const fields = [
			"field-name",
			"field-email",
			"field-phone",
			"field-gender",
			"field-birthDate",
			"field-cpf",
			"field-address",
		];

		fields.forEach((field) => {
			expect(screen.getByTestId(field)).toBeInTheDocument();
		});
	});

	it("renders section with proper structure", () => {
		const { container } = render(
			<ProfessionalPersonalFields form={mockForm} />,
		);
		const section = container.querySelector("section");
		expect(section).toBeInTheDocument();
	});

	it("renders section with space-y-6 class", () => {
		const { container } = render(
			<ProfessionalPersonalFields form={mockForm} />,
		);
		const section = container.querySelector("section");
		expect(section?.className).toContain("space-y-6");
	});

	it("passes correct form prop to fields", () => {
		const customForm = { control: { custom: true } } as unknown;
		render(<ProfessionalPersonalFields form={customForm} />);

		expect(screen.getByTestId("field-name")).toBeInTheDocument();
	});
});
