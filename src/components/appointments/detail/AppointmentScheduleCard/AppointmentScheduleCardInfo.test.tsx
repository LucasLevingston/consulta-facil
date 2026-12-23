import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentScheduleCardInfo } from "./AppointmentScheduleCardInfo";

const baseAppointment: AppointmentResponse = {
	id: "1",
	scheduledAt: "2025-06-15T14:30:00.000Z",
	status: "SCHEDULED",
	isOnline: false,
	reason: null,
	patientName: null,
	previousScheduledAt: null,
	rating: null,
	ratingComment: null,
} as unknown as AppointmentResponse;

describe("AppointmentScheduleCardInfo", () => {
	it("renders date", () => {
		render(
			<AppointmentScheduleCardInfo
				appointment={baseAppointment}
				isOnline={false}
				isProfessional={false}
			/>,
		);
		expect(screen.getByText("15/06/2025")).toBeInTheDocument();
	});

	it("renders Presencial when isOnline is false", () => {
		render(
			<AppointmentScheduleCardInfo
				appointment={baseAppointment}
				isOnline={false}
				isProfessional={false}
			/>,
		);
		expect(screen.getByText("Presencial")).toBeInTheDocument();
	});

	it("renders Teleconsulta when isOnline is true", () => {
		render(
			<AppointmentScheduleCardInfo
				appointment={baseAppointment}
				isOnline={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByText("Teleconsulta")).toBeInTheDocument();
	});

	it("renders reason when provided", () => {
		render(
			<AppointmentScheduleCardInfo
				appointment={{ ...baseAppointment, reason: "Dor de cabeça" }}
				isOnline={false}
				isProfessional={false}
			/>,
		);
		expect(screen.getByText("Dor de cabeça")).toBeInTheDocument();
	});

	it("renders patient name when isProfessional is true", () => {
		render(
			<AppointmentScheduleCardInfo
				appointment={{ ...baseAppointment, patientName: "João Silva" }}
				isOnline={false}
				isProfessional={true}
			/>,
		);
		expect(screen.getByText("João Silva")).toBeInTheDocument();
	});

	it("hides patient name when isProfessional is false", () => {
		render(
			<AppointmentScheduleCardInfo
				appointment={{ ...baseAppointment, patientName: "João Silva" }}
				isOnline={false}
				isProfessional={false}
			/>,
		);
		expect(screen.queryByText("João Silva")).not.toBeInTheDocument();
	});
});
