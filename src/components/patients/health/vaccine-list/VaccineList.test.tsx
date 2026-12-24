import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockMutate = vi.fn();
const mockDeleteVaccine = {
	mutate: mockMutate,
	isPending: false,
};

vi.mock("./use-vaccines", () => ({
	useVaccines: vi.fn(() => ({ data: [] })),
}));

vi.mock("./use-delete-vaccine", () => ({
	useDeleteVaccine: vi.fn(() => mockDeleteVaccine),
}));

vi.mock("./VaccineDialog", () => ({
	VaccineDialog: () => null,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

import * as vaccineHook from "./use-vaccines";
import { VaccineList } from "./VaccineList";

describe("VaccineList", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("shows empty message 'Nenhuma vacina registrada.'", () => {
		render(<VaccineList />);
		expect(screen.getByText("Nenhuma vacina registrada.")).toBeInTheDocument();
	});

	it("shows 'Adicionar' button", () => {
		render(<VaccineList />);
		expect(screen.getByText("Adicionar")).toBeInTheDocument();
	});

	it("renders vaccine name when vaccines exist", () => {
		vi.mocked(vaccineHook.useVaccines).mockReturnValueOnce({
			data: [
				{
					id: "1",
					vaccineName: "Hepatite B",
					doseNumber: null,
					administeredAt: null,
					notes: null,
				},
			],
		} as any);

		render(<VaccineList />);
		expect(screen.getByText("Hepatite B")).toBeInTheDocument();
	});

	it("shows dose number when doseNumber present", () => {
		vi.mocked(vaccineHook.useVaccines).mockReturnValueOnce({
			data: [
				{
					id: "1",
					vaccineName: "Hepatite B",
					doseNumber: "Dose 1",
					administeredAt: null,
					notes: null,
				},
			],
		} as any);

		render(<VaccineList />);
		expect(screen.getByText(/Hepatite B – Dose 1/)).toBeInTheDocument();
	});

	it("calls deleteVaccine.mutate when delete button clicked", async () => {
		vi.mocked(vaccineHook.useVaccines).mockReturnValueOnce({
			data: [
				{
					id: "vaccine-123",
					vaccineName: "Hepatite B",
					doseNumber: "Dose 1",
					administeredAt: null,
					notes: null,
				},
			],
		} as any);

		render(<VaccineList />);

		const buttons = screen.getAllByRole("button");
		const deleteBtn = buttons[buttons.length - 1]; // last button is the delete icon
		fireEvent.click(deleteBtn);

		await waitFor(() => {
			expect(mockMutate).toHaveBeenCalledWith(
				"vaccine-123",
				expect.objectContaining({
					onSuccess: expect.any(Function),
					onError: expect.any(Function),
				}),
			);
		});
	});
});
