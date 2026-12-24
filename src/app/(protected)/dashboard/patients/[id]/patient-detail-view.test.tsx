import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation");
vi.mock("@/components/patients/detail/PatientDetailContent", () => ({
	PatientDetailContent: ({ id }: { id: string }) => (
		<div data-testid="patient-detail-content">Patient {id}</div>
	),
}));

import { render, screen } from "@testing-library/react";
import { useParams } from "next/navigation";
import { PatientDetailView } from "./patient-detail-view";

describe("PatientDetailView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders without crashing", () => {
		vi.mocked(useParams).mockReturnValue({ id: "patient-123" });

		render(<PatientDetailView />);

		expect(screen.getByTestId("patient-detail-content")).toBeInTheDocument();
	});

	it("extracts patient id from params", () => {
		vi.mocked(useParams).mockReturnValue({ id: "patient-456" });

		render(<PatientDetailView />);

		expect(screen.getByText("Patient patient-456")).toBeInTheDocument();
	});

	it("renders Suspense wrapper with content", () => {
		vi.mocked(useParams).mockReturnValue({ id: "patient-789" });

		render(<PatientDetailView />);

		expect(screen.getByTestId("patient-detail-content")).toBeInTheDocument();
	});

	it("passes correct id to PatientDetailContent", () => {
		vi.mocked(useParams).mockReturnValue({ id: "specific-id" });

		render(<PatientDetailView />);

		expect(screen.getByText("Patient specific-id")).toBeInTheDocument();
	});

	it("handles different patient ids", () => {
		vi.mocked(useParams).mockReturnValue({ id: "patient-999" });

		render(<PatientDetailView />);

		expect(screen.getByTestId("patient-detail-content")).toBeInTheDocument();
		expect(screen.getByText("Patient patient-999")).toBeInTheDocument();
	});
});
