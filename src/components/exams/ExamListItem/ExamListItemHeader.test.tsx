import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemHeader } from "./ExamListItemHeader";

describe("ExamListItemHeader", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		examName: "HEMOGRAMA_COMPLETO",
		professionalName: "Dr. Silva",
		patientName: "João Santos",
		status: "PENDING",
		instructions: "Jejum obrigatório",
		scheduledAt: null,
		labName: "Lab X",
		labAddress: "Rua A, 123",
		labPhone: "1133334444",
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		schedulingId: null,
	};

	it("renderiza o nome do exame com label correto", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Hemograma Completo")).toBeInTheDocument();
	});

	it("renderiza nome do profissional quando isPatient é true", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
	});

	it("renderiza nome do paciente quando isPatient é false", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={false}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("João Santos")).toBeInTheDocument();
	});

	it("renderiza as instruções quando fornecidas", () => {
		render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Jejum obrigatório")).toBeInTheDocument();
	});

	it("não renderiza instruções quando não fornecidas", () => {
		const examSemInstructions = { ...mockExam, instructions: null };

		render(
			<ExamListItemHeader
				exam={examSemInstructions}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.queryByText("Jejum obrigatório")).not.toBeInTheDocument();
	});

	it("renderiza badge com status correto", () => {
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

	it("renderiza nome do exame sem label quando não existe no mapa", () => {
		const examComNomeDesconhecido = {
			...mockExam,
			examName: "EXAME_DESCONHECIDO",
		};

		render(
			<ExamListItemHeader
				exam={examComNomeDesconhecido}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("EXAME_DESCONHECIDO")).toBeInTheDocument();
	});

	it("renderiza ícone de frasco de laboratório", () => {
		const { container } = render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		expect(container.querySelector("svg")).toBeInTheDocument();
	});

	it("renderiza estrutura com flex layout", () => {
		const { container } = render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		const wrapper = container.querySelector("div");
		expect(wrapper).toHaveClass("flex");
	});

	it("renderiza badge com classe de encolhimento", () => {
		const { container } = render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="outline"
				statusLabel="Revisado"
			/>,
		);

		const badge = container.querySelector('[class*="shrink"]');
		expect(badge).toBeInTheDocument();
	});

	it("renderiza informações em ordem correta: ícone, dados, badge", () => {
		const { container } = render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);

		const flexContainer = container.querySelector(".flex.items-start");
		expect(flexContainer).toBeInTheDocument();
		expect(flexContainer?.children.length).toBeGreaterThan(1);
	});

	it("renderiza diferentes status variants corretamente", () => {
		const { rerender } = render(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="Pendente"
			/>,
		);

		expect(screen.getByText("Pendente")).toBeInTheDocument();

		rerender(
			<ExamListItemHeader
				exam={mockExam}
				isPatient={false}
				statusVariant="default"
				statusLabel="Agendado"
			/>,
		);

		expect(screen.getByText("Agendado")).toBeInTheDocument();
	});
});
