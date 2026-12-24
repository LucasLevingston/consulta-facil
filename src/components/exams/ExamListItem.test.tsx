import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItem } from "./ExamListItem";

// Mock the actual ExamListItem component and its dependencies
vi.mock("./ExamListItem/ExamListItem", () => ({
	ExamListItem: ({ exam, isPatient }: Record<string, unknown>) => (
		<div data-testid="exam-list-item">
			<div>Exam: {(exam as ExamRequestResponse).id}</div>
			<div>Patient view: {String(isPatient)}</div>
		</div>
	),
}));

describe("ExamListItem (barrel export)", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-123",
		appointmentId: "apt-456",
		status: "PENDING",
		createdAt: "2024-01-01T10:00:00Z",
		fileUrl: null,
		fileName: null,
		labName: null,
		professionalNotes: null,
		requestedBy: "PROFESSIONAL",
		externalRequestId: null,
	};

	it("renders the ExamListItem component", () => {
		render(
			<ExamListItem exam={mockExam} isPatient={true} isProfessional={false} />,
		);

		expect(screen.getByTestId("exam-list-item")).toBeInTheDocument();
	});

	it("passes exam prop correctly", () => {
		render(
			<ExamListItem exam={mockExam} isPatient={true} isProfessional={false} />,
		);

		expect(screen.getByText("Exam: exam-123")).toBeInTheDocument();
	});

	it("passes isPatient as true", () => {
		render(
			<ExamListItem exam={mockExam} isPatient={true} isProfessional={false} />,
		);

		expect(screen.getByText("Patient view: true")).toBeInTheDocument();
	});

	it("passes isPatient as false", () => {
		render(
			<ExamListItem exam={mockExam} isPatient={false} isProfessional={true} />,
		);

		expect(screen.getByText("Patient view: false")).toBeInTheDocument();
	});

	it("renders with different exam statuses", () => {
		const uploadedExam = { ...mockExam, status: "UPLOADED" as const };

		render(
			<ExamListItem
				exam={uploadedExam}
				isPatient={true}
				isProfessional={false}
			/>,
		);

		expect(screen.getByTestId("exam-list-item")).toBeInTheDocument();
	});
});
