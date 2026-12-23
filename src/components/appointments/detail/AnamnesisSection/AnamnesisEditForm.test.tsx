import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AnamnesisEditForm } from "./AnamnesisEditForm";

const emptyForm = {
	chiefComplaint: "",
	currentMedications: "",
	allergies: "",
	medicalHistory: "",
	familyHistory: "",
	observations: "",
} as never;

describe("AnamnesisEditForm", () => {
	it("renders all field labels", () => {
		render(
			<AnamnesisEditForm
				form={emptyForm}
				isPending={false}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Queixa principal")).toBeInTheDocument();
		expect(screen.getByText("Alergias")).toBeInTheDocument();
	});

	it("renders Salvar and Cancelar buttons", () => {
		render(
			<AnamnesisEditForm
				form={emptyForm}
				isPending={false}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Salvar/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("calls onSave when Salvar is clicked", async () => {
		const onSave = vi.fn();
		render(
			<AnamnesisEditForm
				form={emptyForm}
				isPending={false}
				onSave={onSave}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: /Salvar/i }));
		expect(onSave).toHaveBeenCalledOnce();
	});

	it("calls onCancel when Cancelar is clicked", async () => {
		const onCancel = vi.fn();
		render(
			<AnamnesisEditForm
				form={emptyForm}
				isPending={false}
				onSave={vi.fn()}
				onCancel={onCancel}
				onChange={vi.fn()}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: /Cancelar/i }));
		expect(onCancel).toHaveBeenCalledOnce();
	});

	it("disables Salvar button when isPending is true", () => {
		render(
			<AnamnesisEditForm
				form={emptyForm}
				isPending={true}
				onSave={vi.fn()}
				onCancel={vi.fn()}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByRole("button", { name: /Salvar|Salvando/i })).toBeDisabled();
	});
});
