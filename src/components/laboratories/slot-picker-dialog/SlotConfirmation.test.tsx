import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SlotConfirmation } from "./SlotConfirmation";

const date = new Date("2024-03-15T00:00:00");
const time = "14:30:00";

describe("SlotConfirmation", () => {
	it("renders Resumo do agendamento heading", () => {
		render(
			<SlotConfirmation
				selectedDate={date}
				selectedTime={time}
				isPending={false}
				onConfirm={vi.fn()}
			/>,
		);
		expect(screen.getByText("Resumo do agendamento")).toBeInTheDocument();
	});

	it("renders formatted time", () => {
		render(
			<SlotConfirmation
				selectedDate={date}
				selectedTime={time}
				isPending={false}
				onConfirm={vi.fn()}
			/>,
		);
		expect(screen.getByText(/14:30/)).toBeInTheDocument();
	});

	it("renders Confirmar agendamento button when not pending", () => {
		render(
			<SlotConfirmation
				selectedDate={date}
				selectedTime={time}
				isPending={false}
				onConfirm={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Confirmar agendamento/i }),
		).toBeInTheDocument();
	});

	it("renders Agendando... when pending", () => {
		render(
			<SlotConfirmation
				selectedDate={date}
				selectedTime={time}
				isPending={true}
				onConfirm={vi.fn()}
			/>,
		);
		expect(screen.getByText("Agendando...")).toBeInTheDocument();
	});

	it("calls onConfirm when button clicked", async () => {
		const onConfirm = vi.fn();
		render(
			<SlotConfirmation
				selectedDate={date}
				selectedTime={time}
				isPending={false}
				onConfirm={onConfirm}
			/>,
		);
		await userEvent.click(
			screen.getByRole("button", { name: /Confirmar agendamento/i }),
		);
		expect(onConfirm).toHaveBeenCalledOnce();
	});
});
