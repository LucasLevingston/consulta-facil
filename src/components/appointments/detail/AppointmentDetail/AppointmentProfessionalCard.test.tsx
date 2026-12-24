import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Stethoscope: () => <div data-testid="stethoscope-icon" />,
}));

vi.mock("@/components/ui/avatar", () => ({
	Avatar: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="avatar">{children}</div>
	),
	AvatarImage: ({ alt }: { alt: string }) => (
		<div data-testid="avatar-image" data-alt={alt} />
	),
	AvatarFallback: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="avatar-fallback">{children}</div>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-title">{children}</div>
	),
}));

vi.mock("@/utils/constants/profession-specialties", () => ({
	SPECIALTY_LABELS: {
		CARDIOLOGIA: "Cardiologia",
		PSICOLOGIA: "Psicologia",
	},
}));

import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentProfessionalCard } from "./AppointmentProfessionalCard";

describe("AppointmentProfessionalCard", () => {
	const mockAppointment: Partial<AppointmentResponse> = {
		id: "apt-1",
		professionalName: "Dr. Silva",
		specialty: "CARDIOLOGIA",
	};

	it("renders professional name", () => {
		render(
			<AppointmentProfessionalCard
				appointment={mockAppointment as AppointmentResponse}
			/>,
		);

		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
	});

	it("renders specialty label from SPECIALTY_LABELS", () => {
		render(
			<AppointmentProfessionalCard
				appointment={mockAppointment as AppointmentResponse}
			/>,
		);

		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
	});

	it("renders Profissional header with stethoscope icon", () => {
		render(
			<AppointmentProfessionalCard
				appointment={mockAppointment as AppointmentResponse}
			/>,
		);

		expect(screen.getByTestId("stethoscope-icon")).toBeInTheDocument();
		expect(screen.getByText("Profissional")).toBeInTheDocument();
	});

	it("displays avatar with professional name as alt text", () => {
		render(
			<AppointmentProfessionalCard
				appointment={mockAppointment as AppointmentResponse}
			/>,
		);

		const avatarImage = screen.getByTestId("avatar-image");
		expect(avatarImage.getAttribute("data-alt")).toBe("Dr. Silva");
	});

	it("renders specialty fallback when specialty is undefined", () => {
		const appointmentNoSpecialty: Partial<AppointmentResponse> = {
			...mockAppointment,
			specialty: undefined,
		};

		render(
			<AppointmentProfessionalCard
				appointment={appointmentNoSpecialty as AppointmentResponse}
			/>,
		);

		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
		expect(
			screen.queryByText(/Cardiologia|Psicologia/),
		).not.toBeInTheDocument();
	});
});
