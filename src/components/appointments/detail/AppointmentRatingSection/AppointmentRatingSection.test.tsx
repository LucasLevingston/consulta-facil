import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/forms/Appointments/RateAppointmentForm", () => ({
	RateAppointmentForm: () => <div>RateForm</div>,
}));

import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentRatingSection } from "./AppointmentRatingSection";

const base = {
	id: "1",
	scheduledAt: "2025-06-15T14:30:00.000Z",
	status: "COMPLETED",
	rating: null,
	ratingComment: null,
} as unknown as AppointmentResponse;

describe("AppointmentRatingSection", () => {
	it("renders nothing when status is not COMPLETED", () => {
		const { container } = render(
			<AppointmentRatingSection
				appointment={{ ...base, status: "SCHEDULED" } as unknown as AppointmentResponse}
				canRate={true}
			/>,
		);
		expect(container.firstChild).toBeNull();
	});

	it("shows no-rating message when cannot rate and no rating", () => {
		render(
			<AppointmentRatingSection appointment={base} canRate={false} />,
		);
		expect(screen.getByText("Sem avaliação.")).toBeInTheDocument();
	});

	it("shows rate button when canRate and no rating", () => {
		render(
			<AppointmentRatingSection appointment={base} canRate={true} />,
		);
		expect(
			screen.getByRole("button", { name: /Avaliar consulta/i }),
		).toBeInTheDocument();
	});

	it("renders Avaliação heading when status is COMPLETED with rating", () => {
		render(
			<AppointmentRatingSection
				appointment={{ ...base, rating: 4 } as unknown as AppointmentResponse}
				canRate={false}
			/>,
		);
		expect(screen.getByText("Avaliação")).toBeInTheDocument();
	});

	it("renders rating comment when present", () => {
		render(
			<AppointmentRatingSection
				appointment={
					{
						...base,
						rating: 5,
						ratingComment: "Excelente profissional",
					} as unknown as AppointmentResponse
				}
				canRate={false}
			/>,
		);
		expect(screen.getByText(/Excelente profissional/)).toBeInTheDocument();
	});

	it("opens rate dialog when rate button is clicked", async () => {
		render(
			<AppointmentRatingSection appointment={base} canRate={true} />,
		);
		await userEvent.click(
			screen.getByRole("button", { name: /Avaliar consulta/i }),
		);
		expect(screen.getByText("RateForm")).toBeInTheDocument();
	});
});
