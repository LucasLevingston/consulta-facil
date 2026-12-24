import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	MapPin: () => <span data-testid="map-pin-icon">MapPin</span>,
	Upload: () => <span data-testid="upload-icon">Upload</span>,
	X: () => <span data-testid="x-icon">X</span>,
}));

vi.mock("next/link", () => {
	return {
		default: ({
			href,
			children,
		}: {
			href: string;
			children: React.ReactNode;
		}) => <a href={href}>{children}</a>,
	};
});

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		onClick,
		className,
		...props
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		onClick?: () => void;
		className?: string;
		[key: string]: unknown;
	}) => (
		<button
			type="button"
			disabled={disabled}
			onClick={onClick}
			className={className}
			{...props}
		>
			{children}
		</button>
	),
}));

import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemPatientActions } from "./ExamListItemPatientActions";

describe("ExamListItemPatientActions", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		appointmentId: "appt-1",
		professionalId: "prof-1",
		patientId: "pat-1",
		examName: "HEMOGRAMA_COMPLETO",
		professionalName: "Dr. Silva",
		patientName: "John Doe",
		status: "PENDING",
		instructions: null,
		fileUrl: null,
		fileName: null,
		professionalNotes: null,
		createdAt: null,
		updatedAt: null,
		schedulingId: null,
		scheduledAt: null,
		labName: null,
		labAddress: null,
		labPhone: null,
	};

	const mockFileInputRef = { current: null };
	const mockOnCancelScheduling = vi.fn();
	const mockOnUpload = vi.fn();

	it("renders action buttons container", () => {
		const { container } = render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(container.querySelector(".flex")).toBeInTheDocument();
	});

	it("displays file upload button always", () => {
		render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(
			screen.getByRole("button", { name: /Enviar resultado/i }),
		).toBeInTheDocument();
	});

	it("displays upload icon in button", () => {
		render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(screen.getByTestId("upload-icon")).toBeInTheDocument();
	});

	it("shows laboratory selection button when exam status is PENDING", () => {
		render(
			<ExamListItemPatientActions
				exam={{ ...mockExam, status: "PENDING" }}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(
			screen.getByRole("link", { name: /Escolher laboratório/i }),
		).toBeInTheDocument();
	});

	it("displays map pin icon in lab selection button", () => {
		render(
			<ExamListItemPatientActions
				exam={{ ...mockExam, status: "PENDING" }}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(screen.getByTestId("map-pin-icon")).toBeInTheDocument();
	});

	it("creates correct link href for lab selection", () => {
		render(
			<ExamListItemPatientActions
				exam={{ ...mockExam, status: "PENDING", id: "exam-123" }}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		const link = screen.getByRole("link", { name: /Escolher laboratório/i });
		expect(link).toHaveAttribute("href", "/laboratories?examId=exam-123");
	});

	it("hides laboratory selection button when status is not PENDING", () => {
		render(
			<ExamListItemPatientActions
				exam={{ ...mockExam, status: "SCHEDULED" }}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(
			screen.queryByRole("link", { name: /Escolher laboratório/i }),
		).not.toBeInTheDocument();
	});

	it("displays cancel scheduling button when exam status is SCHEDULED", () => {
		render(
			<ExamListItemPatientActions
				exam={{
					...mockExam,
					status: "SCHEDULED",
					schedulingId: "sched-1",
				}}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(
			screen.getByRole("button", { name: /Cancelar agendamento/i }),
		).toBeInTheDocument();
	});

	it("displays X icon in cancel button", () => {
		render(
			<ExamListItemPatientActions
				exam={{
					...mockExam,
					status: "SCHEDULED",
					schedulingId: "sched-1",
				}}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(screen.getByTestId("x-icon")).toBeInTheDocument();
	});

	it("disables cancel button when cancelling is true", () => {
		render(
			<ExamListItemPatientActions
				exam={{
					...mockExam,
					status: "SCHEDULED",
					schedulingId: "sched-1",
				}}
				cancelling
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(screen.getByRole("button", { name: /Cancelando/i })).toBeDisabled();
	});

	it("disables upload button when uploading is true", () => {
		render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		expect(screen.getByRole("button", { name: /Enviando/i })).toBeDisabled();
	});

	it("renders hidden file input", () => {
		const { container } = render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		const fileInput = container.querySelector('input[type="file"]');
		expect(fileInput).toBeInTheDocument();
		expect(fileInput).toHaveClass("hidden");
	});

	it("file input accepts pdf and image formats", () => {
		const { container } = render(
			<ExamListItemPatientActions
				exam={mockExam}
				cancelling={false}
				uploading={false}
				fileInputRef={mockFileInputRef as never}
				onCancelScheduling={mockOnCancelScheduling}
				onUpload={mockOnUpload}
			/>,
		);

		const fileInput = container.querySelector('input[type="file"]');
		expect(fileInput).toHaveAttribute("accept", ".pdf,.jpg,.jpeg,.png");
	});
});
