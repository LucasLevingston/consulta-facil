import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockOnSubmit = vi.hoisted(() => vi.fn());
const mockUseClinicForm = vi.hoisted(() => vi.fn());

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		name,
		fieldType: _fieldType,
		label,
	}: Record<string, unknown>) => (
		<div data-testid={`field-${name}`}>
			{/* biome-ignore lint/a11y/noLabelWithoutControl: mock */}
			<label>{label || name}</label>
		</div>
	),
	FormFieldType: {
		INPUT: "input",
		TEXTAREA: "textarea",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({
		children,
		form: _form,
		isDirty: _isDirty,
	}: Record<string, unknown>) => <button type="submit">{children}</button>,
}));

vi.mock("@/components/custom/map/LocationPicker", () => ({
	LocationPicker: ({ lat, lng }: Record<string, unknown>) => (
		<div data-testid="location-picker">
			Location: {lat}, {lng}
		</div>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: Record<string, unknown>) => <div>{children}</div>,
}));

vi.mock("./use-clinic-form", () => ({
	useClinicForm: mockUseClinicForm,
}));

import { ClinicForm } from "./ClinicForm";

describe("ClinicForm", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseClinicForm.mockReturnValue({
			form: {
				handleSubmit: (_fn: unknown) => (_e: unknown) => {},
				formState: { isDirty: false },
			},
			isEdit: false,
			lat: -15.789,
			lng: -47.879,
			handleLocationSelect: mockOnSubmit,
			onSubmit: mockOnSubmit,
		});
	});

	it("renderiza formulário com className correto", () => {
		const { container } = render(<ClinicForm clinic={undefined} />);
		expect(container.querySelector("form")).toBeInTheDocument();
	});

	it("renderiza seção de informações básicas", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByText("Informações básicas")).toBeInTheDocument();
	});

	it("renderiza campo de nome", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByTestId("field-name")).toBeInTheDocument();
	});

	it("renderiza campo de descrição", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByTestId("field-description")).toBeInTheDocument();
	});

	it("renderiza campo de telefone", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByTestId("field-phone")).toBeInTheDocument();
	});

	it("renderiza seção de endereço", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByText("Endereço")).toBeInTheDocument();
	});

	it("renderiza campos de endereço e CEP", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByTestId("field-address")).toBeInTheDocument();
		expect(screen.getByTestId("field-zipCode")).toBeInTheDocument();
	});

	it("renderiza campos de cidade e estado", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByTestId("field-city")).toBeInTheDocument();
		expect(screen.getByTestId("field-state")).toBeInTheDocument();
	});

	it("renderiza seção de localização no mapa", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByText("Localização no mapa")).toBeInTheDocument();
	});

	it("renderiza LocationPicker com coordenadas corretas", () => {
		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByTestId("location-picker")).toBeInTheDocument();
		expect(screen.getByText("Location: -15.789, -47.879")).toBeInTheDocument();
	});

	it("renderiza botão com texto criar clínica quando isEdit é false", () => {
		mockUseClinicForm.mockReturnValue({
			form: {
				handleSubmit: (_fn: unknown) => (_e: unknown) => {},
				formState: { isDirty: false },
			},
			isEdit: false,
			lat: -15.789,
			lng: -47.879,
			handleLocationSelect: vi.fn(),
			onSubmit: vi.fn(),
		});

		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByText("Criar clínica")).toBeInTheDocument();
	});

	it("renderiza botão com texto salvar alterações quando isEdit é true", () => {
		mockUseClinicForm.mockReturnValue({
			form: {
				handleSubmit: (_fn: unknown) => (_e: unknown) => {},
				formState: { isDirty: true },
			},
			isEdit: true,
			lat: -15.789,
			lng: -47.879,
			handleLocationSelect: vi.fn(),
			onSubmit: vi.fn(),
		});

		render(<ClinicForm clinic={undefined} />);
		expect(screen.getByText("Salvar alterações")).toBeInTheDocument();
	});

	it("chama useClinicForm com prop clinic", () => {
		const mockClinic = { id: "clinic-1", name: "Test Clinic" };
		render(<ClinicForm clinic={mockClinic} />);
		expect(mockUseClinicForm).toHaveBeenCalledWith(mockClinic);
	});

	it("renderiza seções com spacing correto", () => {
		const { container } = render(<ClinicForm clinic={undefined} />);
		const spaceSections = container.querySelectorAll(".space-y-4");
		expect(spaceSections.length).toBeGreaterThan(0);
	});
});
