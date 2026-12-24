import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<div>{icon}</div>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));
vi.mock("@/components/exams/ExamListItem", () => ({
	ExamListItem: ({
		exam,
		isPatient,
		isProfessional,
	}: {
		exam: { id: string; name: string };
		isPatient: boolean;
		isProfessional: boolean;
	}) => (
		<div data-testid={`exam-item-${exam.id}`}>
			<p>{exam.name}</p>
			{isPatient && (
				<span data-testid={`patient-view-${exam.id}`}>Patient</span>
			)}
			{isProfessional && (
				<span data-testid={`professional-view-${exam.id}`}>Professional</span>
			)}
		</div>
	),
}));
vi.mock("@/components/ui/tabs", () => ({
	Tabs: ({ value, onValueChange, children }: never) => (
		<div data-testid="tabs-container">
			<input
				type="hidden"
				data-testid="tabs-value"
				value={value}
				onChange={(e) => onValueChange(e.target.value)}
			/>
			{children}
		</div>
	),
	TabsList: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="tabs-list">{children}</div>
	),
	TabsTrigger: ({
		value,
		children,
	}: {
		value: string;
		children: React.ReactNode;
	}) => (
		<button type="button" data-testid={`tab-trigger-${value}`}>
			{children}
		</button>
	),
}));
vi.mock("./use-my-exams", () => ({
	useMyExams: vi.fn(),
}));

import { usePermission } from "@/components/auth/hooks";
import { ExamsView } from "./exams-view";
import { useMyExams } from "./use-my-exams";

const mockUsePermission = vi.mocked(usePermission);
const mockUseMyExams = vi.mocked(useMyExams);

describe("ExamsView", () => {
	it("renders page header with patient description when user is patient", () => {
		mockUsePermission.mockReturnValue({
			role: "PATIENT",
		} as never);
		mockUseMyExams.mockReturnValue({
			data: [],
		} as never);

		render(<ExamsView />);

		expect(screen.getByText("Meus Exames")).toBeInTheDocument();
		expect(
			screen.getByText("Exames solicitados pelos seus profissionais."),
		).toBeInTheDocument();
	});

	it("renders page header with professional description when user is professional", () => {
		mockUsePermission.mockReturnValue({
			role: "PROFESSIONAL",
		} as never);
		mockUseMyExams.mockReturnValue({
			data: [],
		} as never);

		render(<ExamsView />);

		expect(screen.getByText("Meus Exames")).toBeInTheDocument();
		expect(
			screen.getByText("Exames solicitados por você para pacientes."),
		).toBeInTheDocument();
	});

	it("renders tabs container with all status options", () => {
		mockUsePermission.mockReturnValue({
			role: "PATIENT",
		} as never);
		mockUseMyExams.mockReturnValue({
			data: [],
		} as never);

		render(<ExamsView />);

		expect(screen.getByTestId("tab-trigger-ALL")).toBeInTheDocument();
		expect(screen.getByTestId("tab-trigger-PENDING")).toBeInTheDocument();
		expect(screen.getByTestId("tab-trigger-SCHEDULED")).toBeInTheDocument();
		expect(screen.getByTestId("tab-trigger-UPLOADED")).toBeInTheDocument();
		expect(screen.getByTestId("tab-trigger-REVIEWED")).toBeInTheDocument();
	});

	it("renders empty state when no exams exist", () => {
		mockUsePermission.mockReturnValue({
			role: "PATIENT",
		} as never);
		mockUseMyExams.mockReturnValue({
			data: [],
		} as never);

		render(<ExamsView />);

		expect(screen.getByText("Nenhum exame encontrado.")).toBeInTheDocument();
	});

	it("renders exam list items for each exam when patient", () => {
		const mockExams = [
			{ id: "exam-1", name: "Exame 1", status: "PENDING" },
			{ id: "exam-2", name: "Exame 2", status: "SCHEDULED" },
		];

		mockUsePermission.mockReturnValue({
			role: "PATIENT",
		} as never);
		mockUseMyExams.mockReturnValue({
			data: mockExams,
		} as never);

		render(<ExamsView />);

		expect(screen.getByTestId("exam-item-exam-1")).toBeInTheDocument();
		expect(screen.getByTestId("exam-item-exam-2")).toBeInTheDocument();
		expect(screen.getByTestId("patient-view-exam-1")).toBeInTheDocument();
		expect(screen.getByTestId("patient-view-exam-2")).toBeInTheDocument();
	});

	it("renders exam list items for each exam when professional", () => {
		const mockExams = [{ id: "exam-1", name: "Exame 1", status: "UPLOADED" }];

		mockUsePermission.mockReturnValue({
			role: "PROFESSIONAL",
		} as never);
		mockUseMyExams.mockReturnValue({
			data: mockExams,
		} as never);

		render(<ExamsView />);

		expect(screen.getByTestId("exam-item-exam-1")).toBeInTheDocument();
		expect(screen.getByTestId("professional-view-exam-1")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		mockUsePermission.mockReturnValue({
			role: "PATIENT",
		} as never);
		mockUseMyExams.mockReturnValue({
			data: [],
		} as never);

		render(<ExamsView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("calls useMyExams with undefined status on initial render", () => {
		mockUsePermission.mockReturnValue({
			role: "PATIENT",
		} as never);
		mockUseMyExams.mockReturnValue({
			data: [],
		} as never);

		render(<ExamsView />);

		expect(mockUseMyExams).toHaveBeenCalledWith(undefined);
	});
});
