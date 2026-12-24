import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		onClick,
		disabled,
		children,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
	),
}));

vi.mock("./MedicalRecordField", () => ({
	MedicalRecordField: ({
		label,
		value,
		onChange,
	}: {
		label: string;
		value: string;
		onChange: (v: string) => void;
		[key: string]: unknown;
	}) => (
		<div data-testid={`field-${label}`}>
			<div>{label}</div>
			<input
				type="text"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				data-testid={`input-${label}`}
			/>
		</div>
	),
}));

import type { ProntuarioInput } from "@/features/appointments";
import { ProntuarioEditForm } from "./ProntuarioEditForm";

describe("ProntuarioEditForm", () => {
	const mockForm: ProntuarioInput = {
		clinicalNotes: "Clinical notes",
		diagnosis: "Diagnosis",
		diagnosisCid: "ICD-10",
		prescription: "Prescription",
		examRequests: "Exams",
		treatmentPlan: "Treatment plan",
		followUpInstructions: "Follow up",
	};

	it("renders all medical record fields", () => {
		render(
			<ProntuarioEditForm
				form={mockForm}
				isPending={false}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		expect(
			screen.getByTestId("field-Anotações clínicas / Exame físico"),
		).toBeInTheDocument();
		expect(screen.getByTestId("field-Diagnóstico")).toBeInTheDocument();
		expect(screen.getByTestId("field-CID-10")).toBeInTheDocument();
		expect(screen.getByTestId("field-Prescrição")).toBeInTheDocument();
		expect(
			screen.getByTestId("field-Solicitações de exame"),
		).toBeInTheDocument();
		expect(screen.getByTestId("field-Plano terapêutico")).toBeInTheDocument();
		expect(
			screen.getByTestId("field-Orientações e retorno"),
		).toBeInTheDocument();
	});

	it("displays form values in fields", () => {
		render(
			<ProntuarioEditForm
				form={mockForm}
				isPending={false}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByDisplayValue("Clinical notes")).toBeInTheDocument();
		expect(screen.getByDisplayValue("Diagnosis")).toBeInTheDocument();
		expect(screen.getByDisplayValue("ICD-10")).toBeInTheDocument();
	});

	it("renders save and cancel buttons", () => {
		render(
			<ProntuarioEditForm
				form={mockForm}
				isPending={false}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByRole("button", { name: /salvar/i })).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /cancelar/i }),
		).toBeInTheDocument();
	});

	it("disables save button when pending", () => {
		render(
			<ProntuarioEditForm
				form={mockForm}
				isPending={true}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		const saveButton = screen.getByRole("button", { name: /salvando/i });
		expect(saveButton).toBeDisabled();
	});

	it("shows loading text when pending", () => {
		render(
			<ProntuarioEditForm
				form={mockForm}
				isPending={true}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Salvando...")).toBeInTheDocument();
	});

	it("calls onChange when field value changes", async () => {
		const onChange = vi.fn();
		render(
			<ProntuarioEditForm
				form={mockForm}
				isPending={false}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={onChange}
			/>,
		);
		const clinicalNotesInput = screen.getByTestId(
			"input-Anotações clínicas / Exame físico",
		);
		await userEvent.type(clinicalNotesInput, "X");
		expect(onChange).toHaveBeenCalled();
		expect(onChange).toHaveBeenCalledWith("clinicalNotes", expect.any(String));
	});

	it("calls onSave when save button clicked", async () => {
		const onSave = vi.fn();
		render(
			<ProntuarioEditForm
				form={mockForm}
				isPending={false}
				onSave={onSave}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		const saveButton = screen.getByRole("button", { name: /salvar/i });
		await userEvent.click(saveButton);
		expect(onSave).toHaveBeenCalled();
	});

	it("calls onCancel when cancel button clicked", async () => {
		const onCancel = vi.fn();
		render(
			<ProntuarioEditForm
				form={mockForm}
				isPending={false}
				onSave={vi.fn()}
				onCancel={onCancel}
				onChange={vi.fn()}
			/>,
		);
		const cancelButton = screen.getByRole("button", { name: /cancelar/i });
		await userEvent.click(cancelButton);
		expect(onCancel).toHaveBeenCalled();
	});

	it("renders empty string for null field values", () => {
		const formWithNulls: ProntuarioInput = {
			clinicalNotes: null,
			diagnosis: null,
			diagnosisCid: null,
			prescription: null,
			examRequests: null,
			treatmentPlan: null,
			followUpInstructions: null,
		};
		render(
			<ProntuarioEditForm
				form={formWithNulls}
				isPending={false}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		const inputs = screen.getAllByRole("textbox", { hidden: true });
		inputs.forEach((input) => {
			expect((input as HTMLInputElement).value).toBe("");
		});
	});
});
