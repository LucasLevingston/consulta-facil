import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import type { z } from "zod";

import type { PatientFormValidation } from "./FormValidation";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		label,
		name,
		_fieldType,
		_placeholder,
	}: {
		label: string;
		name: string;
		_fieldType: string;
		_placeholder?: string;
	}) => (
		<div data-testid={`field-${name}`}>
			<label htmlFor={name}>{label}</label>
		</div>
	),
	FormFieldType: {
		INPUT: "INPUT",
		EMAIL: "EMAIL",
		SELECT: "SELECT",
	},
}));

vi.mock("@/components/FileUploader", () => ({
	FileUploader: () => <input data-testid="file-uploader" type="file" />,
}));

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (props: {
			field: { value: unknown; onChange: unknown };
		}) => React.ReactNode;
	}) =>
		render({
			field: { value: undefined, onChange: vi.fn() },
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<label htmlFor="profile-upload">{children}</label>
	),
}));

vi.mock("@/utils/constants/gender-options", () => ({
	GenderOptions: [
		{ value: "MALE", label: "Masculino" },
		{ value: "FEMALE", label: "Feminino" },
		{ value: "OTHER", label: "Outro" },
	],
}));

import { PatientPersonalTopColumns } from "./PatientPersonalTopColumns";

function TestWrapper() {
	const form = useForm<z.infer<typeof PatientFormValidation>>({
		defaultValues: {
			name: "",
			email: "",
			phone: "",
			gender: "" as "MALE" | "FEMALE" | "OTHER",
			imageProfile: undefined,
		},
	});

	return <PatientPersonalTopColumns form={form} />;
}

describe("PatientPersonalTopColumns", () => {
	it("renders the component with two columns", () => {
		render(<TestWrapper />);
		expect(screen.getByTestId("field-name")).toBeInTheDocument();
		expect(screen.getByTestId("field-email")).toBeInTheDocument();
	});

	it("renders name field with correct label", () => {
		render(<TestWrapper />);
		expect(screen.getByText("Nome completo")).toBeInTheDocument();
	});

	it("renders email field with correct label", () => {
		render(<TestWrapper />);
		expect(screen.getByText("Endereço de E-mail")).toBeInTheDocument();
	});

	it("renders phone field with correct label", () => {
		render(<TestWrapper />);
		expect(screen.getByText("Número de Telefone")).toBeInTheDocument();
	});

	it("renders gender select and file uploader in second column", () => {
		render(<TestWrapper />);
		expect(screen.getByText("Gênero")).toBeInTheDocument();
		expect(screen.getByText("Foto de perfil")).toBeInTheDocument();
	});
});
