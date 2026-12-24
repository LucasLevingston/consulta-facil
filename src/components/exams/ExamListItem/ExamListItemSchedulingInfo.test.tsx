import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemSchedulingInfo } from "./ExamListItemSchedulingInfo";

vi.mock("lucide-react", () => ({
	CalendarClock: ({ className }: { className?: string }) => (
		<div className={className} data-testid="calendar-icon" />
	),
	MapPin: ({ className }: { className?: string }) => (
		<div className={className} data-testid="map-icon" />
	),
	Phone: ({ className }: { className?: string }) => (
		<div className={className} data-testid="phone-icon" />
	),
}));

describe("ExamListItemSchedulingInfo", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		appointmentId: "appt-1",
		professionalId: "prof-1",
		patientId: "patient-1",
		examName: "BLOOD_TEST",
		professionalName: "Dr. Silva",
		patientName: "João",
		instructions: "Jejum obrigatório",
		status: "SCHEDULED",
		labName: "Lab Central",
		labAddress: "Rua A, 123",
		labPhone: "11999999999",
		scheduledAt: "2025-12-24T10:00:00Z",
	};

	it("renders lab name", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText("Lab Central")).toBeInTheDocument();
	});

	it("renders scheduled date and time", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText(/24 de dezembro de 2025/)).toBeInTheDocument();
	});

	it("renders lab address when provided", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText("Rua A, 123")).toBeInTheDocument();
	});

	it("renders lab phone when provided", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText("11999999999")).toBeInTheDocument();
	});

	it("does not render address when not provided", () => {
		const examWithoutAddress = { ...mockExam, labAddress: null };
		render(<ExamListItemSchedulingInfo exam={examWithoutAddress} />);
		expect(screen.queryByText("Rua A, 123")).not.toBeInTheDocument();
	});

	it("does not render phone when not provided", () => {
		const examWithoutPhone = { ...mockExam, labPhone: null };
		render(<ExamListItemSchedulingInfo exam={examWithoutPhone} />);
		expect(screen.queryByText("11999999999")).not.toBeInTheDocument();
	});
});
