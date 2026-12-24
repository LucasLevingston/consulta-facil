import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemHeader } from "./ExamListItemHeader";

vi.mock("@/utils/constants/exam-types", () => ({
	EXAM_TYPE_LABELS: {
		HEMOGRAMA: "Hemograma Completo",
		HEMOGRAMA_COMPLETO: "Hemograma Completo",
	},
}));

describe("ExamListItemHeader", () => {
	it("renders exam label from EXAM_TYPE_LABELS", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			professionalName: "Dr. João",
			patientName: "Maria Silva",
		} as ExamRequestResponse;

		render(
			<ExamListItemHeader
				exam={exam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Hemograma Completo")).toBeInTheDocument();
	});

	it("shows professionalName when isPatient is true", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			professionalName: "Dr. João",
			patientName: "Maria Silva",
		} as ExamRequestResponse;

		render(
			<ExamListItemHeader
				exam={exam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Dr. João")).toBeInTheDocument();
	});

	it("shows patientName when isPatient is false", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			professionalName: "Dr. João",
			patientName: "Maria Silva",
		} as ExamRequestResponse;

		render(
			<ExamListItemHeader
				exam={exam}
				isPatient={false}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Maria Silva")).toBeInTheDocument();
	});

	it("renders statusLabel badge", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			professionalName: "Dr. João",
			patientName: "Maria Silva",
		} as ExamRequestResponse;

		render(
			<ExamListItemHeader
				exam={exam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Concluído"
			/>,
		);
		expect(screen.getByText("Concluído")).toBeInTheDocument();
	});

	it("renders instructions when present", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			professionalName: "Dr. João",
			patientName: "Maria Silva",
			instructions: "Jejum de 8 horas",
		} as ExamRequestResponse;

		render(
			<ExamListItemHeader
				exam={exam}
				isPatient={true}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Jejum de 8 horas")).toBeInTheDocument();
	});
});
