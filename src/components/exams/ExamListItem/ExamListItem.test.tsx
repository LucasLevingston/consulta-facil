import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ExamListItemHeader", () => ({
	ExamListItemHeader: () => <div data-testid="exam-header">Header</div>,
}));

vi.mock("./ExamListItemPatientActions", () => ({
	ExamListItemPatientActions: () => (
		<div data-testid="patient-actions">Actions</div>
	),
}));

vi.mock("./ExamListItemReviewSection", () => ({
	ExamListItemReviewSection: () => (
		<div data-testid="review-section">Review</div>
	),
}));

vi.mock("./ExamListItemSchedulingInfo", () => ({
	ExamListItemSchedulingInfo: () => (
		<div data-testid="scheduling-info">Scheduling</div>
	),
}));

vi.mock("./useExamListItem", () => ({
	useExamListItem: () => ({
		cancelling: false,
		uploading: false,
		reviewing: false,
		showReviewForm: false,
		reviewNotes: "",
		fileInputRef: { current: null },
		setShowReviewForm: vi.fn(),
		setReviewNotes: vi.fn(),
		handleCancelScheduling: vi.fn(),
		handleUpload: vi.fn(),
		handleReview: vi.fn(),
	}),
}));

import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItem } from "./ExamListItem";

describe("ExamListItem", () => {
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

	it("renders exam card with header", () => {
		render(<ExamListItem exam={mockExam} isPatient isProfessional={false} />);
		expect(screen.getByTestId("exam-header")).toBeInTheDocument();
	});

	it("displays file download link when file is present", () => {
		const examWithFile = {
			...mockExam,
			fileUrl: "https://example.com/file.pdf",
			fileName: "results.pdf",
		};
		render(
			<ExamListItem exam={examWithFile} isPatient isProfessional={false} />,
		);
		expect(screen.getByText("results.pdf")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /results.pdf/i })).toHaveAttribute(
			"href",
			"https://example.com/file.pdf",
		);
	});

	it("displays professional notes when present", () => {
		const examWithNotes = {
			...mockExam,
			professionalNotes: "All tests normal",
		};
		render(
			<ExamListItem exam={examWithNotes} isPatient isProfessional={false} />,
		);
		expect(screen.getByText("All tests normal")).toBeInTheDocument();
		expect(screen.getByText("Observações do profissional")).toBeInTheDocument();
	});

	it("renders review section for professional", () => {
		render(<ExamListItem exam={mockExam} isPatient={false} isProfessional />);
		expect(screen.getByTestId("review-section")).toBeInTheDocument();
	});

	it("does not show patient actions for completed exam", () => {
		const completedExam = { ...mockExam, status: "REVIEWED" as const };
		render(
			<ExamListItem exam={completedExam} isPatient isProfessional={false} />,
		);
		expect(screen.queryByTestId("patient-actions")).not.toBeInTheDocument();
	});
});
