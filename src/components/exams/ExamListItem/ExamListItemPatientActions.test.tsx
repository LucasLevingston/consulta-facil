import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => (
		<a href={href} data-testid={`link-${href}`}>
			{children}
		</a>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		variant,
		size,
		className,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		disabled?: boolean;
		variant?: string;
		size?: string;
		className?: string;
	}) => (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			data-variant={variant}
			data-size={size}
			className={className}
		>
			{children}
		</button>
	),
}));

import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemPatientActions } from "./ExamListItemPatientActions";

describe("ExamListItemPatientActions", () => {
	const mockFileInputRef = { current: null };
	const mockOnUpload = vi.fn();
	const mockOnCancelScheduling = vi.fn();

	const baseExam: ExamRequestResponse = {
		id: "exam-1",
		status: "PENDING",
	} as ExamRequestResponse;

	it("renderiza link para escolher laboratório quando status é PENDING", () => {
		render(
			<ExamListItemPatientActions
				exam={baseExam}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);
		expect(screen.getByText("Escolher laboratório")).toBeInTheDocument();
		expect(screen.getByRole("link")).toHaveAttribute(
			"href",
			"/laboratories?examId=exam-1",
		);
	});

	it("não renderiza link quando status não é PENDING", () => {
		render(
			<ExamListItemPatientActions
				exam={{ ...baseExam, status: "SCHEDULED" }}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);
		expect(screen.queryByText("Escolher laboratório")).not.toBeInTheDocument();
	});

	it("renderiza botão de cancelamento quando status é SCHEDULED", () => {
		render(
			<ExamListItemPatientActions
				exam={{
					...baseExam,
					status: "SCHEDULED",
					schedulingId: "sched-1",
				}}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Cancelar agendamento/ }),
		).toBeInTheDocument();
	});

	it("chama onCancelScheduling ao clicar em Cancelar agendamento", async () => {
		render(
			<ExamListItemPatientActions
				exam={{
					...baseExam,
					status: "SCHEDULED",
					schedulingId: "sched-1",
				}}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);
		const cancelButton = screen.getByRole("button", {
			name: /Cancelar agendamento/,
		});
		await userEvent.click(cancelButton);
		expect(mockOnCancelScheduling).toHaveBeenCalled();
	});

	it("renderiza botão de envio de resultado", () => {
		render(
			<ExamListItemPatientActions
				exam={baseExam}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Enviar resultado/ }),
		).toBeInTheDocument();
	});

	it("renderiza input de arquivo escondido", () => {
		const { container } = render(
			<ExamListItemPatientActions
				exam={baseExam}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);
		const fileInput = container.querySelector("input[type='file']");
		expect(fileInput).toBeInTheDocument();
		expect(fileInput).toHaveClass("hidden");
		expect(fileInput).toHaveAttribute("accept", ".pdf,.jpg,.jpeg,.png");
	});

	it("mostra 'Cancelando...' quando cancelling é true", () => {
		render(
			<ExamListItemPatientActions
				exam={{
					...baseExam,
					status: "SCHEDULED",
					schedulingId: "sched-1",
				}}
				cancelling={true}
				uploading={false}
				fileInputRef={mockFileInputRef}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Cancelando/ }),
		).toBeInTheDocument();
	});

	it("mostra 'Enviando...' quando uploading é true", () => {
		render(
			<ExamListItemPatientActions
				exam={baseExam}
				cancelling={false}
				uploading={true}
				fileInputRef={mockFileInputRef}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Enviando/ }),
		).toBeInTheDocument();
	});
});
