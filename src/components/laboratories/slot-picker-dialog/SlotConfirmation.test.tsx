import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	CheckCircle2: () => <div data-testid="check-icon" />,
	Loader2: () => <div data-testid="loader-icon" />,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		onClick,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		onClick?: () => void;
	}) => (
		<button type="button" disabled={disabled} onClick={onClick}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: () => <div data-testid="separator" />,
}));

import { SlotConfirmation } from "./SlotConfirmation";

describe("SlotConfirmation", () => {
	const selectedDate = new Date(2026, 0, 15); // Jan 15, 2026
	const selectedTime = "14:30";

	it("renderiza o título 'Resumo do agendamento'", () => {
		render(
			<SlotConfirmation
				selectedDate={selectedDate}
				selectedTime={selectedTime}
				isPending={false}
				onConfirm={vi.fn()}
			/>,
		);
		expect(screen.getByText("Resumo do agendamento")).toBeInTheDocument();
	});

	it("renderiza o botão 'Confirmar agendamento' quando isPending=false", () => {
		render(
			<SlotConfirmation
				selectedDate={selectedDate}
				selectedTime={selectedTime}
				isPending={false}
				onConfirm={vi.fn()}
			/>,
		);
		expect(screen.getByText("Confirmar agendamento")).toBeInTheDocument();
	});

	it("renderiza o texto 'Agendando...' quando isPending=true", () => {
		render(
			<SlotConfirmation
				selectedDate={selectedDate}
				selectedTime={selectedTime}
				isPending={true}
				onConfirm={vi.fn()}
			/>,
		);
		expect(screen.getByText("Agendando...")).toBeInTheDocument();
	});

	it("desabilita o botão quando isPending=true", () => {
		render(
			<SlotConfirmation
				selectedDate={selectedDate}
				selectedTime={selectedTime}
				isPending={true}
				onConfirm={vi.fn()}
			/>,
		);
		const button = screen.getByRole("button");
		expect(button).toBeDisabled();
	});

	it("chama onConfirm ao clicar no botão", async () => {
		const onConfirm = vi.fn();
		render(
			<SlotConfirmation
				selectedDate={selectedDate}
				selectedTime={selectedTime}
				isPending={false}
				onConfirm={onConfirm}
			/>,
		);
		await userEvent.click(screen.getByText("Confirmar agendamento"));
		expect(onConfirm).toHaveBeenCalledTimes(1);
	});
});
