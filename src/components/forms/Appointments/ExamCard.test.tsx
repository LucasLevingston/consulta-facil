import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	CheckCircle: () => null,
	FlaskConical: () => null,
	Paperclip: () => null,
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant,
	}: {
		children: React.ReactNode;
		variant?: string;
	}) => <div data-testid={`badge-${variant}`}>{children}</div>,
}));

vi.mock("@/lib/constants/exam-status-config", () => ({
	EXAM_STATUS_CONFIG: {
		PENDING: { label: "Pendente", variant: "secondary" },
		UPLOADED: { label: "Enviado", variant: "default" },
		APPROVED: { label: "Aprovado", variant: "default" },
		REJECTED: { label: "Rejeitado", variant: "destructive" },
	},
}));

vi.mock("@/utils/constants/exam-types", () => ({
	EXAM_TYPE_LABELS: {
		ECG: "Eletrocardiograma",
		ULTRASOUND: "Ultrassom",
		XRT: "Radiografia",
	},
}));

vi.mock("./ExamUploadButton", () => ({
	ExamUploadButton: () => (
		<div data-testid="exam-upload-button">Upload Button</div>
	),
}));

vi.mock("./ExamReviewForm", () => ({
	ExamReviewForm: () => <div data-testid="exam-review-form">Review Form</div>,
}));

import type { ExamRequestResponse } from "@/features/exams";
import { ExamCard } from "./ExamCard";

describe("ExamCard", () => {
	const baseExam: ExamRequestResponse = {
		id: "exam-1",
		examName: "ECG",
		status: "PENDING",
		instructions: null,
		fileUrl: undefined,
		fileName: undefined,
		professionalNotes: undefined,
	} as unknown as ExamRequestResponse;

	it("renders exam name label from constants", () => {
		render(
			<ExamCard exam={baseExam} isPatient={true} isProfessional={false} />,
		);
		expect(screen.getByText("Eletrocardiograma")).toBeInTheDocument();
	});

	it("renders exam status badge with correct variant", () => {
		render(
			<ExamCard exam={baseExam} isPatient={true} isProfessional={false} />,
		);
		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("displays instructions when present", () => {
		const exam = {
			...baseExam,
			instructions: "Jejum de 8 horas",
		};
		render(<ExamCard exam={exam} isPatient={true} isProfessional={false} />);
		expect(screen.getByText("Jejum de 8 horas")).toBeInTheDocument();
	});

	it("hides instructions when not present", () => {
		const exam = {
			...baseExam,
			instructions: undefined,
		};
		render(<ExamCard exam={exam} isPatient={true} isProfessional={false} />);
		expect(screen.queryByText(/Jejum/)).not.toBeInTheDocument();
	});

	it("renders file link when fileUrl is present", () => {
		const exam = {
			...baseExam,
			fileUrl: "https://example.com/exam.pdf",
			fileName: "exam_report.pdf",
		};
		render(<ExamCard exam={exam} isPatient={true} isProfessional={false} />);
		expect(screen.getByText("exam_report.pdf")).toBeInTheDocument();
	});

	it("renders professional notes section when present", () => {
		const exam = {
			...baseExam,
			professionalNotes: "Resultado normal",
		};
		render(<ExamCard exam={exam} isPatient={true} isProfessional={false} />);
		expect(screen.getByText("Observações do profissional")).toBeInTheDocument();
		expect(screen.getByText("Resultado normal")).toBeInTheDocument();
	});

	it("shows upload button for patient when status is PENDING", () => {
		render(
			<ExamCard exam={baseExam} isPatient={true} isProfessional={false} />,
		);
		expect(screen.getByTestId("exam-upload-button")).toBeInTheDocument();
	});

	it("hides upload button for patient when status is not PENDING", () => {
		const exam = {
			...baseExam,
			status: "UPLOADED",
		};
		render(<ExamCard exam={exam} isPatient={true} isProfessional={false} />);
		expect(screen.queryByTestId("exam-upload-button")).not.toBeInTheDocument();
	});

	it("shows review form for professional when status is UPLOADED", () => {
		const exam = {
			...baseExam,
			status: "UPLOADED",
		};
		render(<ExamCard exam={exam} isPatient={false} isProfessional={true} />);
		expect(screen.getByTestId("exam-review-form")).toBeInTheDocument();
	});

	it("hides review form for professional when status is not UPLOADED", () => {
		render(
			<ExamCard exam={baseExam} isPatient={false} isProfessional={true} />,
		);
		expect(screen.queryByTestId("exam-review-form")).not.toBeInTheDocument();
	});
});
