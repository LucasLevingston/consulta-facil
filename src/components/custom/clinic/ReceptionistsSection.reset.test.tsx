import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ReceptionistsSection } from "./ReceptionistsSection";

vi.mock("./use-clinic-receptionists", () => ({
	useClinicReceptionists: () => ({
		data: [],
		isLoading: false,
		isError: false,
	}),
}));
vi.mock("./use-invite-receptionist", () => ({
	useInviteReceptionist: () => ({ mutateAsync: vi.fn() }),
}));
vi.mock("./use-remove-receptionist", () => ({
	useRemoveReceptionist: () => ({ mutateAsync: vi.fn() }),
}));

describe("ReceptionistsSection invite form after cancel", () => {
	it("clears the email typed before cancelling when the invite form is reopened", async () => {
		render(<ReceptionistsSection clinicId="clinica-teste" />);
		await userEvent.click(screen.getByRole("button", { name: /Adicionar/ }));
		await userEvent.type(
			screen.getByPlaceholderText("usuario@email.com"),
			"rascunho@exemplo.com",
		);
		await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
		await userEvent.click(screen.getByRole("button", { name: /Adicionar/ }));
		expect(screen.getByPlaceholderText("usuario@email.com")).toHaveValue("");
	});
});
