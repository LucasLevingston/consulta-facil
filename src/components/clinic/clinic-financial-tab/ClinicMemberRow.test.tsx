import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/avatar", () => ({
	Avatar: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="avatar">{children}</div>
	),
	AvatarImage: (_props: unknown) => null,
	AvatarFallback: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="avatar-fallback">{children}</div>
	),
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant,
	}: {
		children: React.ReactNode;
		variant?: string;
	}) => <div data-testid={`badge-${variant}`}>{children}</div>,
}));

vi.mock("@/components/ui/progress", () => ({
	Progress: ({ value }: { value: number }) => (
		<div data-testid="progress" data-value={value} />
	),
}));

vi.mock("@/utils/constants/free-consults-per-professional", () => ({
	FREE_CONSULTS_PER_PROFESSIONAL: 3,
}));

vi.mock("@/utils/constants/profession-specialties", () => ({
	SPECIALTY_LABELS: {
		CARDIOLOGY: "Cardiologia",
		NEUROLOGY: "Neurologia",
	},
}));

import { ClinicMemberRow } from "./ClinicMemberRow";

describe("ClinicMemberRow", () => {
	const baseMember = {
		imageUrl: "https://example.com/avatar.jpg",
		professionalName: "Dr. João Silva",
		specialty: "CARDIOLOGY",
	};

	it("renders professional name", () => {
		render(
			<ClinicMemberRow
				member={baseMember}
				completed={2}
				freeUsed={1}
				paidCount={1}
			/>,
		);
		expect(screen.getByText("Dr. João Silva")).toBeInTheDocument();
	});

	it("displays specialty label from constants", () => {
		render(
			<ClinicMemberRow
				member={baseMember}
				completed={2}
				freeUsed={1}
				paidCount={1}
			/>,
		);
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
	});

	it("shows free consultations count with denominator", () => {
		render(
			<ClinicMemberRow
				member={baseMember}
				completed={5}
				freeUsed={2}
				paidCount={3}
			/>,
		);
		expect(screen.getByText(/2\/3 grátis/)).toBeInTheDocument();
	});

	it("shows paid consultations badge when paidCount > 0", () => {
		render(
			<ClinicMemberRow
				member={baseMember}
				completed={5}
				freeUsed={2}
				paidCount={3}
			/>,
		);
		expect(screen.getByText(/\+3 pagas/)).toBeInTheDocument();
	});

	it("hides paid consultations badge when paidCount is 0", () => {
		render(
			<ClinicMemberRow
				member={baseMember}
				completed={2}
				freeUsed={2}
				paidCount={0}
			/>,
		);
		expect(screen.queryByText(/pagas/)).not.toBeInTheDocument();
	});

	it("displays no completed consultations message when completed is 0", () => {
		render(
			<ClinicMemberRow
				member={baseMember}
				completed={0}
				freeUsed={0}
				paidCount={0}
			/>,
		);
		expect(screen.getByText("Nenhuma consulta realizada")).toBeInTheDocument();
	});
});
