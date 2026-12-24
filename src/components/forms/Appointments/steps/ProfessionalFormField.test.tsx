import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormField: ({
		render,
	}: {
		render: (props: {
			field: {
				value: string;
				onChange: (v: string) => void;
			};
		}) => React.ReactNode;
	}) =>
		render({
			field: {
				value: "prof-1",
				onChange: vi.fn(),
			},
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

vi.mock("@/components/ui/popover", () => ({
	Popover: ({
		children,
		open,
		_onOpenChange,
	}: {
		children: React.ReactNode;
		open: boolean;
		onOpenChange: (v: boolean) => void;
	}) => (
		<section data-testid="popover" data-open={open}>
			{children}
		</section>
	),
	PopoverTrigger: ({
		children,
		_asChild,
	}: {
		children: React.ReactNode;
		asChild?: boolean;
	}) => <div data-testid="popover-trigger">{children}</div>,
	PopoverContent: ({
		children,
		className,
		align,
	}: {
		children: React.ReactNode;
		className?: string;
		align?: string;
	}) => (
		<div data-testid="popover-content" data-align={align} className={className}>
			{children}
		</div>
	),
}));

vi.mock("@/components/ui/command", () => ({
	Command: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="command">{children}</div>
	),
	CommandInput: ({ placeholder }: { placeholder: string }) => (
		<input data-testid="command-input" placeholder={placeholder} />
	),
	CommandList: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="command-list">{children}</div>
	),
	CommandEmpty: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="command-empty">{children}</div>
	),
	CommandGroup: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="command-group">{children}</div>
	),
}));

vi.mock("./ProfessionalComboboxTrigger", () => ({
	ProfessionalComboboxTrigger: ({
		_selected,
		open,
		disabled,
		hasValue,
	}: {
		selected: unknown;
		open: boolean;
		disabled: boolean;
		hasValue: boolean;
	}) => (
		<button
			data-testid="combobox-trigger"
			disabled={disabled}
			data-open={open}
			data-has-value={hasValue}
			type="button"
		>
			Selecionar profissional
		</button>
	),
}));

vi.mock("./ProfessionalOption", () => ({
	ProfessionalOption: ({
		professional,
		isSelected,
		onSelect,
	}: {
		professional: { id: string; name: string };
		isSelected: boolean;
		onSelect: () => void;
	}) => (
		<button
			type="button"
			data-testid={`professional-option-${professional.id}`}
			data-selected={isSelected}
			onClick={onSelect}
		>
			{professional.name}
		</button>
	),
}));

import type { Control } from "react-hook-form";
import { ProfessionalFormField } from "./ProfessionalFormField";

// biome-ignore lint/suspicious/noExplicitAny: test mock
type MockControl = Control<any>;

describe("ProfessionalFormField", () => {
	const mockControl = {} as MockControl;
	const mockOnProfessionalSelect = vi.fn();
	const professionals = [
		{ id: "prof-1", name: "Dr. Silva", specialization: "Cardiology" },
		{ id: "prof-2", name: "Dr. Santos", specialization: "Orthopedics" },
	];

	it("renders combobox trigger button", () => {
		render(
			<ProfessionalFormField
				control={mockControl}
				professionals={professionals}
				professionalsLoading={false}
				professionalIdParam={undefined}
				selectedProfessional={null}
				onProfessionalSelect={mockOnProfessionalSelect}
			/>,
		);
		expect(screen.getByTestId("combobox-trigger")).toBeInTheDocument();
	});

	it("renders popover with command elements", () => {
		render(
			<ProfessionalFormField
				control={mockControl}
				professionals={professionals}
				professionalsLoading={false}
				professionalIdParam={undefined}
				selectedProfessional={null}
				onProfessionalSelect={mockOnProfessionalSelect}
			/>,
		);
		expect(screen.getByTestId("command")).toBeInTheDocument();
		expect(screen.getByTestId("command-input")).toBeInTheDocument();
		expect(screen.getByTestId("command-list")).toBeInTheDocument();
	});

	it("renders search placeholder text", () => {
		render(
			<ProfessionalFormField
				control={mockControl}
				professionals={professionals}
				professionalsLoading={false}
				professionalIdParam={undefined}
				selectedProfessional={null}
				onProfessionalSelect={mockOnProfessionalSelect}
			/>,
		);
		expect(
			screen.getByPlaceholderText(/Pesquisar por nome ou especialidade/i),
		).toBeInTheDocument();
	});

	it("renders professional options", () => {
		render(
			<ProfessionalFormField
				control={mockControl}
				professionals={professionals}
				professionalsLoading={false}
				professionalIdParam={undefined}
				selectedProfessional={null}
				onProfessionalSelect={mockOnProfessionalSelect}
			/>,
		);
		expect(
			screen.getByTestId("professional-option-prof-1"),
		).toBeInTheDocument();
		expect(
			screen.getByTestId("professional-option-prof-2"),
		).toBeInTheDocument();
	});

	it("displays professional names in options", () => {
		render(
			<ProfessionalFormField
				control={mockControl}
				professionals={professionals}
				professionalsLoading={false}
				professionalIdParam={undefined}
				selectedProfessional={null}
				onProfessionalSelect={mockOnProfessionalSelect}
			/>,
		);
		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
		expect(screen.getByText("Dr. Santos")).toBeInTheDocument();
	});

	it("disables trigger button when professionals are loading", () => {
		render(
			<ProfessionalFormField
				control={mockControl}
				professionals={[]}
				professionalsLoading={true}
				professionalIdParam={undefined}
				selectedProfessional={null}
				onProfessionalSelect={mockOnProfessionalSelect}
			/>,
		);
		expect(screen.getByTestId("combobox-trigger")).toBeDisabled();
	});

	it("shows loading message when professionals are loading", () => {
		render(
			<ProfessionalFormField
				control={mockControl}
				professionals={[]}
				professionalsLoading={true}
				professionalIdParam={undefined}
				selectedProfessional={null}
				onProfessionalSelect={mockOnProfessionalSelect}
			/>,
		);
		expect(screen.getByText("Carregando...")).toBeInTheDocument();
	});

	it("shows no results message when no professionals found", () => {
		render(
			<ProfessionalFormField
				control={mockControl}
				professionals={[]}
				professionalsLoading={false}
				professionalIdParam={undefined}
				selectedProfessional={null}
				onProfessionalSelect={mockOnProfessionalSelect}
			/>,
		);
		expect(
			screen.getByText("Nenhum profissional encontrado."),
		).toBeInTheDocument();
	});
});
