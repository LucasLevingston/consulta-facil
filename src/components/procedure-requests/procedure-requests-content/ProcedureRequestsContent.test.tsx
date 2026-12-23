import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));
vi.mock("@/components/procedure-requests/patient-request-flow", () => ({
	PatientRequestsView: () => <div>PatientRequestsView</div>,
}));
vi.mock(
	"@/components/procedure-requests/professional-request-flow",
	() => ({
		ProfessionalRequestsView: () => <div>ProfessionalRequestsView</div>,
	}),
);

import { ProcedureRequestsContent } from "./ProcedureRequestsContent";

describe("ProcedureRequestsContent", () => {
	it("renders PatientRequestsView when not professional", () => {
		render(<ProcedureRequestsContent isProfessional={false} />);
		expect(screen.getByText("PatientRequestsView")).toBeInTheDocument();
		expect(
			screen.queryByText("ProfessionalRequestsView"),
		).not.toBeInTheDocument();
	});

	it("renders ProfessionalRequestsView when professional", () => {
		render(<ProcedureRequestsContent isProfessional={true} />);
		expect(screen.getByText("ProfessionalRequestsView")).toBeInTheDocument();
		expect(
			screen.queryByText("PatientRequestsView"),
		).not.toBeInTheDocument();
	});
});
