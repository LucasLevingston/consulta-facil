import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QueueCard } from "./QueueCard";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: () => ({ can: () => true }),
}));

vi.mock("./use-call-patient", () => ({
	useCallPatient: () => ({ mutateAsync: vi.fn(), isPending: false }),
}));

function makeAppointment(overrides = {}) {
	return {
		id: "a1",
		patientName: "Carlos Souza",
		status: "CHECKED_IN",
		checkedInAt: "2024-03-15T09:30:00",
		...overrides,
	} as any;
}

describe("QueueCard", () => {
	it("renders patient name", () => {
		render(<QueueCard appointment={makeAppointment()} />);
		expect(screen.getByText("Carlos Souza")).toBeInTheDocument();
	});

	it("renders Aguardando badge for CHECKED_IN", () => {
		render(
			<QueueCard appointment={makeAppointment({ status: "CHECKED_IN" })} />,
		);
		expect(screen.getByText("Aguardando")).toBeInTheDocument();
	});

	it("renders Em atendimento badge for IN_PROGRESS", () => {
		render(
			<QueueCard appointment={makeAppointment({ status: "IN_PROGRESS" })} />,
		);
		expect(screen.getByText("Em atendimento")).toBeInTheDocument();
	});

	it("shows Chamar button for CHECKED_IN status", () => {
		render(<QueueCard appointment={makeAppointment()} />);
		expect(screen.getByRole("button", { name: /Chamar/ })).toBeInTheDocument();
	});

	it("hides Chamar button for IN_PROGRESS status", () => {
		render(
			<QueueCard appointment={makeAppointment({ status: "IN_PROGRESS" })} />,
		);
		expect(
			screen.queryByRole("button", { name: /Chamar/ }),
		).not.toBeInTheDocument();
	});
});
