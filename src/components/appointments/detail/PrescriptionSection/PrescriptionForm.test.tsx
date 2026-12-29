import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PrescriptionForm } from "./PrescriptionForm";

describe("PrescriptionForm", () => {
	it("mostra erro e não envia quando os medicamentos estão vazios", async () => {
		const onSubmit = vi.fn();
		render(
			<PrescriptionForm
				isPending={false}
				onSubmit={onSubmit}
				onCancel={vi.fn()}
			/>,
		);

		await userEvent.click(
			screen.getByRole("button", { name: "Emitir receita" }),
		);

		expect(
			await screen.findByText("Informe ao menos um medicamento."),
		).toBeInTheDocument();
		expect(onSubmit).not.toHaveBeenCalled();
	});

	it("envia os dados preenchidos", async () => {
		const onSubmit = vi.fn();
		render(
			<PrescriptionForm
				isPending={false}
				onSubmit={onSubmit}
				onCancel={vi.fn()}
			/>,
		);

		await userEvent.type(
			screen.getByLabelText("Medicamentos"),
			"Dipirona 500mg",
		);
		await userEvent.type(
			screen.getByLabelText("Orientações de uso"),
			"Após as refeições",
		);
		fireEvent.change(screen.getByLabelText("Válida até"), {
			target: { value: "2027-01-31" },
		});
		await userEvent.click(
			screen.getByRole("button", { name: "Emitir receita" }),
		);

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith(
				expect.objectContaining({
					medications: "Dipirona 500mg",
					instructions: "Após as refeições",
					validUntil: "2027-01-31",
				}),
			),
		);
	});

	it("chama onCancel ao cancelar e desabilita o envio enquanto salva", () => {
		const onCancel = vi.fn();
		render(
			<PrescriptionForm isPending onSubmit={vi.fn()} onCancel={onCancel} />,
		);

		expect(screen.getByRole("button", { name: "Emitindo..." })).toBeDisabled();
		return userEvent
			.click(screen.getByRole("button", { name: "Cancelar" }))
			.then(() => expect(onCancel).toHaveBeenCalledTimes(1));
	});
});
