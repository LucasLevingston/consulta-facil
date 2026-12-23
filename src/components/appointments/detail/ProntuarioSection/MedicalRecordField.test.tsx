import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MedicalRecordField } from "./MedicalRecordField";

describe("MedicalRecordField", () => {
	it("renders label", () => {
		render(
			<MedicalRecordField
				label="Queixa principal"
				value=""
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Queixa principal")).toBeInTheDocument();
	});

	it("renders textarea with current value", () => {
		render(
			<MedicalRecordField
				label="Diagnóstico"
				value="Hipertensão"
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByRole("textbox")).toHaveValue("Hipertensão");
	});

	it("calls onChange when user types", async () => {
		const onChange = vi.fn();
		render(
			<MedicalRecordField label="Diagnóstico" value="" onChange={onChange} />,
		);
		await userEvent.type(screen.getByRole("textbox"), "a");
		expect(onChange).toHaveBeenCalledWith("a");
	});
});
