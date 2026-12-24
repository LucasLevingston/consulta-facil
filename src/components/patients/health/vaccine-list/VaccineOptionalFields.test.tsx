import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (arg: {
			field: { value: string | null; onChange: () => void };
		}) => React.ReactNode;
	}) =>
		render({
			field: { value: "", onChange: () => {} },
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		placeholder,
		type,
		...props
	}: {
		placeholder?: string;
		type?: string;
		[key: string]: unknown;
	}) => (
		<input
			data-testid={`input-${type || "text"}`}
			placeholder={placeholder}
			type={type}
			{...props}
		/>
	),
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: ({
		placeholder,
		...props
	}: {
		placeholder?: string;
		[key: string]: unknown;
	}) => (
		<textarea data-testid="textarea" placeholder={placeholder} {...props} />
	),
}));

import { vi } from "vitest";
import type { PatientVaccineInput } from "@/features/patients";
import { VaccineOptionalFields } from "./VaccineOptionalFields";

function FormWrapper() {
	const form = useForm<PatientVaccineInput>({
		defaultValues: {
			name: "",
			doseNumber: null,
			administeredAt: null,
			notes: null,
		},
	});

	return <VaccineOptionalFields form={form} />;
}

describe("VaccineOptionalFields", () => {
	it("renders Dose label", () => {
		render(<FormWrapper />);
		expect(screen.getByText("Dose (opcional)")).toBeInTheDocument();
	});

	it("renders Dose input with placeholder", () => {
		render(<FormWrapper />);
		expect(screen.getByTestId("input-text")).toHaveAttribute(
			"placeholder",
			"1ª dose, reforço...",
		);
	});

	it("renders Date (opcional) label", () => {
		render(<FormWrapper />);
		expect(screen.getByText("Data (opcional)")).toBeInTheDocument();
	});

	it("renders date input with type='date'", () => {
		render(<FormWrapper />);
		expect(screen.getByTestId("input-date")).toHaveAttribute("type", "date");
	});

	it("renders Observações label and textarea", () => {
		render(<FormWrapper />);
		expect(screen.getByText("Observações (opcional)")).toBeInTheDocument();
		expect(screen.getByTestId("textarea")).toHaveAttribute(
			"placeholder",
			"Reações, local de aplicação...",
		);
	});
});
