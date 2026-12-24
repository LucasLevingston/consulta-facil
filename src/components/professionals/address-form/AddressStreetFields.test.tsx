import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/professionals", () => ({}));

import { AddressStreetFields } from "./AddressStreetFields";

type AddressValues = {
	zipCode?: string;
	address?: string;
	streetNumber?: string;
};

function AddressStreetHarness({
	defaultValues,
}: {
	defaultValues?: AddressValues;
}) {
	const form = useForm<AddressValues>({ defaultValues });
	return (
		<FormProvider {...form}>
			<AddressStreetFields control={form.control as never} />
			<span data-testid="zip-value">{form.watch("zipCode")}</span>
			<span data-testid="address-value">{form.watch("address")}</span>
			<span data-testid="number-value">{form.watch("streetNumber")}</span>
		</FormProvider>
	);
}

describe("AddressStreetFields", () => {
	it("renders CEP label", () => {
		render(<AddressStreetHarness />);
		expect(screen.getByText("CEP")).toBeInTheDocument();
	});

	it("renders Logradouro label", () => {
		render(<AddressStreetHarness />);
		expect(screen.getByText("Logradouro")).toBeInTheDocument();
	});

	it("renders Número label", () => {
		render(<AddressStreetHarness />);
		expect(screen.getByText("Número")).toBeInTheDocument();
	});

	it("renders CEP input with correct placeholder", () => {
		render(<AddressStreetHarness />);
		expect(screen.getByPlaceholderText("00000-000")).toBeInTheDocument();
	});

	it("renders Logradouro input with correct placeholder", () => {
		render(<AddressStreetHarness />);
		expect(screen.getByPlaceholderText("Rua, Av...")).toBeInTheDocument();
	});

	it("renders Número input with correct placeholder", () => {
		render(<AddressStreetHarness />);
		expect(screen.getByPlaceholderText("100")).toBeInTheDocument();
	});

	it("displays initial CEP value", () => {
		render(<AddressStreetHarness defaultValues={{ zipCode: "01000-000" }} />);
		expect(screen.getByPlaceholderText("00000-000")).toHaveValue("01000-000");
	});

	it("displays initial Logradouro value", () => {
		render(
			<AddressStreetHarness defaultValues={{ address: "Rua das Flores" }} />,
		);
		expect(screen.getByPlaceholderText("Rua, Av...")).toHaveValue(
			"Rua das Flores",
		);
	});

	it("displays initial Número value", () => {
		render(<AddressStreetHarness defaultValues={{ streetNumber: "42" }} />);
		expect(screen.getByPlaceholderText("100")).toHaveValue("42");
	});

	it("propagates CEP input to form state", async () => {
		render(<AddressStreetHarness />);
		const input = screen.getByPlaceholderText("00000-000");
		await userEvent.type(input, "12345-000");
		expect(screen.getByTestId("zip-value")).toHaveTextContent("12345-000");
	});

	it("propagates Logradouro input to form state", async () => {
		render(<AddressStreetHarness />);
		const input = screen.getByPlaceholderText("Rua, Av...");
		await userEvent.type(input, "Av. Paulista");
		expect(screen.getByTestId("address-value")).toHaveTextContent(
			"Av. Paulista",
		);
	});

	it("propagates Número input to form state", async () => {
		render(<AddressStreetHarness />);
		const input = screen.getByPlaceholderText("100");
		await userEvent.type(input, "999");
		expect(screen.getByTestId("number-value")).toHaveTextContent("999");
	});

	it("renders three input fields in a flex container", () => {
		const { container } = render(<AddressStreetHarness />);
		const flexDiv = container.querySelector(".flex.gap-4");
		expect(flexDiv).toBeInTheDocument();
	});

	it("applies w-36 class to CEP FormItem", () => {
		const { container } = render(<AddressStreetHarness />);
		const formItems = container.querySelectorAll(".w-36");
		expect(formItems.length).toBeGreaterThan(0);
	});

	it("applies flex-1 class to Logradouro FormItem", () => {
		const { container } = render(<AddressStreetHarness />);
		const formItems = container.querySelectorAll(".flex-1");
		expect(formItems.length).toBeGreaterThan(0);
	});

	it("applies w-24 class to Número FormItem", () => {
		const { container } = render(<AddressStreetHarness />);
		const formItems = container.querySelectorAll(".w-24");
		expect(formItems.length).toBeGreaterThan(0);
	});
});
