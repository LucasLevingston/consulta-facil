import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentProfessionalCard } from "./AppointmentProfessionalCard";

const base = {
	professionalName: "Dra. Ana Lima",
	specialty: null,
} as unknown as AppointmentResponse;

describe("AppointmentProfessionalCard", () => {
	it("renders professional name", () => {
		render(<AppointmentProfessionalCard appointment={base} />);
		expect(screen.getByText("Dra. Ana Lima")).toBeInTheDocument();
	});

	it("renders Profissional heading", () => {
		render(<AppointmentProfessionalCard appointment={base} />);
		expect(screen.getByText("Profissional")).toBeInTheDocument();
	});

	it("renders avatar fallback with first letter of name", () => {
		render(<AppointmentProfessionalCard appointment={base} />);
		expect(screen.getByText("D")).toBeInTheDocument();
	});

	it("renders specialty label when provided", () => {
		render(
			<AppointmentProfessionalCard
				appointment={
					{
						...base,
						specialty: "CARDIOLOGY",
					} as unknown as AppointmentResponse
				}
			/>,
		);
		expect(screen.getByText(/Cardiolog/i)).toBeInTheDocument();
	});
});
