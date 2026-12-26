import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AwaitingCheckInPanel } from "./AwaitingCheckInPanel";
import { useAwaitingCheckIn } from "./use-awaiting-check-in";

const checkIn = vi.fn();

vi.mock("./use-awaiting-check-in", () => ({ useAwaitingCheckIn: vi.fn() }));
vi.mock("./use-staff-check-in", () => ({
	useStaffCheckIn: () => ({ mutateAsync: checkIn, isPending: false }),
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

function withData(data: unknown[]) {
	vi.mocked(useAwaitingCheckIn).mockReturnValue({
		data,
		isLoading: false,
		isError: false,
	} as never);
}

describe("AwaitingCheckInPanel", () => {
	beforeEach(() => vi.clearAllMocks());

	it("avisa quando ninguém aguarda check-in", () => {
		withData([]);
		render(<AwaitingCheckInPanel />);
		expect(
			screen.getByText("Ninguém aguardando check-in."),
		).toBeInTheDocument();
	});

	it("coloca o paciente na fila", async () => {
		withData([
			{
				id: "a1",
				patientName: "Paciente Fictício",
				professionalName: "Dra. Exemplo",
				scheduledAt: "2026-01-10T09:00:00",
			},
		]);
		render(<AwaitingCheckInPanel />);

		await userEvent.click(
			screen.getByRole("button", { name: "Colocar na fila" }),
		);

		expect(checkIn).toHaveBeenCalledWith("a1");
	});
});
