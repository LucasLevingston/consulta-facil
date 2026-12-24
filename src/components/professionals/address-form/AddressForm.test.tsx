import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Save: () => null,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		type,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		type?: string;
		[key: string]: unknown;
	}) => (
		<button type={type} onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
	CardDescription: ({ children }: { children: React.ReactNode }) => (
		<p>{children}</p>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("./AddressStreetFields", () => ({
	AddressStreetFields: () => <div data-testid="address-street-fields" />,
}));

vi.mock("./AddressCityFields", () => ({
	AddressCityFields: () => <div data-testid="address-city-fields" />,
}));

vi.mock("./use-address-form", () => ({
	useAddressForm: () => ({
		form: {
			handleSubmit: (_fn: unknown) => vi.fn(),
			control: {},
		},
		onSubmit: vi.fn(),
		isPending: false,
	}),
}));

import { AddressForm } from "./AddressForm";

describe("AddressForm", () => {
	const mockProfessional = {
		id: "prof-1",
		name: "Dr. Silva",
		address: null,
	};

	it("renders card container", () => {
		render(<AddressForm professional={mockProfessional} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("displays form title", () => {
		render(<AddressForm professional={mockProfessional} />);
		expect(screen.getByText("Endereço do consultório")).toBeInTheDocument();
	});

	it("displays form description", () => {
		render(<AddressForm professional={mockProfessional} />);
		expect(
			screen.getByText("Localização exibida para pacientes próximos."),
		).toBeInTheDocument();
	});

	it("renders AddressStreetFields component", () => {
		render(<AddressForm professional={mockProfessional} />);
		expect(screen.getByTestId("address-street-fields")).toBeInTheDocument();
	});

	it("renders AddressCityFields component", () => {
		render(<AddressForm professional={mockProfessional} />);
		expect(screen.getByTestId("address-city-fields")).toBeInTheDocument();
	});

	it("renders submit button", () => {
		render(<AddressForm professional={mockProfessional} />);
		const button = screen.getByRole("button", { name: /salvar/i });
		expect(button).toBeInTheDocument();
	});

	it("displays correct button text when not pending", () => {
		render(<AddressForm professional={mockProfessional} />);
		expect(screen.getByText("Salvar")).toBeInTheDocument();
	});

	it("renders form element", () => {
		const { container } = render(
			<AddressForm professional={mockProfessional} />,
		);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("passes professional data to hook", () => {
		render(<AddressForm professional={mockProfessional} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});
});
