import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemHeader } from "./ExamListItemHeader";

vi.mock("lucide-react", () => ({
	FlaskConical: () => <span>FlaskIcon</span>,
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({ children, variant, className }: Record<string, unknown>) => (
		<span className={`badge ${variant} ${className}`}>{children}</span>
	),
}));

vi.mock("@/utils/constants/exam-types", () => ({
	EXAM_TYPE_LABELS: {
		"COVID-19": "Teste COVID-19",
		BLOOD_TEST: "Exame de Sangue",
	},
}));

describe("ExamListItemHeader", () => {
	const mockExam: ExamRequestResponse = {
		id: "1",
		examName: "COVID-19",
		patientName: "João Silva",
		professionalName: "Dr. Carlos",
		instructions: "Jejum de 8 horas",
		status: "pending",
		createdAt: "2024-01-01",
	};

	it("should render flask icon", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("FlaskIcon")).toBeInTheDocument();
	});

	it("should render exam name with label when available", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Teste COVID-19")).toBeInTheDocument();
	});

	it("should fallback to exam name when label not available", () => {
		const examWithoutLabel: ExamRequestResponse = {
			...mockExam,
			examName: "UNKNOWN_EXAM",
		};
		render(
			<ExamListItemHeader
				exam={examWithoutLabel}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("UNKNOWN_EXAM")).toBeInTheDocument();
	});

	it("should show professional name when isPatient is true", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Dr. Carlos")).toBeInTheDocument();
	});

	it("should show patient name when isPatient is false", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={false}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("João Silva")).toBeInTheDocument();
	});

	it("should render status badge with correct variant", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);
		const badge = screen.getByText("Pendente");
		expect(badge).toHaveClass("secondary");
	});

	it("should render status label text", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Concluído"
			/>,
		);
		expect(screen.getByText("Concluído")).toBeInTheDocument();
	});

	it("should render instructions when provided", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Jejum de 8 horas")).toBeInTheDocument();
	});

	it("should not render instructions when not provided", () => {
		const examWithoutInstructions: ExamRequestResponse = {
			...mockExam,
			instructions: undefined,
		};
		render(
			<ExamListItemHeader
				exam={examWithoutInstructions}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.queryByText("Jejum de 8 horas")).not.toBeInTheDocument();
	});

	it("should render all text elements in proper structure", () => {
		const { container } = render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="outline"
				statusLabel="Aguardando"
			/>,
		);
		const headerDiv = container.querySelector("div");
		expect(headerDiv).toHaveClass("flex");
	});

	it("should apply shrink-0 class to badge for layout", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		const badge = screen.getByText("Pendente");
		expect(badge).toHaveClass("shrink-0");
	});
});
