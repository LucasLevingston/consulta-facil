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
	}) => render({ field: { onChange: vi.fn(), value: null } }),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => <div data-testid="form-message" />,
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

vi.mock("@/utils/constants/blood-type-labels", () => ({
	BLOOD_TYPE_LABELS: {
		O: "O",
		A: "A",
		B: "B",
		AB: "AB",
	},
}));

import type { UpdateMedicalRecordInput } from "@/features/patients";
import { BloodTypeSelect } from "./BloodTypeSelect";

function Wrapper() {
	const { control } = useForm<UpdateMedicalRecordInput>({
		defaultValues: { bloodType: null },
	});
	return <BloodTypeSelect control={control} />;
}

describe("BloodTypeSelect", () => {
	it("renders form label 'Tipo sanguíneo'", () => {
		render(<Wrapper />);
		expect(screen.getByText("Tipo sanguíneo")).toBeInTheDocument();
	});

	it("renders select trigger with placeholder", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("select-trigger")).toBeInTheDocument();
		expect(screen.getByText("Selecione")).toBeInTheDocument();
	});

	it("renders 'Não informado' option", () => {
		render(<Wrapper />);
		expect(screen.getByText("Não informado")).toBeInTheDocument();
	});

	it("renders blood type options from constants", () => {
		render(<Wrapper />);
		expect(screen.getByText("O")).toBeInTheDocument();
		expect(screen.getByText("A")).toBeInTheDocument();
		expect(screen.getByText("B")).toBeInTheDocument();
		expect(screen.getByText("AB")).toBeInTheDocument();
	});

	it("renders form message element", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("form-message")).toBeInTheDocument();
	});
});
