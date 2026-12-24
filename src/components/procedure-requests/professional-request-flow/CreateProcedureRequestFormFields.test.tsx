import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CreateProcedureRequestInput } from "@/features/procedure-requests";
import { CreateProcedureRequestFormFields } from "./CreateProcedureRequestFormFields";

vi.mock("@/components/ui/button", () => ({
	Button: (props: Record<string, unknown>) => (
		<button
			type={props.type as string}
			disabled={props.disabled as boolean}
			onClick={props.onClick as (() => void) | undefined}
		>
			{props.children}
		</button>
	),
}));

vi.mock("@/components/ui/label", () => ({
	Label: (props: Record<string, unknown>) => (
		<label htmlFor={props.htmlFor as string}>{props.children}</label>
	),
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: Record<string, unknown>) => <div>{children}</div>,
	SelectContent: ({ children }: Record<string, unknown>) => (
		<div>{children}</div>
	),
	SelectItem: (props: Record<string, unknown>) => (
		<button type="button" onClick={() => {}} data-value={props.value}>
			{props.children}
		</button>
	),
	SelectTrigger: ({ children }: Record<string, unknown>) => (
		<button type="button">{children}</button>
	),
	SelectValue: (props: Record<string, unknown>) => (
		<span>{props.placeholder as string}</span>
	),
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: (props: Record<string, unknown>) => (
		<textarea
			placeholder={props.placeholder as string}
			rows={props.rows as number}
		/>
	),
}));

vi.mock("./CreateProcedureRequestPatientField", () => ({
	CreateProcedureRequestPatientField: () => <div>Patient Field</div>,
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value.toFixed(2)}`,
}));

function WrapperComponent({
	services,
	patients,
	onClose,
	onSubmit,
}: Record<string, unknown>) {
	const form = useForm<CreateProcedureRequestInput>({
		defaultValues: {
			serviceId: "",
			patientId: "",
			notes: "",
		},
	});

	return (
		<CreateProcedureRequestFormFields
			form={form}
			services={services as Array<{ id: string; name: string; price: number }>}
			patients={patients as Array<{ id: string; name: string }>}
			isPending={false}
			onClose={onClose as () => void}
			onSubmit={onSubmit as (e: React.FormEvent) => void}
		/>
	);
}

describe("CreateProcedureRequestFormFields", () => {
	const mockServices = [
		{ id: "svc-1", name: "Serviço A", price: 100 },
		{ id: "svc-2", name: "Serviço B", price: 200 },
	];

	const mockPatients = [
		{ id: "pat-1", name: "Paciente 1" },
		{ id: "pat-2", name: "Paciente 2" },
	];

	const mockOnClose = vi.fn();
	const mockOnSubmit = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders form without crashing", () => {
		const { container } = render(
			<WrapperComponent
				services={mockServices}
				patients={mockPatients}
				onClose={mockOnClose}
				onSubmit={mockOnSubmit}
			/>,
		);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("displays service label", () => {
		render(
			<WrapperComponent
				services={mockServices}
				patients={mockPatients}
				onClose={mockOnClose}
				onSubmit={mockOnSubmit}
			/>,
		);
		const labels = screen.getAllByText(/Serviço/);
		expect(labels.length).toBeGreaterThan(0);
	});

	it("displays observations textarea", () => {
		render(
			<WrapperComponent
				services={mockServices}
				patients={mockPatients}
				onClose={mockOnClose}
				onSubmit={mockOnSubmit}
			/>,
		);
		const textarea = screen.getByPlaceholderText(
			/Instruções ou informações adicionais/,
		);
		expect(textarea).toBeInTheDocument();
	});

	it("renders create and cancel buttons", () => {
		render(
			<WrapperComponent
				services={mockServices}
				patients={mockPatients}
				onClose={mockOnClose}
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Criar solicitação/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("displays patient field component", () => {
		render(
			<WrapperComponent
				services={mockServices}
				patients={mockPatients}
				onClose={mockOnClose}
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(screen.getByText("Patient Field")).toBeInTheDocument();
	});

	it("displays required field indicator for service", () => {
		render(
			<WrapperComponent
				services={mockServices}
				patients={mockPatients}
				onClose={mockOnClose}
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(screen.getByText(/Serviço \*/)).toBeInTheDocument();
	});

	it("renders form with correct structure", () => {
		const { container } = render(
			<WrapperComponent
				services={mockServices}
				patients={mockPatients}
				onClose={mockOnClose}
				onSubmit={mockOnSubmit}
			/>,
		);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("displays observations label", () => {
		render(
			<WrapperComponent
				services={mockServices}
				patients={mockPatients}
				onClose={mockOnClose}
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(screen.getByText(/Observações/)).toBeInTheDocument();
	});
});
