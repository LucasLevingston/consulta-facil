import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-prescription-section", () => ({
	usePrescriptionSection: vi.fn(),
}));

import { PrescriptionSection } from "./PrescriptionSection";
import { usePrescriptionSection } from "./use-prescription-section";

const base = {
	prescriptions: [],
	isLoading: false,
	isError: false,
	refetch: vi.fn(),
	formOpen: false,
	isPending: false,
	openForm: vi.fn(),
	closeForm: vi.fn(),
	handleIssue: vi.fn(),
};

describe("PrescriptionSection", () => {
	beforeEach(() => {
		vi.mocked(usePrescriptionSection).mockReturnValue(base as never);
	});

	it("oferece emitir receita ao profissional", () => {
		render(<PrescriptionSection appointmentId="apt-1" canIssue />);
		expect(
			screen.getByRole("button", { name: "Emitir receita" }),
		).toBeInTheDocument();
		expect(
			screen.getByText("Nenhuma receita emitida nesta consulta."),
		).toBeInTheDocument();
	});

	it("não mostra o botão de emissão para quem não pode emitir", () => {
		render(<PrescriptionSection appointmentId="apt-1" canIssue={false} />);
		expect(
			screen.queryByRole("button", { name: "Emitir receita" }),
		).not.toBeInTheDocument();
		expect(screen.getByText("Nenhuma receita disponível.")).toBeInTheDocument();
	});

	it("lista as receitas emitidas com link para o PDF", () => {
		vi.mocked(usePrescriptionSection).mockReturnValue({
			...base,
			prescriptions: [
				{
					id: "rx-1",
					appointmentId: "apt-1",
					professionalName: "Profissional Teste",
					patientName: "Paciente Teste",
					medications: "Dipirona 500mg",
					instructions: null,
					validUntil: null,
					pdfUrl: "https://example.com/rx-1.pdf",
					createdAt: "2026-12-29T10:00:00",
				},
			],
		} as never);

		render(<PrescriptionSection appointmentId="apt-1" canIssue />);

		expect(screen.getByText("Dipirona 500mg")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Abrir PDF" })).toHaveAttribute(
			"href",
			"https://example.com/rx-1.pdf",
		);
	});

	it("mostra o formulário quando aberto", () => {
		vi.mocked(usePrescriptionSection).mockReturnValue({
			...base,
			formOpen: true,
		} as never);

		render(<PrescriptionSection appointmentId="apt-1" canIssue />);

		expect(screen.getByLabelText("Medicamentos")).toBeInTheDocument();
		expect(
			screen.queryByRole("button", { name: "Emitir receita" }),
		).toBeInTheDocument(); // submit button inside the form
	});
});
