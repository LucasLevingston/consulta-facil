import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/select", () => ({
	Select: ({
		children,
		_value,
		_onValueChange,
	}: {
		children: React.ReactNode;
		value: string;
		onValueChange: (v: string) => void;
	}) => <div data-testid="select">{children}</div>,
	SelectTrigger: ({
		children,
		id,
	}: {
		children: React.ReactNode;
		id: string;
	}) => (
		<button type="button" id={id} data-testid="select-trigger">
			{children}
		</button>
	),
	SelectValue: ({ placeholder }: { placeholder: string }) => (
		<span>{placeholder}</span>
	),
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select-content">{children}</div>
	),
	SelectItem: ({
		value,
		children,
	}: {
		value: string;
		children: React.ReactNode;
	}) => (
		<div data-testid="select-item" data-select-value={value}>
			{children}
		</div>
	),
}));

vi.mock("@/utils/constants/filter-sentinels", () => ({
	ALL: "ALL",
}));

vi.mock("@/utils/constants/profession-specialties", () => ({
	SPECIALTY_LABELS: {
		CARDIOLOGY: "Cardiologia",
		NEUROLOGY: "Neurologia",
	},
}));

import { ClinicsFiltersSelectsRow } from "./ClinicsFiltersSelectsRow";

describe("ClinicsFiltersSelectsRow", () => {
	it("renders specialty label", () => {
		render(
			<ClinicsFiltersSelectsRow
				filterSpecialty=""
				filterProfession=""
				availableSpecialties={["CARDIOLOGY"]}
				availableProfessions={[]}
				onSpecialtyChange={vi.fn()}
				onProfessionChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Especialidade")).toBeInTheDocument();
	});

	it("renders specialty options from availableSpecialties", () => {
		render(
			<ClinicsFiltersSelectsRow
				filterSpecialty=""
				filterProfession=""
				availableSpecialties={["CARDIOLOGY", "NEUROLOGY"]}
				availableProfessions={[]}
				onSpecialtyChange={vi.fn()}
				onProfessionChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
		expect(screen.getByText("Neurologia")).toBeInTheDocument();
	});

	it("renders all specialties option", () => {
		render(
			<ClinicsFiltersSelectsRow
				filterSpecialty=""
				filterProfession=""
				availableSpecialties={["CARDIOLOGY"]}
				availableProfessions={[]}
				onSpecialtyChange={vi.fn()}
				onProfessionChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Todas as especialidades")).toBeInTheDocument();
	});

	it("renders profession select when availableProfessions is not empty", () => {
		render(
			<ClinicsFiltersSelectsRow
				filterSpecialty=""
				filterProfession=""
				availableSpecialties={[]}
				availableProfessions={["Médico", "Enfermeira"]}
				onSpecialtyChange={vi.fn()}
				onProfessionChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Tipo de profissional")).toBeInTheDocument();
		expect(screen.getByText("Médico")).toBeInTheDocument();
		expect(screen.getByText("Enfermeira")).toBeInTheDocument();
	});

	it("hides profession select when availableProfessions is empty", () => {
		render(
			<ClinicsFiltersSelectsRow
				filterSpecialty=""
				filterProfession=""
				availableSpecialties={[]}
				availableProfessions={[]}
				onSpecialtyChange={vi.fn()}
				onProfessionChange={vi.fn()}
			/>,
		);
		expect(screen.queryByText("Tipo de profissional")).not.toBeInTheDocument();
	});

	it("renders all types option for professions", () => {
		render(
			<ClinicsFiltersSelectsRow
				filterSpecialty=""
				filterProfession=""
				availableSpecialties={[]}
				availableProfessions={["Médico"]}
				onSpecialtyChange={vi.fn()}
				onProfessionChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Todos os tipos")).toBeInTheDocument();
	});
});
