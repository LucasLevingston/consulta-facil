import { render, screen } from "@testing-library/react";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";
import type { CreateServiceInput } from "@/features/services";
import { ServiceFormPriceGrid } from "./ServiceFormPriceGrid";

function Wrapper() {
	const form = useForm<{
		price: number;
		durationMinutes: number;
	}>({
		defaultValues: { price: 0, durationMinutes: 30 },
	});
	return (
		<ServiceFormPriceGrid
			form={form as unknown as UseFormReturn<CreateServiceInput>}
		/>
	);
}

describe("ServiceFormPriceGrid", () => {
	it("renders Preço (R$) * label", () => {
		render(<Wrapper />);
		expect(screen.getByText("Preço (R$) *")).toBeInTheDocument();
	});

	it("renders Duração (min) * label", () => {
		render(<Wrapper />);
		expect(screen.getByText("Duração (min) *")).toBeInTheDocument();
	});

	it("renders price input with type number", () => {
		render(<Wrapper />);
		const priceInput = screen.getByRole("spinbutton", {
			name: /Preço/,
		}) as HTMLInputElement;
		expect(priceInput).toBeInTheDocument();
		expect(priceInput.type).toBe("number");
	});

	it("renders duration input with type number", () => {
		render(<Wrapper />);
		const durationInput = screen.getByRole("spinbutton", {
			name: /Duração/,
		}) as HTMLInputElement;
		expect(durationInput).toBeInTheDocument();
		expect(durationInput.type).toBe("number");
	});
});
