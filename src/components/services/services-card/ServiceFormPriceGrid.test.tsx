import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ServiceFormPriceGrid } from "./ServiceFormPriceGrid";

function makeForm(errors = {}) {
	return {
		register: vi.fn().mockReturnValue({}),
		formState: { errors },
	} as any;
}

describe("ServiceFormPriceGrid", () => {
	it("renders Preço label", () => {
		render(<ServiceFormPriceGrid form={makeForm()} />);
		expect(screen.getByText("Preço (R$) *")).toBeInTheDocument();
	});

	it("renders Duração label", () => {
		render(<ServiceFormPriceGrid form={makeForm()} />);
		expect(screen.getByText("Duração (min) *")).toBeInTheDocument();
	});

	it("renders price input", () => {
		render(<ServiceFormPriceGrid form={makeForm()} />);
		expect(
			screen.getByRole("spinbutton", { name: "Preço (R$) *" }),
		).toBeInTheDocument();
	});

	it("shows price error message when present", () => {
		const form = makeForm({ price: { message: "Preço inválido" } });
		render(<ServiceFormPriceGrid form={form} />);
		expect(screen.getByText("Preço inválido")).toBeInTheDocument();
	});
});
