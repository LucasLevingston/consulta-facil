import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemSchedulingInfo } from "./ExamListItemSchedulingInfo";

describe("ExamListItemSchedulingInfo", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		appointmentId: "appt-1",
		professionalId: "prof-1",
		professionalName: "Dr. João",
		patientId: "patient-1",
		patientName: "Maria",
		examName: "Hemograma",
		instructions: null,
		status: "scheduled",
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		createdAt: null,
		updatedAt: null,
		schedulingId: "sched-1",
		scheduledAt: "2024-12-28T10:00:00Z",
		labName: "Laboratório Central",
		labAddress: "Rua A, 123, Centro",
		labPhone: "(11) 3000-0000",
	};

	it("renderiza o título 'Agendamento'", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText("Agendamento")).toBeInTheDocument();
	});

	it("renderiza o nome do laboratório", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText("Laboratório Central")).toBeInTheDocument();
	});

	it("renderiza a data e hora agendada formatada em pt-BR", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		const dateTimeText = screen.getByText(/dezembro de 2024/);
		expect(dateTimeText).toBeInTheDocument();
	});

	it("renderiza o endereço do laboratório com ícone de localização", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText("Rua A, 123, Centro")).toBeInTheDocument();
	});

	it("renderiza o telefone do laboratório com ícone de telefone", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText("(11) 3000-0000")).toBeInTheDocument();
	});

	it("não renderiza data quando scheduledAt é null", () => {
		const examWithoutSchedule = {
			...mockExam,
			scheduledAt: null,
		};
		render(<ExamListItemSchedulingInfo exam={examWithoutSchedule} />);
		expect(screen.queryByText(/2024/)).not.toBeInTheDocument();
	});

	it("não renderiza endereço quando labAddress é null", () => {
		const examWithoutAddress = {
			...mockExam,
			labAddress: null,
		};
		render(<ExamListItemSchedulingInfo exam={examWithoutAddress} />);
		expect(screen.queryByText(/Rua A/)).not.toBeInTheDocument();
	});

	it("não renderiza telefone quando labPhone é null", () => {
		const examWithoutPhone = {
			...mockExam,
			labPhone: null,
		};
		render(<ExamListItemSchedulingInfo exam={examWithoutPhone} />);
		expect(screen.queryByText(/3000-0000/)).not.toBeInTheDocument();
	});

	it("renderiza informações completas quando todos os campos estão presentes", () => {
		render(<ExamListItemSchedulingInfo exam={mockExam} />);
		expect(screen.getByText("Agendamento")).toBeInTheDocument();
		expect(screen.getByText("Laboratório Central")).toBeInTheDocument();
		expect(screen.getByText("Rua A, 123, Centro")).toBeInTheDocument();
		expect(screen.getByText("(11) 3000-0000")).toBeInTheDocument();
	});

	it("aplica estilos de fundo muted ao container", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);
		const divElement = container.querySelector("div");
		expect(divElement?.className).toMatch(/bg-muted/);
		expect(divElement?.className).toMatch(/rounded-lg/);
	});

	it("renderiza o ícone de calendário para o agendamento", () => {
		const { container } = render(
			<ExamListItemSchedulingInfo exam={mockExam} />,
		);
		const svgs = container.querySelectorAll("svg");
		expect(svgs.length).toBeGreaterThan(0);
	});
});
