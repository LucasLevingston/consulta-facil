import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn().mockReturnValue({ can: () => true }),
}));

import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentScheduleCardBookingActions } from "./AppointmentScheduleCardBookingActions";

const base = {
	id: "1",
	status: "CONFIRMED",
	patientId: "p1",
	professionalId: "pr1",
} as unknown as AppointmentResponse;

describe("AppointmentScheduleCardBookingActions", () => {
	it("renders QR Check-in for patient CONFIRMED in-person", () => {
		render(
			<AppointmentScheduleCardBookingActions
				appointment={base}
				isOnline={false}
				isPatient={true}
				canReschedule={false}
				userId="p1"
				onQrOpen={vi.fn()}
				onRescheduleOpen={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /QR Check-in/i }),
		).toBeInTheDocument();
	});

	it("hides QR Check-in for online appointments", () => {
		render(
			<AppointmentScheduleCardBookingActions
				appointment={base}
				isOnline={true}
				isPatient={true}
				canReschedule={false}
				userId="p1"
				onQrOpen={vi.fn()}
				onRescheduleOpen={vi.fn()}
			/>,
		);
		expect(
			screen.queryByRole("button", { name: /QR Check-in/i }),
		).not.toBeInTheDocument();
	});

	it("hides QR Check-in for professionals", () => {
		render(
			<AppointmentScheduleCardBookingActions
				appointment={base}
				isOnline={false}
				isPatient={false}
				canReschedule={false}
				userId="pr1"
				onQrOpen={vi.fn()}
				onRescheduleOpen={vi.fn()}
			/>,
		);
		expect(
			screen.queryByRole("button", { name: /QR Check-in/i }),
		).not.toBeInTheDocument();
	});

	it("renders Remarcar button when canReschedule", () => {
		render(
			<AppointmentScheduleCardBookingActions
				appointment={base}
				isOnline={false}
				isPatient={true}
				canReschedule={true}
				userId="p1"
				onQrOpen={vi.fn()}
				onRescheduleOpen={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Remarcar/i }),
		).toBeInTheDocument();
	});

	it("calls onQrOpen when QR button is clicked", async () => {
		const onQrOpen = vi.fn();
		render(
			<AppointmentScheduleCardBookingActions
				appointment={base}
				isOnline={false}
				isPatient={true}
				canReschedule={false}
				userId="p1"
				onQrOpen={onQrOpen}
				onRescheduleOpen={vi.fn()}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: /QR Check-in/i }));
		expect(onQrOpen).toHaveBeenCalledOnce();
	});
});
