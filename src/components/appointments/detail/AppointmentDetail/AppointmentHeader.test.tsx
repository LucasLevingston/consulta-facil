import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentHeader } from "./AppointmentHeader";

const base = {
	scheduledAt: "2025-06-15T14:30:00.000Z",
	status: "PENDING",
} as unknown as AppointmentResponse;

describe("AppointmentHeader", () => {
	it("renders Detalhes da consulta heading", () => {
		render(<AppointmentHeader appointment={base} />);
		expect(screen.getByText("Detalhes da consulta")).toBeInTheDocument();
	});

	it("renders Voltar link to appointments", () => {
		render(<AppointmentHeader appointment={base} />);
		const link = screen.getByRole("link", { name: /Voltar/i });
		expect(link).toHaveAttribute("href", "/dashboard/appointments");
	});

	it("renders formatted date", () => {
		render(<AppointmentHeader appointment={base} />);
		expect(
			screen.getByText(/15 de junho de 2025/i),
		).toBeInTheDocument();
	});

	it("renders status badge for PENDING", () => {
		render(
			<AppointmentHeader
				appointment={
					{ ...base, status: "PENDING" } as unknown as AppointmentResponse
				}
			/>,
		);
		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("renders status badge for COMPLETED", () => {
		render(
			<AppointmentHeader
				appointment={
					{ ...base, status: "COMPLETED" } as unknown as AppointmentResponse
				}
			/>,
		);
		expect(screen.getByText("Concluída")).toBeInTheDocument();
	});
});
