import { render, screen } from "@testing-library/react";
import { useParams } from "next/navigation";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useClinicById } from "@/components/clinic/hooks";
import { ClinicQueueView } from "./clinic-queue-view";
import { useClinicQueue } from "./use-clinic-queue";

vi.mock("next/navigation");
vi.mock("@/components/clinic/hooks");
vi.mock("./use-clinic-queue");
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));
vi.mock("@/components/clinics/queue/CheckInQrSection", () => ({
	CheckInQrSection: () => <div data-testid="checkin-qr-section" />,
}));
vi.mock("@/components/clinics/queue/QueueCard", () => ({
	QueueCard: ({
		professionalName,
		specialty,
	}: {
		professionalName: string;
		specialty?: string;
	}) => (
		<div data-testid="queue-card">
			{professionalName} - {specialty}
		</div>
	),
}));

const mockUseParams = vi.mocked(useParams);
const mockUseClinicById = vi.mocked(useClinicById);
const mockUseClinicQueue = vi.mocked(useClinicQueue);

describe("ClinicQueueView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("should render clinic queue view", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseClinicById.mockReturnValue({
			data: { name: "Clinic Test" },
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicById>);
		mockUseClinicQueue.mockReturnValue({
			data: [],
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicQueue>);

		render(<ClinicQueueView />);

		expect(screen.getByText(/Clinic Test/i)).toBeInTheDocument();
	});

	it("should render empty queue message when no appointments", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseClinicById.mockReturnValue({
			data: { name: "Clinic Test" },
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicById>);
		mockUseClinicQueue.mockReturnValue({
			data: [],
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicQueue>);

		render(<ClinicQueueView />);

		expect(
			screen.getByText(/Nenhum paciente na fila no momento/i),
		).toBeInTheDocument();
	});

	it("should render queue cards grouped by professional", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseClinicById.mockReturnValue({
			data: { name: "Clinic Test" },
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicById>);
		mockUseClinicQueue.mockReturnValue({
			data: [
				{
					id: "appt-1",
					professionalId: "prof-1",
					professionalName: "Dr. Silva",
					specialty: "Cardiologia",
				},
				{
					id: "appt-2",
					professionalId: "prof-1",
					professionalName: "Dr. Silva",
					specialty: "Cardiologia",
				},
				{
					id: "appt-3",
					professionalId: "prof-2",
					professionalName: "Dr. Santos",
					specialty: "Dermatologia",
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicQueue>);

		render(<ClinicQueueView />);

		const queueCards = screen.getAllByTestId("queue-card");
		expect(queueCards).toHaveLength(2);
		expect(queueCards[0]).toHaveTextContent("Dr. Silva");
		expect(queueCards[1]).toHaveTextContent("Dr. Santos");
	});

	it("should display current date in Portuguese format", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseClinicById.mockReturnValue({
			data: { name: "Clinic Test" },
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicById>);
		mockUseClinicQueue.mockReturnValue({
			data: [],
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicQueue>);

		render(<ClinicQueueView />);

		expect(screen.getByText(/de/)).toBeInTheDocument();
	});

	it("should render checkin qr section", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseClinicById.mockReturnValue({
			data: { name: "Clinic Test" },
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicById>);
		mockUseClinicQueue.mockReturnValue({
			data: [],
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicQueue>);

		render(<ClinicQueueView />);

		expect(screen.getByTestId("checkin-qr-section")).toBeInTheDocument();
	});

	it("should handle appointments with missing professional info", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseClinicById.mockReturnValue({
			data: { name: "Clinic Test" },
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicById>);
		mockUseClinicQueue.mockReturnValue({
			data: [
				{
					id: "appt-1",
					professionalId: undefined,
					professionalName: undefined,
					specialty: undefined,
				},
			],
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicQueue>);

		render(<ClinicQueueView />);

		expect(screen.getByTestId("queue-card")).toHaveTextContent("Profissional");
	});

	it("should display auto-update notice", () => {
		mockUseParams.mockReturnValue({ id: "clinic-123" });
		mockUseClinicById.mockReturnValue({
			data: { name: "Clinic Test" },
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicById>);
		mockUseClinicQueue.mockReturnValue({
			data: [],
			isLoading: false,
		} as unknown as ReturnType<typeof useClinicQueue>);

		render(<ClinicQueueView />);

		expect(
			screen.getByText(/Atualizado automaticamente a cada 30 segundos/i),
		).toBeInTheDocument();
	});
});
