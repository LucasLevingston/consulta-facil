import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemHeader } from "./ExamListItem/ExamListItemHeader";

describe("ExamListItemHeader", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		appointmentId: "apt-1",
		professionalId: "prof-1",
		professionalName: "Dr. Silva",
		patientId: "patient-1",
		patientName: "João",
		examName: "HEMOGRAMA_COMPLETO",
		instructions: "Jejum obrigatório",
		status: "PENDING",
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		createdAt: "2024-01-01T10:00:00Z",
		updatedAt: "2024-01-01T10:00:00Z",
		schedulingId: null,
		scheduledAt: null,
		labName: null,
		labAddress: null,
		labPhone: null,
	};

	it("renders exam type label correctly", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Hemograma Completo")).toBeInTheDocument();
	});

	it("displays professional name when patient view", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
	});

	it("displays patient name when professional view", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={false}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("João")).toBeInTheDocument();
	});

	it("renders instructions when present", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Jejum obrigatório")).toBeInTheDocument();
	});

	it("does not render instructions when absent", () => {
		const examWithoutInstructions = {
			...mockExam,
			instructions: null,
		};

		render(
			<ExamListItemHeader
				exam={examWithoutInstructions}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.queryByText("Jejum obrigatório")).not.toBeInTheDocument();
	});

	it("renders status badge with correct label", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("renders unknown exam names as-is", () => {
		const examWithUnknownType = {
			...mockExam,
			examName: "UNKNOWN_EXAM_TYPE",
		};

		render(
			<ExamListItemHeader
				exam={examWithUnknownType}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("UNKNOWN_EXAM_TYPE")).toBeInTheDocument();
	});

	it("renders icon element", () => {
		const { container } = render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		const svgElements = container.querySelectorAll("svg");
		expect(svgElements.length).toBeGreaterThan(0);
	});

	it("renders exam name, person name and status together", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Hemograma Completo")).toBeInTheDocument();
		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});
});
