import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ isPending: false, mutate: vi.fn() }));

vi.mock("./use-delete-my-account", () => ({
	useDeleteMyAccount: () => ({
		mutate: state.mutate,
		isPending: state.isPending,
	}),
}));

import { DeleteAccountDialog } from "./DeleteAccountDialog";

describe("DeleteAccountDialog", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		state.isPending = false;
	});

	it("calls mutate once when the deletion is confirmed", async () => {
		render(<DeleteAccountDialog />);
		await userEvent.click(
			screen.getByRole("button", { name: "Encerrar minha conta" }),
		);
		await userEvent.click(
			screen.getByRole("button", { name: "Confirmar encerramento" }),
		);
		expect(state.mutate).toHaveBeenCalledTimes(1);
	});

	it("disables the confirm action while the deletion is pending", async () => {
		const { rerender } = render(<DeleteAccountDialog />);
		await userEvent.click(
			screen.getByRole("button", { name: "Encerrar minha conta" }),
		);
		state.isPending = true;
		rerender(<DeleteAccountDialog />);

		const pending = screen.getByRole("button", { name: "Encerrando..." });
		expect(pending).toBeDisabled();
		await userEvent.dblClick(pending);
		expect(state.mutate).not.toHaveBeenCalled();
	});
});
