import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { EXAM_STATUS_CONFIG } from "@/lib/constants/exam-status-config";

const headerProps = vi.fn();

vi.mock("./ExamListItemHeader", () => ({
	ExamListItemHeader: (props: unknown) => {
		headerProps(props);
		return <div data-testid="exam-header" />;
	},
}));

vi.mock("./ExamListItemPatientActions", () => ({
	ExamListItemPatientActions: () => <div />,
}));

vi.mock("./ExamListItemReviewSection", () => ({
	ExamListItemReviewSection: () => <div />,
}));

vi.mock("./ExamListItemSchedulingInfo", () => ({
	ExamListItemSchedulingInfo: () => <div />,
}));

vi.mock("./useExamListItem", () => ({
	useExamListItem: () => ({
		cancelling: false,
		uploading: false,
		reviewing: false,
		showReviewForm: false,
		reviewNotes: "",
		fileInputRef: { current: null },
		setShowReviewForm: vi.fn(),
		setReviewNotes: vi.fn(),
		handleCancelScheduling: vi.fn(),
		handleUpload: vi.fn(),
		handleReview: vi.fn(),
	}),
}));

import { ExamListItem } from "./ExamListItem";

const baseExam: ExamRequestResponse = {
	id: "exam-1",
	appointmentId: "appt-1",
	professionalId: "prof-1",
	patientId: "pat-1",
	examName: "BLOOD_TEST",
	status: "PENDING",
};

describe("ExamListItem — badge de status", () => {
	it.each(["PENDING", "SCHEDULED", "UPLOADED", "REVIEWED"] as const)(
		"usa a configuração compartilhada de EXAM_STATUS_CONFIG para %s",
		(status) => {
			headerProps.mockClear();
			render(
				<ExamListItem
					exam={{ ...baseExam, status }}
					isPatient={false}
					isProfessional={false}
				/>,
			);
			const props = headerProps.mock.calls[0][0] as {
				statusVariant: string;
				statusLabel: string;
			};
			expect(props.statusVariant).toBe(EXAM_STATUS_CONFIG[status].variant);
			expect(props.statusLabel).toBe(EXAM_STATUS_CONFIG[status].label);
		},
	);

	it("mostra SCHEDULED como 'Agendado' com variante secondary", () => {
		headerProps.mockClear();
		render(
			<ExamListItem
				exam={{ ...baseExam, status: "SCHEDULED" }}
				isPatient={false}
				isProfessional={false}
			/>,
		);
		const props = headerProps.mock.calls[0][0] as {
			statusVariant: string;
			statusLabel: string;
		};
		expect(props.statusLabel).toBe("Agendado");
		expect(props.statusVariant).toBe("secondary");
	});
});
