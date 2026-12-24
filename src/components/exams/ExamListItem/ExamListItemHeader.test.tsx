import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemHeader } from "./ExamListItemHeader";

describe("ExamListItemHeader", () => {
	const mockExam: ExamRequestResponse = {
		id: "1",
		examName: "BLOOD_TEST",
		professionalName: "Dr. Smith",
		patientName: "John Doe",
		status: "PENDING",
		instructions: "Fast for 8 hours",
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		labName: null,
		scheduledDate: null,
	};

	it("renders exam name and professional name when patient view", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("BLOOD_TEST")).toBeInTheDocument();
		expect(screen.getByText("Dr. Smith")).toBeInTheDocument();
	});

	it("renders patient name when professional view", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={false}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("John Doe")).toBeInTheDocument();
		expect(screen.queryByText("Dr. Smith")).not.toBeInTheDocument();
	});

	it("renders instructions when present", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Fast for 8 hours")).toBeInTheDocument();
	});

	it("does not render instructions when not present", () => {
		const examNoInstructions = { ...mockExam, instructions: null };
		render(
			<ExamListItemHeader
				exam={examNoInstructions}
				isPatient
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.queryByText("Fast for 8 hours")).not.toBeInTheDocument();
	});

	it("renders status badge with correct label", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient
				statusVariant="outline"
				statusLabel="Analisado"
			/>,
		);
		expect(screen.getByText("Analisado")).toBeInTheDocument();
	});
});
