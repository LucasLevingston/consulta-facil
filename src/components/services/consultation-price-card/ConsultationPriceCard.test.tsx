import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		error: vi.fn(),
		success: vi.fn(),
	},
}));

vi.mock("./use-set-consultation-price", () => ({
	useSetConsultationPrice: () => ({
		mutateAsync: vi.fn(),
		isPending: false,
	}),
}));

import { toast } from "sonner";
import { ConsultationPriceCard } from "./ConsultationPriceCard";

describe("ConsultationPriceCard", () => {
	it("renders consultation price title", () => {
		render(<ConsultationPriceCard consultationPrice={200} />);
		expect(screen.getByText("Preço da Consulta")).toBeInTheDocument();
	});

	it("renders price input with initial value", () => {
		render(<ConsultationPriceCard consultationPrice={150.5} />);
		const input = screen.getByDisplayValue("150.5");
		expect(input).toBeInTheDocument();
	});

	it("displays empty input when consultation price is null", () => {
		render(<ConsultationPriceCard consultationPrice={null} />);
		const input = screen.getByPlaceholderText("Ex: 200.00");
		expect(input).toHaveValue(null);
	});

	it("renders save button with correct initial text", () => {
		render(<ConsultationPriceCard consultationPrice={200} />);
		expect(screen.getByRole("button", { name: "Salvar" })).toBeInTheDocument();
	});

	it("shows error toast when price is invalid", async () => {
		const user = userEvent.setup();
		render(<ConsultationPriceCard consultationPrice={null} />);
		const input = screen.getByPlaceholderText("Ex: 200.00");
		const button = screen.getByRole("button", { name: "Salvar" });

		await user.clear(input);
		await user.type(input, "invalid");
		await user.click(button);

		expect(toast.error).toHaveBeenCalledWith("Informe um valor válido.");
	});
});
