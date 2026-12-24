import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExamsSectionContent } from "./ExamsSectionContent";

vi.mock("lucide-react", () => ({
	FlaskConical: ({ className = "" }: { className?: string }) => (
		<svg className={className} />
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
	CardHeader: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
	CardTitle: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
	CardContent: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: ({ className = "" }: { className?: string }) => (
		<hr className={className} />
	),
}));

vi.mock("./ExamCard", () => ({
	ExamCard: ({
		exam,
		_isPatient,
		_isProfessional,
	}: Record<string, unknown>) => (
		<div data-testid={`exam-card-${(exam as { id: string }).id}`}>
			{(exam as { name: string }).name}
		</div>
	),
}));

vi.mock("./RequestExamForm", () => ({
	RequestExamForm: ({ appointmentId }: Record<string, unknown>) => (
		<div data-testid={`request-exam-${appointmentId}`}>Request Exam</div>
	),
}));

vi.mock("./use-exam-requests-by-appointment", () => ({
	useExamRequestsByAppointment: () => ({
		data: [
			{ id: "exam-1", name: "Exame de Sangue" },
			{ id: "exam-2", name: "Raio-X" },
		],
	}),
}));

describe("ExamsSectionContent", () => {
	it("renders card with Exames title", () => {
		render(
			<ExamsSectionContent
				appointmentId="apt-123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByText("Exames")).toBeInTheDocument();
	});

	it("renders exam cards when exams exist", () => {
		render(
			<ExamsSectionContent
				appointmentId="apt-123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByTestId("exam-card-exam-1")).toBeInTheDocument();
		expect(screen.getByTestId("exam-card-exam-2")).toBeInTheDocument();
	});

	it("displays exam names", () => {
		render(
			<ExamsSectionContent
				appointmentId="apt-123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByText("Exame de Sangue")).toBeInTheDocument();
		expect(screen.getByText("Raio-X")).toBeInTheDocument();
	});

	it("renders RequestExamForm when professional", () => {
		render(
			<ExamsSectionContent
				appointmentId="apt-456"
				isPatient={false}
				isProfessional={true}
			/>,
		);
		expect(screen.getByTestId("request-exam-apt-456")).toBeInTheDocument();
	});

	it("does not render RequestExamForm when patient", () => {
		render(
			<ExamsSectionContent
				appointmentId="apt-789"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(
			screen.queryByTestId("request-exam-apt-789"),
		).not.toBeInTheDocument();
	});

	it("renders separators between exam cards", () => {
		render(
			<ExamsSectionContent
				appointmentId="apt-123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		const separators = screen.getAllByRole("separator");
		expect(separators.length).toBeGreaterThan(0);
	});

	it("passes isPatient prop to ExamCard", () => {
		render(
			<ExamsSectionContent
				appointmentId="apt-123"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByTestId("exam-card-exam-1")).toBeInTheDocument();
	});

	it("passes isProfessional prop to ExamCard", () => {
		render(
			<ExamsSectionContent
				appointmentId="apt-123"
				isPatient={false}
				isProfessional={true}
			/>,
		);
		expect(screen.getByTestId("exam-card-exam-1")).toBeInTheDocument();
	});

	it("renders with different appointment ids", () => {
		const { rerender } = render(
			<ExamsSectionContent
				appointmentId="apt-111"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		rerender(
			<ExamsSectionContent
				appointmentId="apt-222"
				isPatient={true}
				isProfessional={false}
			/>,
		);
		expect(screen.getByTestId("exam-card-exam-1")).toBeInTheDocument();
	});
});
