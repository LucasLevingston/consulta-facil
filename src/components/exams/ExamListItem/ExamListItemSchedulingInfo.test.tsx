import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExamListItemSchedulingInfo } from "./ExamListItemSchedulingInfo";

function makeExam(overrides = {}) {
	return {
		scheduledAt: null,
		labName: "Lab Test",
		labAddress: null,
		labPhone: null,
		...overrides,
	} as any;
}

describe("ExamListItemSchedulingInfo", () => {
	it("renders Agendamento heading", () => {
		render(<ExamListItemSchedulingInfo exam={makeExam()} />);
		expect(screen.getByText("Agendamento")).toBeInTheDocument();
	});

	it("renders lab name", () => {
		render(
			<ExamListItemSchedulingInfo exam={makeExam({ labName: "LaboClin" })} />,
		);
		expect(screen.getByText("LaboClin")).toBeInTheDocument();
	});

	it("renders lab address when present", () => {
		render(
			<ExamListItemSchedulingInfo
				exam={makeExam({ labAddress: "Rua A, 123" })}
			/>,
		);
		expect(screen.getByText("Rua A, 123")).toBeInTheDocument();
	});

	it("hides lab address when absent", () => {
		render(
			<ExamListItemSchedulingInfo exam={makeExam({ labAddress: null })} />,
		);
		expect(screen.queryByText("Rua A, 123")).not.toBeInTheDocument();
	});

	it("renders lab phone when present", () => {
		render(
			<ExamListItemSchedulingInfo
				exam={makeExam({ labPhone: "(11) 99999-0000" })}
			/>,
		);
		expect(screen.getByText("(11) 99999-0000")).toBeInTheDocument();
	});
});
