import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./PatientRequestCard", () => ({
	PatientRequestCard: ({ request }: { request: { id: string } }) => (
		<div>PatientRequestCard-{request.id}</div>
	),
}));

import { PatientView } from "./PatientView";

describe("PatientView", () => {
	it("renders empty state when no requests", () => {
		render(<PatientView requests={[]} />);
		expect(
			screen.getByText("Nenhuma solicitação de procedimento para você."),
		).toBeInTheDocument();
	});

	it("renders a card for each request", () => {
		const requests = [
			{ id: "1" } as any,
			{ id: "2" } as any,
		];
		render(<PatientView requests={requests} />);
		expect(screen.getByText("PatientRequestCard-1")).toBeInTheDocument();
		expect(screen.getByText("PatientRequestCard-2")).toBeInTheDocument();
	});

	it("does not render empty message when requests exist", () => {
		render(<PatientView requests={[{ id: "1" } as any]} />);
		expect(
			screen.queryByText("Nenhuma solicitação de procedimento para você."),
		).not.toBeInTheDocument();
	});
});
