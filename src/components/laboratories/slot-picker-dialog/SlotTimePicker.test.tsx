import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SlotTimePicker } from "./SlotTimePicker";

describe("SlotTimePicker", () => {
	it("renderiza título com ícone de relógio", () => {
		render(
			<SlotTimePicker
				slots={[]}
				slotsLoading={false}
				selectedTime={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(screen.getByText("Horários disponíveis")).toBeInTheDocument();
	});

	it("renderiza loader quando slotsLoading é true", () => {
		const { container } = render(
			<SlotTimePicker
				slots={[]}
				slotsLoading={true}
				selectedTime={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(
			container.querySelector("svg[class*='animate-spin']"),
		).toBeInTheDocument();
	});

	it("renderiza mensagem quando laboratório está fechado", () => {
		render(
			<SlotTimePicker
				slots={[]}
				slotsLoading={false}
				selectedTime={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(
			screen.getByText("Laboratório fechado nesta data."),
		).toBeInTheDocument();
	});

	it("mostra erro, e não 'laboratório fechado', quando a busca de horários falha", () => {
		render(
			<SlotTimePicker
				slots={[]}
				slotsLoading={false}
				slotsError={true}
				selectedTime={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(
			screen.getByText(
				"Não foi possível carregar os horários. Tente novamente.",
			),
		).toBeInTheDocument();
		expect(
			screen.queryByText("Laboratório fechado nesta data."),
		).not.toBeInTheDocument();
	});

	it("renderiza mensagem quando todos os horários estão ocupados", () => {
		render(
			<SlotTimePicker
				slots={[{ time: "09:00:00", available: false }]}
				slotsLoading={false}
				selectedTime={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(
			screen.getByText("Todos os horários estão ocupados nesta data."),
		).toBeInTheDocument();
	});

	it("renderiza botões para cada horário disponível", () => {
		render(
			<SlotTimePicker
				slots={[
					{ time: "09:00:00", available: true },
					{ time: "10:00:00", available: true },
				]}
				slotsLoading={false}
				selectedTime={null}
				onSelect={vi.fn()}
			/>,
		);
		expect(screen.getByText("09:00")).toBeInTheDocument();
		expect(screen.getByText("10:00")).toBeInTheDocument();
	});

	it("chama onSelect com hora quando botão é clicado", async () => {
		const handleSelect = vi.fn();
		render(
			<SlotTimePicker
				slots={[{ time: "09:00:00", available: true }]}
				slotsLoading={false}
				selectedTime={null}
				onSelect={handleSelect}
			/>,
		);
		const button = screen.getByRole("button", { name: /09:00/ });
		await userEvent.click(button);
		expect(handleSelect).toHaveBeenCalledWith("09:00:00");
	});
});
