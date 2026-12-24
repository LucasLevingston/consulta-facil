import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	CheckCircle: () => null,
	Paperclip: () => null,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("./ExamListItemHeader", () => ({
	ExamListItemHeader: ({ statusLabel }: unknown) => (
		<div data-testid="exam-header">{statusLabel}</div>
	),
}));

vi.mock("./ExamListItemPatientActions", () => ({
	ExamListItemPatientActions: () => <div data-testid="patient-actions" />,
}));

vi.mock("./ExamListItemReviewSection", () => ({
	ExamListItemReviewSection: () => <div data-testid="review-section" />,
}));

vi.mock("./ExamListItemSchedulingInfo", () => ({
	ExamListItemSchedulingInfo: () => <div data-testid="scheduling-info" />,
}));

vi.mock("./useExamListItem", () => ({
	useExamListItem: () => ({
		cancelling: false,
		uploading: false,
		fileInputRef: { current: null },
		handleCancelScheduling: vi.fn(),
		handleUpload: vi.fn(),
		showReviewForm: false,
		setShowReviewForm: vi.fn(),
		reviewNotes: "",
		setReviewNotes: vi.fn(),
		reviewing: false,
		handleReview: vi.fn(),
	}),
}));

import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItem } from "./ExamListItem";

describe("ExamListItem", () => {
	const baseExam: ExamRequestResponse = {
		id: "exam-1",
		requestId: "request-1",
		status: "PENDING",
		examType: "Sangue",
		fileUrl: undefined,
		fileName: undefined,
		professionalNotes: undefined,
		labName: undefined,
		scheduledAt: undefined,
		reviewedAt: undefined,
		reviewNotes: undefined,
		createdAt: "2026-12-20T10:00:00Z",
		updatedAt: "2026-12-20T10:00:00Z",
	};

	it("renders Card wrapper", () => {
		render(
			<ExamListItem exam={baseExam} isPatient={true} isProfessional={false} />,
		);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("renders ExamListItemHeader with correct status label for PENDING", () => {
		render(
			<ExamListItem exam={baseExam} isPatient={true} isProfessional={false} />,
		);
		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("renders file link when fileUrl is present", () => {
		const examWithFile: ExamRequestResponse = {
			...baseExam,
			fileUrl: "https://example.com/file.pdf",
			fileName: "Resultado.pdf",
		};
		render(
			<ExamListItem
				exam={examWithFile}
				isPatient={true}
				isProfessional={false}
			/>,
		);
		const link = screen.getByRole("link");
		expect(link).toHaveAttribute("href", "https://example.com/file.pdf");
		expect(screen.getByText("Resultado.pdf")).toBeInTheDocument();
	});

	it("renders professional notes section when present", () => {
		const examWithNotes: ExamRequestResponse = {
			...baseExam,
			professionalNotes: "Resultado normal",
		};
		render(
			<ExamListItem
				exam={examWithNotes}
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByText("Observações do profissional")).toBeInTheDocument();
		expect(screen.getByText("Resultado normal")).toBeInTheDocument();
	});

	it("renders ReviewSection for all exam statuses", () => {
		render(
			<ExamListItem exam={baseExam} isPatient={true} isProfessional={true} />,
		);
		expect(screen.getByTestId("review-section")).toBeInTheDocument();
	});
});
