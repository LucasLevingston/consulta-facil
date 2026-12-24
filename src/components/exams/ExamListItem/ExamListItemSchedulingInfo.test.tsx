import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ExamRequestResponse } from "@/features/exams";
import { ExamListItemSchedulingInfo } from "./ExamListItemSchedulingInfo";

describe("ExamListItemSchedulingInfo", () => {
	it("renders Agendamento label", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			labName: "Lab Test",
		} as ExamRequestResponse;

		render(<ExamListItemSchedulingInfo exam={exam} />);
		expect(screen.getByText("Agendamento")).toBeInTheDocument();
	});

	it("renders formatted date when scheduledAt is present", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			labName: "Lab Test",
			scheduledAt: "2024-12-25T14:30:00Z",
		} as ExamRequestResponse;

		render(<ExamListItemSchedulingInfo exam={exam} />);
		const dateString = new Date("2024-12-25T14:30:00Z").toLocaleString(
			"pt-BR",
			{
				dateStyle: "long",
				timeStyle: "short",
			},
		);
		expect(screen.getByText(dateString)).toBeInTheDocument();
	});

	it("renders labName", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			labName: "Laboratório Central",
		} as ExamRequestResponse;

		render(<ExamListItemSchedulingInfo exam={exam} />);
		expect(screen.getByText("Laboratório Central")).toBeInTheDocument();
	});

	it("renders labAddress when present", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			labName: "Lab Test",
			labAddress: "Rua Principal, 123",
		} as ExamRequestResponse;

		render(<ExamListItemSchedulingInfo exam={exam} />);
		expect(screen.getByText("Rua Principal, 123")).toBeInTheDocument();
	});

	it("does not render address when labAddress is undefined", () => {
		const exam: ExamRequestResponse = {
			id: "1",
			examName: "HEMOGRAMA_COMPLETO",
			labName: "Lab Test",
			labAddress: undefined,
		} as ExamRequestResponse;

		render(<ExamListItemSchedulingInfo exam={exam} />);
		expect(screen.queryByText(/Rua|Avenida|Endereço/)).not.toBeInTheDocument();
	});
});
