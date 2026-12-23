import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LabCardInfo } from "./LabCardInfo";

function makeLab(overrides = {}) {
	return {
		name: "LaboClin",
		description: null,
		address: null,
		city: null,
		state: null,
		phone: null,
		acceptedExams: [],
		...overrides,
	} as any;
}

describe("LabCardInfo", () => {
	it("renders lab name", () => {
		render(<LabCardInfo lab={makeLab()} />);
		expect(screen.getByText("LaboClin")).toBeInTheDocument();
	});

	it("renders description when present", () => {
		render(
			<LabCardInfo lab={makeLab({ description: "Laboratório completo" })} />,
		);
		expect(screen.getByText("Laboratório completo")).toBeInTheDocument();
	});

	it("renders address when present", () => {
		render(
			<LabCardInfo
				lab={makeLab({ address: "Rua A, 1", city: "SP", state: "SP" })}
			/>,
		);
		expect(screen.getByText(/Rua A, 1/)).toBeInTheDocument();
	});

	it("renders phone when present", () => {
		render(<LabCardInfo lab={makeLab({ phone: "(11) 1234-5678" })} />);
		expect(screen.getByText("(11) 1234-5678")).toBeInTheDocument();
	});

	it("renders accepted exam badges by text", () => {
		const { container } = render(
			<LabCardInfo
				lab={makeLab({ acceptedExams: ["HEMOGRAMA", "GLICOSE"] })}
			/>,
		);
		expect(container.textContent).toMatch(/HEMOGRAMA|Hemograma/i);
	});

	it("renders +N mais badge when more than 4 exams", () => {
		const { container } = render(
			<LabCardInfo
				lab={makeLab({
					acceptedExams: ["A", "B", "C", "D", "E", "F"],
				})}
			/>,
		);
		expect(container.textContent).toMatch(/\+\d+ mais/);
	});
});
