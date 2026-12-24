import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (props: {
			field: { onChange: (v: unknown) => void; value: unknown };
		}) => React.ReactNode;
	}) => render({ field: { onChange: vi.fn(), value: "bachelor" } }),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => <div data-testid="form-message" />,
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select">{children}</div>
	),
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
		<div data-testid={`select-item-${value}`} data-value={value}>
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

vi.mock("@/features/professionals", () => ({
	degreeTypeOptions: [
		{ value: "high_school", label: "Ensino Médio" },
		{ value: "bachelor", label: "Bacharelado" },
		{ value: "master", label: "Mestrado" },
		{ value: "doctorate", label: "Doutorado" },
	],
}));

import type { ProfessionalEducationInput } from "@/features/professionals";
import { EducationDegreeField } from "./EducationDegreeField";

function Wrapper() {
	const { control } = useForm<ProfessionalEducationInput>({
		defaultValues: { degree: "bachelor" },
	});
	return <EducationDegreeField control={control} />;
}

describe("EducationDegreeField", () => {
	it("renders form label 'Grau'", () => {
		render(<Wrapper />);
		expect(screen.getByText("Grau")).toBeInTheDocument();
	});

	it("renders select trigger", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("select-trigger")).toBeInTheDocument();
	});

	it("renders degree options from constants", () => {
		render(<Wrapper />);
		expect(screen.getByText("Ensino Médio")).toBeInTheDocument();
		expect(screen.getByText("Bacharelado")).toBeInTheDocument();
		expect(screen.getByText("Mestrado")).toBeInTheDocument();
		expect(screen.getByText("Doutorado")).toBeInTheDocument();
	});

	it("renders form message element", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("form-message")).toBeInTheDocument();
	});

	it("renders select with placeholder text", () => {
		render(<Wrapper />);
		expect(screen.getByText("Selecione")).toBeInTheDocument();
	});
});
