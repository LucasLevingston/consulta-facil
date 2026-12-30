import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { RefObject } from "react";
import { describe, expect, it, vi } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemPatientActions } from "./ExamListItemPatientActions";

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => <a href={href}>{children}</a>,
}));

describe("ExamListItemPatientActions", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		examName: "HEMOGRAMA_COMPLETO",
		professionalName: "Dr. Silva",
		patientName: "João Santos",
		status: "PENDING",
		instructions: null,
		scheduledAt: null,
		labName: "Lab X",
		labAddress: "Rua A, 123",
		labPhone: "1133334444",
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		schedulingId: null,
	};

	const mockFileInputRef: RefObject<HTMLInputElement | null> = {
		current: null,
	};

	const defaultProps = {
		exam: mockExam,
		cancelling: false,
		uploading: false,
		fileInputRef: mockFileInputRef,
		onCancelScheduling: vi.fn(),
		onUpload: vi.fn(),
	};

	it("renderiza botão 'Escolher laboratório' quando status é PENDING", () => {
		render(<ExamListItemPatientActions {...defaultProps} />);

		expect(screen.getByText("Escolher laboratório")).toBeInTheDocument();
	});

	it("não renderiza botão 'Escolher laboratório' quando status não é PENDING", () => {
		const examScheduled = { ...mockExam, status: "SCHEDULED" as const };

		render(
			<ExamListItemPatientActions {...defaultProps} exam={examScheduled} />,
		);

		expect(screen.queryByText("Escolher laboratório")).not.toBeInTheDocument();
	});

	it("renderiza link para laboratories com examId correto", () => {
		render(<ExamListItemPatientActions {...defaultProps} />);

		const link = screen.getByRole("link", {
			name: /Escolher laboratório/i,
		});
		expect(link).toHaveAttribute("href", `/laboratories?examId=${mockExam.id}`);
	});

	it("renderiza botão 'Cancelar agendamento' quando status é SCHEDULED com schedulingId", () => {
		const examScheduled = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions {...defaultProps} exam={examScheduled} />,
		);

		expect(screen.getByText("Cancelar agendamento")).toBeInTheDocument();
	});

	it("não renderiza botão 'Cancelar agendamento' quando status é SCHEDULED sem schedulingId", () => {
		const examScheduled = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: null,
		};

		render(
			<ExamListItemPatientActions {...defaultProps} exam={examScheduled} />,
		);

		expect(screen.queryByText("Cancelar agendamento")).not.toBeInTheDocument();
	});

	it("chama onCancelScheduling quando botão cancelamento é clicado", async () => {
		const onCancelScheduling = vi.fn();
		const user = userEvent.setup();
		const examScheduled = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions
				{...defaultProps}
				exam={examScheduled}
				onCancelScheduling={onCancelScheduling}
			/>,
		);

		await user.click(screen.getByText("Cancelar agendamento"));

		expect(onCancelScheduling).toHaveBeenCalled();
	});

	it("desabilita botão cancelamento quando cancelling é true", () => {
		const examScheduled = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions
				{...defaultProps}
				exam={examScheduled}
				cancelling={true}
			/>,
		);

		expect(screen.getByRole("button", { name: /Cancelando/i })).toBeDisabled();
	});

	it("renderiza 'Cancelando...' quando cancelling é true", () => {
		const examScheduled = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions
				{...defaultProps}
				exam={examScheduled}
				cancelling={true}
			/>,
		);

		expect(screen.getByText("Cancelando...")).toBeInTheDocument();
	});

	it("renderiza input file hidden com atributos corretos", () => {
		const { container } = render(
			<ExamListItemPatientActions {...defaultProps} />,
		);

		const fileInput = container.querySelector("input[type='file']");
		expect(fileInput).toBeInTheDocument();
		expect(fileInput).toHaveClass("hidden");
		expect(fileInput).toHaveAttribute("accept", ".pdf,.jpg,.jpeg,.png");
	});

	it("renderiza botão 'Enviar resultado'", () => {
		render(<ExamListItemPatientActions {...defaultProps} />);

		expect(screen.getByText("Enviar resultado")).toBeInTheDocument();
	});

	it("não renderiza 'Enviar resultado' quando status é REVIEWED", () => {
		render(
			<ExamListItemPatientActions
				{...defaultProps}
				exam={{ ...mockExam, status: "REVIEWED" as const }}
			/>,
		);

		expect(screen.queryByText("Enviar resultado")).not.toBeInTheDocument();
		expect(
			screen.queryByRole("button", { name: /Enviar resultado/i }),
		).toBeNull();
	});

	it("desabilita botão enviar quando uploading é true", () => {
		render(<ExamListItemPatientActions {...defaultProps} uploading={true} />);

		expect(screen.getByRole("button", { name: /Enviando/i })).toBeDisabled();
	});

	it("renderiza 'Enviando...' quando uploading é true", () => {
		render(<ExamListItemPatientActions {...defaultProps} uploading={true} />);

		expect(screen.getByText("Enviando...")).toBeInTheDocument();
	});

	it("renderiza botão enviar resultado com atributos corretos", () => {
		render(<ExamListItemPatientActions {...defaultProps} />);

		const uploadButton = screen.getByRole("button", {
			name: /Enviar resultado/i,
		});
		expect(uploadButton).toBeInTheDocument();
		expect(uploadButton).not.toBeDisabled();
	});

	it("renderiza contêiner com gap entre botões", () => {
		const { container } = render(
			<ExamListItemPatientActions {...defaultProps} />,
		);

		const wrapper = container.querySelector(".flex.flex-wrap.gap-2");
		expect(wrapper).toBeInTheDocument();
	});

	it("renderiza múltiplos botões quando status é SCHEDULED com schedulingId", () => {
		const examScheduled = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions {...defaultProps} exam={examScheduled} />,
		);

		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThanOrEqual(2);
	});

	it("renderiza ícones nos botões", () => {
		const { container } = render(
			<ExamListItemPatientActions {...defaultProps} />,
		);

		const svgs = container.querySelectorAll("svg");
		expect(svgs.length).toBeGreaterThan(0);
	});

	it("renderiza múltiplos botões quando status é PENDING", () => {
		render(<ExamListItemPatientActions {...defaultProps} />);

		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThan(0);
	});

	it("renderiza botão laboratório como link", () => {
		render(<ExamListItemPatientActions {...defaultProps} />);

		const labButton = screen.getByRole("link", {
			name: /Escolher laboratório/i,
		});
		expect(labButton).toHaveAttribute("href");
	});

	it("renderiza botão cancelamento com ícone X", () => {
		const examScheduled = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions {...defaultProps} exam={examScheduled} />,
		);

		const cancelButton = screen.getByRole("button", {
			name: /Cancelar agendamento/i,
		});
		expect(cancelButton).toBeInTheDocument();
	});
});
