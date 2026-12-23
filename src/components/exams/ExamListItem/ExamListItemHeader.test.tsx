import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExamListItemHeader } from "./ExamListItemHeader";

function makeExam(overrides = {}) {
	return {
		examName: "HEMOGRAMA",
		professionalName: "Dr. Silva",
		patientName: "João Paciente",
		instructions: null,
		...overrides,
	} as any;
}

describe("ExamListItemHeader", () => {
	it("renders status badge label", () => {
		render(
			<ExamListItemHeader
				exam={makeExam()}
				isPatient={false}
				statusVariant="default"
				statusLabel="Pendente"
			/>,
		);
		expect(screen.getByText("Pendente")).toBeInTheDocument();
	});

	it("renders patient name when isPatient is false", () => {
		render(
			<ExamListItemHeader
				exam={makeExam()}
				isPatient={false}
				statusVariant="secondary"
				statusLabel="OK"
			/>,
		);
		expect(screen.getByText("João Paciente")).toBeInTheDocument();
	});

	it("renders professional name when isPatient is true", () => {
		render(
			<ExamListItemHeader
				exam={makeExam()}
				isPatient={true}
				statusVariant="secondary"
				statusLabel="OK"
			/>,
		);
		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
	});

	it("renders instructions when present", () => {
		render(
			<ExamListItemHeader
				exam={makeExam({ instructions: "Jejum de 8h" })}
				isPatient={false}
				statusVariant="default"
				statusLabel="OK"
			/>,
		);
		expect(screen.getByText("Jejum de 8h")).toBeInTheDocument();
	});
});
