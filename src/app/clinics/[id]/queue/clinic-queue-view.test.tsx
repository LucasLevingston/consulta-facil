import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation");
vi.mock("@/components/clinic/hooks");
vi.mock("./use-clinic-queue");
vi.mock("date-fns");
vi.mock("date-fns/locale", () => ({
	ptBR: {},
}));
vi.mock("lucide-react", () => ({
	Users: () => <div data-testid="users-icon" />,
}));
vi.mock("@/components/clinics/queue/CheckInQrSection", () => ({
	CheckInQrSection: ({ clinicId }: { clinicId: string }) => (
		<div data-testid="qr-section">QR for {clinicId}</div>
	),
}));
vi.mock("@/components/clinics/queue/QueueCard", () => ({
	QueueCard: ({
		professionalName,
		specialty,
	}: {
		professionalName: string;
		specialty: string;
	}) => (
		<div data-testid="queue-card">
			{professionalName} - {specialty}
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

import { render, screen } from "@testing-library/react";
import { format } from "date-fns";
import { useParams } from "next/navigation";
import { useClinicById } from "@/components/clinic/hooks";
import { ClinicQueueView } from "./clinic-queue-view";
import { useClinicQueue } from "./use-clinic-queue";

describe("ClinicQueueView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(format).mockReturnValue("Monday, 24 de December de 2026");
	});

	it("renders suspense boundary", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useClinicById).mockReturnValue({ data: { name: "Test Clinic" } });
		vi.mocked(useClinicQueue).mockReturnValue({ data: [] });

		render(<ClinicQueueView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("extracts clinic id from params", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-456" });
		vi.mocked(useClinicById).mockReturnValue({ data: { name: "My Clinic" } });
		vi.mocked(useClinicQueue).mockReturnValue({ data: [] });

		render(<ClinicQueueView />);

		expect(useClinicById).toHaveBeenCalledWith("clinic-456");
		expect(useClinicQueue).toHaveBeenCalledWith("clinic-456");
	});

	it("displays clinic name from data", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useClinicById).mockReturnValue({
			data: { name: "Central Hospital" },
		});
		vi.mocked(useClinicQueue).mockReturnValue({ data: [] });

		render(<ClinicQueueView />);

		expect(screen.getByText("Central Hospital")).toBeInTheDocument();
	});

	it("displays empty queue message when no appointments", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useClinicById).mockReturnValue({ data: { name: "Test Clinic" } });
		vi.mocked(useClinicQueue).mockReturnValue({ data: [] });

		render(<ClinicQueueView />);

		expect(
			screen.getByText("Nenhum paciente na fila no momento."),
		).toBeInTheDocument();
		expect(screen.getByTestId("users-icon")).toBeInTheDocument();
	});

	it("displays QR section with clinic id", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-789" });
		vi.mocked(useClinicById).mockReturnValue({ data: { name: "Test Clinic" } });
		vi.mocked(useClinicQueue).mockReturnValue({ data: [] });

		render(<ClinicQueueView />);

		expect(screen.getByText("QR for clinic-789")).toBeInTheDocument();
	});

	it("groups appointments by professional", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useClinicById).mockReturnValue({ data: { name: "Test Clinic" } });
		vi.mocked(useClinicQueue).mockReturnValue({
			data: [
				{
					id: "appt-1",
					professionalId: "prof-1",
					professionalName: "Dr. Silva",
					specialty: "Cardiology",
					status: "CONFIRMED",
				},
				{
					id: "appt-2",
					professionalId: "prof-2",
					professionalName: "Dr. Santos",
					specialty: "Neurology",
					status: "CONFIRMED",
				},
			],
		});

		render(<ClinicQueueView />);

		expect(screen.getByText("Dr. Silva - Cardiology")).toBeInTheDocument();
		expect(screen.getByText("Dr. Santos - Neurology")).toBeInTheDocument();
	});

	it("renders formatted date", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useClinicById).mockReturnValue({ data: { name: "Test Clinic" } });
		vi.mocked(useClinicQueue).mockReturnValue({ data: [] });

		render(<ClinicQueueView />);

		expect(
			screen.getByText("Monday, 24 de December de 2026"),
		).toBeInTheDocument();
	});

	it("renders multiple queue cards for different professionals", () => {
		vi.mocked(useParams).mockReturnValue({ id: "clinic-123" });
		vi.mocked(useClinicById).mockReturnValue({ data: { name: "Test Clinic" } });
		vi.mocked(useClinicQueue).mockReturnValue({
			data: [
				{
					id: "appt-1",
					professionalId: "prof-1",
					professionalName: "Dr. Alice",
					specialty: "General",
				},
				{
					id: "appt-2",
					professionalId: "prof-2",
					professionalName: "Dr. Bob",
					specialty: "Dental",
				},
				{
					id: "appt-3",
					professionalId: "prof-3",
					professionalName: "Dr. Carol",
					specialty: "Optical",
				},
			],
		});

		render(<ClinicQueueView />);

		const queueCards = screen.getAllByTestId("queue-card");
		expect(queueCards).toHaveLength(3);
	});
});
