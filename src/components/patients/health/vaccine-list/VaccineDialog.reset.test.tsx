import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { VaccineDialog } from "./VaccineDialog";

vi.mock("./use-add-vaccine", () => ({
	useAddVaccine: () => ({ mutate: vi.fn(), isPending: false }),
}));

describe("VaccineDialog reopened after cancel", () => {
	it("clears what was typed before the dialog was closed", async () => {
		const { rerender } = render(<VaccineDialog open onClose={vi.fn()} />);
		await userEvent.type(screen.getByLabelText("Nome da vacina"), "Gripe");
		rerender(<VaccineDialog open={false} onClose={vi.fn()} />);
		rerender(<VaccineDialog open onClose={vi.fn()} />);
		expect(screen.getByLabelText("Nome da vacina")).toHaveValue("");
	});
});
