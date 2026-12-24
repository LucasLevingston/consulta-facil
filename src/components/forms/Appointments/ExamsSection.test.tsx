import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("./ExamsSectionContent", () => ({
	ExamsSectionContent: ({
		appointmentId,
		isPatient,
		isProfessional,
	}: Record<string, unknown>) => (
		<div data-testid="exams-section-content">
			appointmentId: {String(appointmentId)}, isPatient: {String(isPatient)},
			isProfessional: {String(isProfessional)}
		</div>
	),
}));

import { ExamsSection } from "./ExamsSection";

describe("ExamsSection", () => {
	it("renders suspense boundary wrapper", () => {
		render(
			<ExamsSection
				appointmentId="123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders exams section content", () => {
		render(
			<ExamsSection
				appointmentId="456"
				isPatient={false}
				isProfessional={true}
			/>,
		);
		expect(screen.getByTestId("exams-section-content")).toBeInTheDocument();
	});

	it("passes appointmentId prop to content", () => {
		render(
			<ExamsSection
				appointmentId="appointment-id-789"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(
			screen.getByText(/appointmentId: appointment-id-789/i),
		).toBeInTheDocument();
	});

	it("passes isPatient prop to content", () => {
		render(
			<ExamsSection
				appointmentId="123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByText(/isPatient: true/i)).toBeInTheDocument();
	});

	it("passes isProfessional prop to content", () => {
		render(
			<ExamsSection
				appointmentId="123"
				isPatient={false}
				isProfessional={true}
			/>,
		);
		expect(screen.getByText(/isProfessional: true/i)).toBeInTheDocument();
	});

	it("handles patient view", () => {
		render(
			<ExamsSection
				appointmentId="123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		const content = screen.getByTestId("exams-section-content");
		expect(content).toHaveTextContent("isPatient: true");
	});

	it("handles professional view", () => {
		render(
			<ExamsSection
				appointmentId="456"
				isPatient={false}
				isProfessional={true}
			/>,
		);
		const content = screen.getByTestId("exams-section-content");
		expect(content).toHaveTextContent("isProfessional: true");
	});

	it("passes all props correctly to content component", () => {
		render(
			<ExamsSection
				appointmentId="xyz-123"
				isPatient={true}
				isProfessional={true}
			/>,
		);
		const content = screen.getByTestId("exams-section-content");
		expect(content).toHaveTextContent("appointmentId: xyz-123");
		expect(content).toHaveTextContent("isPatient: true");
		expect(content).toHaveTextContent("isProfessional: true");
	});

	it("renders content inside suspense boundary", () => {
		render(
			<ExamsSection
				appointmentId="123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		const boundary = screen.getByTestId("suspense-boundary");
		const content = screen.getByTestId("exams-section-content");
		expect(boundary.contains(content)).toBe(true);
	});
});
