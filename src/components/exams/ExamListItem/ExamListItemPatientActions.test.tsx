import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemPatientActions } from "./ExamListItemPatientActions";

vi.mock("next/link", () => ({
	default: ({ children, href }: { children: string; href: string }) => (
		<a href={href} data-testid="next-link">
			{children}
		</a>
	),
}));

vi.mock("lucide-react", () => ({
	MapPin: ({ className }: { className?: string }) => (
		<div className={className} data-testid="map-icon" />
	),
	Upload: ({ className }: { className?: string }) => (
		<div className={className} data-testid="upload-icon" />
	),
	X: ({ className }: { className?: string }) => (
		<div className={className} data-testid="x-icon" />
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		type,
		variant: _variant,
		size: _size,
		className: _className,
	}: {
		children?: string;
		onClick?: () => void;
		disabled?: boolean;
		type?: string;
		variant?: string;
		size?: string;
		className?: string;
	}) => (
		<button onClick={onClick} disabled={disabled} type={type ?? "button"}>
			{children}
		</button>
	),
}));

describe("ExamListItemPatientActions", () => {
	const mockExam: ExamRequestResponse = {
		id: "exam-1",
		appointmentId: "appt-1",
		professionalId: "prof-1",
		patientId: "patient-1",
		examName: "BLOOD_TEST",
		professionalName: "Dr. Silva",
		patientName: "João",
		instructions: null,
		status: "PENDING",
		labName: "Lab Central",
		labAddress: "Rua A, 123",
		labPhone: "11999999999",
		scheduledAt: null,
	};

	const defaultProps = {
		exam: mockExam,
		cancelling: false,
		uploading: false,
		fileInputRef: { current: null },
		onCancelScheduling: vi.fn(),
		onUpload: vi.fn(),
	};

	it("renders choose laboratory button when exam is pending", () => {
		render(<ExamListItemPatientActions {...defaultProps} />);
		expect(
			screen.getByRole("button", { name: /Escolher laboratório/ }),
		).toBeInTheDocument();
	});

	it("renders cancel scheduling button when exam is scheduled", () => {
		const scheduledExam = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-1",
		};
		render(
			<ExamListItemPatientActions {...defaultProps} exam={scheduledExam} />,
		);
		expect(
			screen.getByRole("button", { name: /Cancelar agendamento/ }),
		).toBeInTheDocument();
	});

	it("disables cancel button when cancelling", () => {
		const scheduledExam = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-1",
		};
		render(
			<ExamListItemPatientActions
				{...defaultProps}
				exam={scheduledExam}
				cancelling={true}
			/>,
		);
		expect(screen.getByRole("button", { name: /Cancelando/ })).toBeDisabled();
	});

	it("renders upload button always", () => {
		render(<ExamListItemPatientActions {...defaultProps} />);
		expect(
			screen.getByRole("button", { name: /Enviar resultado/ }),
		).toBeInTheDocument();
	});

	it("disables upload button when uploading", () => {
		render(<ExamListItemPatientActions {...defaultProps} uploading={true} />);
		expect(screen.getByRole("button", { name: /Enviando/ })).toBeDisabled();
	});

	it("calls onCancelScheduling when cancel button is clicked", async () => {
		const onCancelScheduling = vi.fn();
		const scheduledExam = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: "sched-1",
		};
		render(
			<ExamListItemPatientActions
				{...defaultProps}
				exam={scheduledExam}
				onCancelScheduling={onCancelScheduling}
			/>,
		);
		const cancelButton = screen.getByRole("button", {
			name: /Cancelar agendamento/,
		});
		await userEvent.click(cancelButton);
		expect(onCancelScheduling).toHaveBeenCalled();
	});

	it("hides choose laboratory button when exam is not pending", () => {
		const scheduledExam = { ...mockExam, status: "SCHEDULED" as const };
		render(
			<ExamListItemPatientActions {...defaultProps} exam={scheduledExam} />,
		);
		expect(
			screen.queryByRole("button", { name: /Escolher laboratório/ }),
		).not.toBeInTheDocument();
	});

	it("hides cancel button when no schedulingId", () => {
		const scheduledExamNoId = {
			...mockExam,
			status: "SCHEDULED" as const,
			schedulingId: null,
		};
		render(
			<ExamListItemPatientActions {...defaultProps} exam={scheduledExamNoId} />,
		);
		expect(
			screen.queryByRole("button", { name: /Cancelar agendamento/ }),
		).not.toBeInTheDocument();
	});
});
