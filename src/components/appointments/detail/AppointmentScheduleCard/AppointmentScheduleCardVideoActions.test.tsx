import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	ExternalLink: () => null,
	Video: () => null,
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		children,
		onClick,
		disabled,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		disabled?: boolean;
	}) => (
		<button type="button" onClick={onClick} disabled={disabled}>
			{children}
		</button>
	),
}));

import type { AppointmentResponse } from "@/features/appointments";
import type { VideoRoom } from "@/features/video";
import { AppointmentScheduleCardVideoActions } from "./AppointmentScheduleCardVideoActions";

describe("AppointmentScheduleCardVideoActions", () => {
	const baseAppointment: Partial<AppointmentResponse> = {
		id: "appt-1",
		status: "CONFIRMED",
		meetLink: "https://meet.google.com/abc",
	};

	const baseVideoRoom: VideoRoom = {
		id: "room-1",
		url: "https://video.example.com",
	} as unknown as VideoRoom;

	it("renders meet link button when online and meetLink exists", () => {
		render(
			<AppointmentScheduleCardVideoActions
				appointment={baseAppointment as AppointmentResponse}
				isOnline={true}
				isPatient={true}
				isProfessional={false}
				videoRoom={undefined}
				onVideoStart={vi.fn()}
				generatingLink={false}
				creatingRoom={false}
				onGenerateMeetLink={vi.fn()}
				onStartVideoRoom={vi.fn()}
			/>,
		);
		expect(screen.getByText(/Entrar na consulta/)).toBeInTheDocument();
	});

	it("does not render meet link when offline", () => {
		render(
			<AppointmentScheduleCardVideoActions
				appointment={baseAppointment as AppointmentResponse}
				isOnline={false}
				isPatient={true}
				isProfessional={false}
				videoRoom={undefined}
				onVideoStart={vi.fn()}
				generatingLink={false}
				creatingRoom={false}
				onGenerateMeetLink={vi.fn()}
				onStartVideoRoom={vi.fn()}
			/>,
		);
		expect(screen.queryByText(/Entrar na consulta/)).not.toBeInTheDocument();
	});

	it("renders generate meet link button for professional without meetLink", () => {
		const appointment = {
			...baseAppointment,
			meetLink: undefined,
		} as AppointmentResponse;
		render(
			<AppointmentScheduleCardVideoActions
				appointment={appointment}
				isOnline={true}
				isPatient={false}
				isProfessional={true}
				videoRoom={undefined}
				onVideoStart={vi.fn()}
				generatingLink={false}
				creatingRoom={false}
				onGenerateMeetLink={vi.fn()}
				onStartVideoRoom={vi.fn()}
			/>,
		);
		expect(screen.getByText("Gerar link da videochamada")).toBeInTheDocument();
	});

	it("shows loading state on generate meet link button", () => {
		const appointment = {
			...baseAppointment,
			meetLink: undefined,
		} as AppointmentResponse;
		render(
			<AppointmentScheduleCardVideoActions
				appointment={appointment}
				isOnline={true}
				isPatient={false}
				isProfessional={true}
				videoRoom={undefined}
				onVideoStart={vi.fn()}
				generatingLink={true}
				creatingRoom={false}
				onGenerateMeetLink={vi.fn()}
				onStartVideoRoom={vi.fn()}
			/>,
		);
		expect(screen.getByText("Gerando...")).toBeInTheDocument();
	});

	it("renders start video room button for professional with CONFIRMED appointment", () => {
		render(
			<AppointmentScheduleCardVideoActions
				appointment={baseAppointment as AppointmentResponse}
				isOnline={true}
				isPatient={false}
				isProfessional={true}
				videoRoom={undefined}
				onVideoStart={vi.fn()}
				generatingLink={false}
				creatingRoom={false}
				onGenerateMeetLink={vi.fn()}
				onStartVideoRoom={vi.fn()}
			/>,
		);
		expect(screen.getByText("Iniciar teleconsulta")).toBeInTheDocument();
	});

	it("renders patient enter consultation button when videoRoom exists", () => {
		const appointment = {
			...baseAppointment,
			meetLink: undefined,
		} as AppointmentResponse;
		render(
			<AppointmentScheduleCardVideoActions
				appointment={appointment}
				isOnline={true}
				isPatient={true}
				isProfessional={false}
				videoRoom={baseVideoRoom}
				onVideoStart={vi.fn()}
				generatingLink={false}
				creatingRoom={false}
				onGenerateMeetLink={vi.fn()}
				onStartVideoRoom={vi.fn()}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		const consultButton = buttons.find(
			(btn) =>
				!btn.textContent?.includes("Entrar na consulta com link") &&
				btn.textContent?.includes("Entrar na consulta"),
		);
		expect(consultButton).toBeInTheDocument();
	});
});
