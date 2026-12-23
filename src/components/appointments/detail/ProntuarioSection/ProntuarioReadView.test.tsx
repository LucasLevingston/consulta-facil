import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProntuarioReadView } from "./ProntuarioReadView";

const empty = {
	clinicalNotes: undefined,
	diagnosis: undefined,
	diagnosisCid: undefined,
	prescription: undefined,
	examRequests: undefined,
	treatmentPlan: undefined,
	followUpInstructions: undefined,
} as never;

describe("ProntuarioReadView", () => {
	it("renders empty state when no fields are filled", () => {
		render(<ProntuarioReadView prontuario={empty} />);
		expect(
			screen.getByText("Sem informações preenchidas."),
		).toBeInTheDocument();
	});

	it("renders Diagnóstico label and value when filled", () => {
		render(
			<ProntuarioReadView
				prontuario={{ ...empty, diagnosis: "Hipertensão" } as never}
			/>,
		);
		expect(screen.getByText("Diagnóstico")).toBeInTheDocument();
		expect(screen.getByText("Hipertensão")).toBeInTheDocument();
	});

	it("hides labels for empty fields", () => {
		render(
			<ProntuarioReadView
				prontuario={{ ...empty, diagnosis: "X" } as never}
			/>,
		);
		expect(screen.queryByText("CID-10")).not.toBeInTheDocument();
	});

	it("renders multiple filled fields", () => {
		render(
			<ProntuarioReadView
				prontuario={
					{
						...empty,
						diagnosis: "Hipertensão",
						prescription: "Losartana 50mg",
					} as never
				}
			/>,
		);
		expect(screen.getByText("Diagnóstico")).toBeInTheDocument();
		expect(screen.getByText("Prescrição")).toBeInTheDocument();
	});
});
