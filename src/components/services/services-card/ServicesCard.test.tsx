import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/error-state/error-state", () => ({
	ErrorState: ({ message }: { message: string }) => <div>{message}</div>,
}));

vi.mock("./NewServiceButton", () => ({
	NewServiceButton: () => <button type="button">Novo Serviço</button>,
}));

vi.mock("./ServiceRow", () => ({
	ServiceRow: ({ service }: { service: { name: string } }) => (
		<div data-testid="service-row">{service.name}</div>
	),
}));

vi.mock("./ServicesEditDialog", () => ({
	ServicesEditDialog: () => <div data-testid="edit-dialog">Edit Dialog</div>,
}));

vi.mock("./use-get-professional-services", () => ({
	useGetProfessionalServices: vi.fn(() => ({
		data: [],
		isLoading: false,
		isError: false,
		refetch: vi.fn(),
	})),
}));

import { ServicesCard } from "./ServicesCard";

describe("ServicesCard", () => {
	it("renders services card title", () => {
		render(<ServicesCard professionalId="prof-1" />);
		expect(screen.getByText("Procedimentos")).toBeInTheDocument();
	});

	it("renders new service button", () => {
		render(<ServicesCard professionalId="prof-1" />);
		expect(
			screen.getByRole("button", { name: "Novo Serviço" }),
		).toBeInTheDocument();
	});

	it("displays empty state message when no services", () => {
		render(<ServicesCard professionalId="prof-1" />);
		expect(
			screen.getByText("Nenhum serviço cadastrado ainda."),
		).toBeInTheDocument();
	});

	it("displays description text", () => {
		render(<ServicesCard professionalId="prof-1" />);
		expect(
			screen.getByText("Serviços e procedimentos que você oferece."),
		).toBeInTheDocument();
	});

	it("renders services edit dialog", () => {
		render(<ServicesCard professionalId="prof-1" />);
		expect(screen.getByTestId("edit-dialog")).toBeInTheDocument();
	});
});
