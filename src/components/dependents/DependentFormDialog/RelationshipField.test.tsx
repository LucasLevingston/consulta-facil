import { render, screen } from "@testing-library/react";
import type { Control, FieldValues } from "react-hook-form";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import type { CreateDependentInput } from "@/lib/schemas/dependent/create-dependent.schema";
import { RelationshipField } from "./RelationshipField";

vi.mock("@/components/ui/form", () => ({
	FormField: ({
		render,
	}: {
		render: (arg: {
			field: { onChange: () => void; value: string };
		}) => React.ReactNode;
	}) =>
		render({
			field: { onChange: vi.fn(), value: "" },
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectItem: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => <div data-value={value}>{children}</div>,
	SelectValue: ({ placeholder }: { placeholder?: string }) => (
		<span>{placeholder}</span>
	),
}));

vi.mock("@/utils/constants/relationship-labels", () => ({
	RELATIONSHIP_LABELS: {
		SPOUSE: "Cônjuge",
		CHILD: "Filho(a)",
	},
}));

function Wrapper() {
	const { control } = useForm<{ relationship: string }>();
	return (
		<RelationshipField
			control={control as unknown as Control<CreateDependentInput>}
		/>
	);
}

describe("RelationshipField", () => {
	it("renders Relação * label", () => {
		render(<Wrapper />);
		expect(screen.getByText("Relação *")).toBeInTheDocument();
	});

	it("renders Selecione placeholder", () => {
		render(<Wrapper />);
		expect(screen.getByText("Selecione")).toBeInTheDocument();
	});

	it("renders relationship options (Cônjuge, Filho(a))", () => {
		render(<Wrapper />);
		expect(screen.getByText("Cônjuge")).toBeInTheDocument();
		expect(screen.getByText("Filho(a)")).toBeInTheDocument();
	});
});
