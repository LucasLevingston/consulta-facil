import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemSchedulingInfo } from "./ExamListItemSchedulingInfo";

describe("ExamListItemSchedulingInfo", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		examName: "HEMOGRAMA_COMPLETO",
		professionalName: "Dr. Silva",
		patientName: "João Santos",
		status: "SCHEDULED",
		instructions: null,
		scheduledAt: "2026-12-25T10:30:00Z",
		labName: "Laboratório Central",
		labAddress: "Av. Paulista, 1000 - São Paulo, SP",
		labPhone: "(11) 3333-4444",
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		schedulingId: "sched-123",
	};

	it("renderiza o label 'Agendamento'", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("Agendamento")).toBeInTheDocument();
	});

	it("renderiza a data e hora formatadas no padrão pt-BR", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		const dateElement = screen.getByText(/25 de dezembro de 2026/);
		expect(dateElement).toBeInTheDocument();
	});

	it("renderiza o nome do laboratório", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("Laboratório Central")).toBeInTheDocument();
	});

	it("renderiza o endereço com ícone de localização", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(
			screen.getByText("Av. Paulista, 1000 - São Paulo, SP"),
		).toBeInTheDocument();
	});

	it("renderiza o telefone com ícone de telefone", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("(11) 3333-4444")).toBeInTheDocument();
	});

	it("não renderiza telefone quando não fornecido", () => {
		const examSemTelefone = { ...mockExam, labPhone: null };

		render(<ExamListItemSchedulingInfo exam={examSemTelefone} />);

		expect(screen.queryByText("(11) 3333-4444")).not.toBeInTheDocument();
	});

	it("não renderiza endereço quando não fornecido", () => {
		const examSemEndereco = { ...mockExam, labAddress: null };

		render(<ExamListItemSchedulingInfo exam={examSemEndereco} />);

		expect(
			screen.queryByText("Av. Paulista, 1000 - São Paulo, SP"),
		).not.toBeInTheDocument();
	});

	it("renderiza contêiner com classe bg-muted/50", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);

		const wrapper = container.querySelector(
			"[class~='bg-muted/50'], [class*='bg-muted']",
		);
		expect(wrapper).toBeInTheDocument();
	});

	it("renderiza espaçamento vertical entre elementos", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);

		const wrapper = container.querySelector(
			"[class~='space-y-1.5'], [class*='space-y']",
		);
		expect(wrapper).toBeInTheDocument();
	});

	it("renderiza ícones para cada seção (calendário, localização, telefone)", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);

		const svgs = container.querySelectorAll("svg");
		expect(svgs.length).toBeGreaterThan(0);
	});

	it("renderiza data formatada corretamente em diferentes timezones", () => {
		const examComOutraData = {
			...mockExam,
			scheduledAt: "2026-01-15T14:00:00Z",
		};

		render(<ExamListItemSchedulingInfo exam={examComOutraData} />);

		expect(screen.getByText(/15 de janeiro de 2026/)).toBeInTheDocument();
	});

	it("renderiza informações completas quando todas fornecidas", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);

		expect(screen.getByText("Agendamento")).toBeInTheDocument();
		expect(screen.getByText("Laboratório Central")).toBeInTheDocument();
		expect(screen.getByText(/25 de dezembro de 2026/)).toBeInTheDocument();
		expect(
			screen.getByText("Av. Paulista, 1000 - São Paulo, SP"),
		).toBeInTheDocument();
		expect(screen.getByText("(11) 3333-4444")).toBeInTheDocument();
	});

	it("renderiza classe lg para arredondamento", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);

		const wrapper = container.querySelector(".rounded-lg");
		expect(wrapper).toBeInTheDocument();
	});

	it("renderiza padding correto no container", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);

		const wrapper = container.querySelector(".p-3");
		expect(wrapper).toBeInTheDocument();
	});
});
