import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemPatientActions } from "./ExamListItem/ExamListItemPatientActions";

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
		appointmentId: "apt-1",
		professionalId: "prof-1",
		professionalName: "Dr. Silva",
		patientId: "patient-1",
		patientName: "João",
		examName: "HEMOGRAMA_COMPLETO",
		instructions: null,
		status: "PENDING",
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		createdAt: "2024-01-01T10:00:00Z",
		updatedAt: "2024-01-01T10:00:00Z",
		schedulingId: null,
		scheduledAt: null,
		labName: null,
		labAddress: null,
		labPhone: null,
	};

	it("renders choose laboratory button for PENDING status", () => {
		const fileInputRef = createRef<HTMLInputElement>();

		render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		expect(
			screen.getByRole("link", { name: /escolher laboratório/i }),
		).toHaveAttribute("href", "/laboratories?examId=exam-1");
	});

	it("does not render cancel button for PENDING status", () => {
		const fileInputRef = createRef<HTMLInputElement>();

		render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		expect(
			screen.queryByRole("button", { name: /cancelar agendamento/i }),
		).not.toBeInTheDocument();
	});

	it("renders cancel button for SCHEDULED status", () => {
		const fileInputRef = createRef<HTMLInputElement>();
		const scheduledExam = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions
				exam={scheduledExam}
				cancelling={false}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		expect(
			screen.getByRole("button", { name: /cancelar agendamento/i }),
		).toBeInTheDocument();
	});

	it("renders upload result button", () => {
		const fileInputRef = createRef<HTMLInputElement>();

		render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		expect(
			screen.getByRole("button", { name: /enviar resultado/i }),
		).toBeInTheDocument();
	});

	it("disables cancel button when cancelling is true", () => {
		const fileInputRef = createRef<HTMLInputElement>();
		const scheduledExam = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions
				exam={scheduledExam}
				cancelling={true}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		const cancelButton = screen.getByRole("button", {
			name: /cancelando/i,
		});
		expect(cancelButton).toBeDisabled();
	});

	it("disables upload button when uploading is true", () => {
		const fileInputRef = createRef<HTMLInputElement>();

		render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={true}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		const uploadButton = screen.getByRole("button", {
			name: /enviando/i,
		});
		expect(uploadButton).toBeDisabled();
	});

	it("shows loading text when cancelling", () => {
		const fileInputRef = createRef<HTMLInputElement>();
		const scheduledExam = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions
				exam={scheduledExam}
				cancelling={true}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		expect(screen.getByText("Cancelando...")).toBeInTheDocument();
	});

	it("shows loading text when uploading", () => {
		const fileInputRef = createRef<HTMLInputElement>();

		render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={true}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		expect(screen.getByText("Enviando...")).toBeInTheDocument();
	});

	it("calls onCancelScheduling when cancel button clicked", async () => {
		const user = userEvent.setup();
		const fileInputRef = createRef<HTMLInputElement>();
		const onCancelScheduling = vi.fn();
		const scheduledExam = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-123",
		};

		render(
			<ExamListItemPatientActions
				exam={scheduledExam}
				cancelling={false}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={onCancelScheduling}
				onUpload={() => {}}
			/>,
		);

		const cancelButton = screen.getByRole("button", {
			name: /cancelar agendamento/i,
		});
		await user.click(cancelButton);

		expect(onCancelScheduling).toHaveBeenCalled();
	});

	it("renders hidden file input", () => {
		const fileInputRef = createRef<HTMLInputElement>();

		const { container } = render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		const fileInput = container.querySelector('input[type="file"]');
		expect(fileInput).toHaveClass("hidden");
		expect(fileInput).toHaveAttribute("accept", ".pdf,.jpg,.jpeg,.png");
	});

	it("renders flex button container", () => {
		const fileInputRef = createRef<HTMLInputElement>();

		const { container } = render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={fileInputRef}
				onCancelScheduling={() => {}}
				onUpload={() => {}}
			/>,
		);

		const flexDiv = container.querySelector(".flex");
		expect(flexDiv).toHaveClass("flex-wrap", "gap-2");
	});
});
