import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemSchedulingInfo } from "./ExamListItem/ExamListItemSchedulingInfo";

describe("ExamListItemSchedulingInfo", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		appointmentId: "apt-1",
		professionalId: "prof-1",
		professionalName: "Dr. Silva",
		patientId: "patient-1",
		patientName: "João",
		examName: "HEMOGRAMA_COMPLETO",
		instructions: null,
		status: "SCHEDULED",
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		createdAt: "2024-01-01T10:00:00Z",
		updatedAt: "2024-01-01T10:00:00Z",
		schedulingId: "sched-123",
		scheduledAt: "2024-12-25T14:30:00Z",
		labName: "Lab Central",
		labAddress: "Rua A, 123",
		labPhone: "(11) 3333-4444",
	};

	it("renders scheduling information section", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("Agendamento")).toBeInTheDocument();
	});

	it("displays scheduled date and time in pt-BR format", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		const dateText = screen.getByText(/25 de dezembro/);
		expect(dateText).toBeInTheDocument();
	});

	it("displays lab name", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("Lab Central")).toBeInTheDocument();
	});

	it("displays lab address with map pin icon", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("Rua A, 123")).toBeInTheDocument();
	});

	it("displays lab phone with phone icon", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("(11) 3333-4444")).toBeInTheDocument();
	});

	it("renders without lab address when not provided", () => {
		const examWithoutAddress = { ...mockExam, labAddress: null };

		render(<ExamListItemSchedulingInfo exam={examWithoutAddress} />);

		expect(screen.queryByText("Rua A, 123")).not.toBeInTheDocument();
		expect(screen.getByText("Lab Central")).toBeInTheDocument();
	});

	it("renders without lab phone when not provided", () => {
		const examWithoutPhone = { ...mockExam, labPhone: null };

		render(<ExamListItemSchedulingInfo exam={examWithoutPhone} />);

		expect(screen.queryByText("(11) 3333-4444")).not.toBeInTheDocument();
		expect(screen.getByText("Lab Central")).toBeInTheDocument();
	});

	it("renders container with muted background styling", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);

		const wrapper = container.querySelector("div");
		expect(wrapper).toHaveClass("bg-muted/50");
	});

	it("displays scheduling label with calendar icon", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);

		const icons = container.querySelectorAll("svg");
		expect(icons.length).toBeGreaterThan(0);
	});

	it("renders all required information together", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("Agendamento")).toBeInTheDocument();
		expect(screen.getByText("Lab Central")).toBeInTheDocument();
		expect(screen.getByText("Rua A, 123")).toBeInTheDocument();
		expect(screen.getByText("(11) 3333-4444")).toBeInTheDocument();
	});
});
