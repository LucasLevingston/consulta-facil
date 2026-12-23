import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PatientProfileCard } from "./PatientProfileCard";

function makePatient(overrides = {}) {
	return {
		name: "Maria Oliveira",
		imageUrl: null,
		occupation: null,
		...overrides,
	} as any;
}

describe("PatientProfileCard", () => {
	it("renders patient name", () => {
		render(
			<PatientProfileCard
				patient={makePatient()}
				initials="MO"
				appointmentsCount={3}
			/>,
		);
		expect(screen.getByText("Maria Oliveira")).toBeInTheDocument();
	});

	it("renders initials in avatar fallback", () => {
		render(
			<PatientProfileCard
				patient={makePatient()}
				initials="MO"
				appointmentsCount={3}
			/>,
		);
		expect(screen.getByText("MO")).toBeInTheDocument();
	});

	it("renders consultation count with plural", () => {
		render(
			<PatientProfileCard
				patient={makePatient()}
				initials="MO"
				appointmentsCount={5}
			/>,
		);
		expect(screen.getByText(/5.*consultas/)).toBeInTheDocument();
	});

	it("renders singular consulta for 1 appointment", () => {
		render(
			<PatientProfileCard
				patient={makePatient()}
				initials="MO"
				appointmentsCount={1}
			/>,
		);
		expect(screen.getByText(/1.*consulta/)).toBeInTheDocument();
	});

	it("renders occupation when present", () => {
		render(
			<PatientProfileCard
				patient={makePatient({ occupation: "Engenheira" })}
				initials="MO"
				appointmentsCount={0}
			/>,
		);
		expect(screen.getByText("Engenheira")).toBeInTheDocument();
	});
});
