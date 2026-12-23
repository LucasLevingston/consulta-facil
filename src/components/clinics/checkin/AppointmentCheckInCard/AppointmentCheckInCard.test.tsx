import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppointmentCheckInCard } from "./AppointmentCheckInCard";

vi.mock("@/components/appointments/hooks", () => ({
	useCheckInToken: () => ({ data: { token: "tok123" }, isLoading: false }),
	useCheckInByQr: () => ({ mutateAsync: vi.fn(), isPending: false }),
}));

function makeAppointment(overrides = {}) {
	return {
		id: "a1",
		professionalName: "Dr. Ana",
		specialty: "CARDIOLOGY",
		scheduledAt: "2024-03-15T09:30:00",
		...overrides,
	} as any;
}

describe("AppointmentCheckInCard", () => {
	it("renders professional name", () => {
		render(<AppointmentCheckInCard appointment={makeAppointment()} />);
		expect(screen.getByText("Dr. Ana")).toBeInTheDocument();
	});

	it("renders Profissional when no professional name", () => {
		render(
			<AppointmentCheckInCard
				appointment={makeAppointment({ professionalName: null })}
			/>,
		);
		expect(screen.getByText("Profissional")).toBeInTheDocument();
	});

	it("renders formatted time", () => {
		render(<AppointmentCheckInCard appointment={makeAppointment()} />);
		expect(screen.getByText("09:30")).toBeInTheDocument();
	});

	it("renders Check-in button", () => {
		render(<AppointmentCheckInCard appointment={makeAppointment()} />);
		expect(
			screen.getByRole("button", { name: "Check-in" }),
		).toBeInTheDocument();
	});
});
