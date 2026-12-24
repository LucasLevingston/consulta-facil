import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/input", () => ({
	Input: ({
		placeholder,
		...props
	}: {
		placeholder?: string;
		[key: string]: unknown;
	}) => <input placeholder={placeholder} {...props} type="text" />,
}));

vi.mock("@/components/ui/label", () => ({
	Label: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({
		children,
		onValueChange: _onValueChange,
	}: {
		children: React.ReactNode;
		onValueChange?: (v: string) => void;
	}) => <div data-testid="select">{children}</div>,
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select-content">{children}</div>
	),
	SelectItem: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => (
		<div data-testid={`patient-${value}`} data-value={value}>
			{children}
		</div>
	),
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<button type="button" data-testid="select-trigger">
			{children}
		</button>
	),
	SelectValue: ({ placeholder }: { placeholder?: string }) => (
		<div data-testid="select-value">{placeholder}</div>
	),
}));

import type { CreateProcedureRequestInput } from "@/features/procedure-requests";
import { CreateProcedureRequestPatientField } from "./CreateProcedureRequestPatientField";

function Wrapper({
	patients,
}: {
	patients: Array<{ id: string; name: string }>;
}) {
	const form = useForm<CreateProcedureRequestInput>({
		defaultValues: { patientId: "" },
	});
	return <CreateProcedureRequestPatientField form={form} patients={patients} />;
}

describe("CreateProcedureRequestPatientField", () => {
	it("renders label 'Paciente *'", () => {
		render(<Wrapper patients={[{ id: "p1", name: "João" }]} />);
		expect(screen.getByText("Paciente *")).toBeInTheDocument();
	});

	it("renders select when patients list is not empty", () => {
		render(<Wrapper patients={[{ id: "p1", name: "João" }]} />);
		expect(screen.getByTestId("select")).toBeInTheDocument();
	});

	it("renders patient options in select", () => {
		render(
			<Wrapper
				patients={[
					{ id: "p1", name: "João Silva" },
					{ id: "p2", name: "Maria Santos" },
				]}
			/>,
		);
		expect(screen.getByText("João Silva")).toBeInTheDocument();
		expect(screen.getByText("Maria Santos")).toBeInTheDocument();
	});

	it("renders input field when patients list is empty", () => {
		render(<Wrapper patients={[]} />);
		const input = screen.getByPlaceholderText("ID do paciente");
		expect(input).toBeInTheDocument();
	});

	it("renders select trigger with placeholder text", () => {
		render(<Wrapper patients={[{ id: "p1", name: "João" }]} />);
		expect(screen.getByText("Selecione um paciente")).toBeInTheDocument();
	});
});
