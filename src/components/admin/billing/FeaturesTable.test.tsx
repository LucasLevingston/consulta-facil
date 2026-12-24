import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Trash2: () => null,
}));

vi.mock("@/components/ui/table", () => ({
	Table: ({ children }: { children: React.ReactNode }) => (
		<table data-testid="features-table">{children}</table>
	),
	TableHeader: ({ children }: { children: React.ReactNode }) => (
		<thead>{children}</thead>
	),
	TableHead: ({ children }: { children: React.ReactNode }) => (
		<th>{children}</th>
	),
	TableRow: ({ children }: { children: React.ReactNode }) => (
		<tr>{children}</tr>
	),
	TableBody: ({ children }: { children: React.ReactNode }) => (
		<tbody>{children}</tbody>
	),
	TableCell: ({ children }: { children: React.ReactNode }) => (
		<td>{children}</td>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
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

import type { FeatureResponse } from "@/features/billing";
import { FeaturesTable } from "./FeaturesTable";

describe("FeaturesTable", () => {
	it("renders table headers", () => {
		render(
			<FeaturesTable features={[]} handleDelete={vi.fn()} deleting={false} />,
		);
		expect(screen.getByText("Chave")).toBeInTheDocument();
		expect(screen.getByText("Nome")).toBeInTheDocument();
		expect(screen.getByText("Descrição")).toBeInTheDocument();
		expect(screen.getByText("Ações")).toBeInTheDocument();
	});

	it("renders feature rows with data", () => {
		const features: FeatureResponse[] = [
			{
				id: "feat-1",
				key: "ADVANCED_BOOKING",
				name: "Agendamento Avançado",
				description: "Permite reservas com 30 dias de antecedência",
			},
		];

		render(
			<FeaturesTable
				features={features}
				handleDelete={vi.fn()}
				deleting={false}
			/>,
		);

		expect(screen.getByText("ADVANCED_BOOKING")).toBeInTheDocument();
		expect(screen.getByText("Agendamento Avançado")).toBeInTheDocument();
		expect(
			screen.getByText("Permite reservas com 30 dias de antecedência"),
		).toBeInTheDocument();
	});

	it("renders multiple feature rows", () => {
		const features: FeatureResponse[] = [
			{
				id: "feat-1",
				key: "FEATURE_A",
				name: "Feature A",
				description: "Description A",
			},
			{
				id: "feat-2",
				key: "FEATURE_B",
				name: "Feature B",
				description: "Description B",
			},
		];

		render(
			<FeaturesTable
				features={features}
				handleDelete={vi.fn()}
				deleting={false}
			/>,
		);

		expect(screen.getByText("FEATURE_A")).toBeInTheDocument();
		expect(screen.getByText("FEATURE_B")).toBeInTheDocument();
		expect(screen.getByText("Feature A")).toBeInTheDocument();
		expect(screen.getByText("Feature B")).toBeInTheDocument();
	});

	it("calls handleDelete when delete button clicked", async () => {
		const handleDelete = vi.fn();
		const features: FeatureResponse[] = [
			{
				id: "feat-1",
				key: "FEATURE_A",
				name: "Feature A",
				description: "Description A",
			},
		];

		render(
			<FeaturesTable
				features={features}
				handleDelete={handleDelete}
				deleting={false}
			/>,
		);

		const deleteButton = screen.getByRole("button");
		await userEvent.click(deleteButton);

		expect(handleDelete).toHaveBeenCalledWith("feat-1");
	});

	it("shows dash when description is null", () => {
		const features: FeatureResponse[] = [
			{
				id: "feat-1",
				key: "FEATURE_A",
				name: "Feature A",
				description: null,
			},
		];

		render(
			<FeaturesTable
				features={features}
				handleDelete={vi.fn()}
				deleting={false}
			/>,
		);

		expect(screen.getByText("—")).toBeInTheDocument();
	});
});
