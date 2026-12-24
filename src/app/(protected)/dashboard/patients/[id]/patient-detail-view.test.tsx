import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockUseParams = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
	useParams: mockUseParams,
}));

vi.mock("react", async () => {
	const actual = await vi.importActual("react");
	return {
		...actual,
		Suspense: ({ children }: { children: React.ReactNode }) => (
			<div data-testid="suspense-wrapper">{children}</div>
		),
	};
});

vi.mock("@/components/patients/detail/PatientDetailContent", () => ({
	PatientDetailContent: ({ id }: { id: string }) => (
		<div data-testid="patient-detail-content">Patient {id}</div>
	),
}));

import { PatientDetailView } from "./patient-detail-view";

describe("PatientDetailView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders suspense boundary wrapper", () => {
		mockUseParams.mockReturnValue({ id: "123" });

		render(<PatientDetailView />);

		expect(screen.getByTestId("suspense-wrapper")).toBeInTheDocument();
	});

	it("extracts id from URL params", () => {
		mockUseParams.mockReturnValue({ id: "patient-456" });

		render(<PatientDetailView />);

		expect(mockUseParams).toHaveBeenCalled();
	});

	it("passes correct patient id to content component", () => {
		mockUseParams.mockReturnValue({ id: "patient-789" });

		render(<PatientDetailView />);

		expect(screen.getByText("Patient patient-789")).toBeInTheDocument();
	});

	it("renders patient detail content component", () => {
		mockUseParams.mockReturnValue({ id: "123" });

		render(<PatientDetailView />);

		expect(screen.getByTestId("patient-detail-content")).toBeInTheDocument();
	});

	it("handles different patient ids", () => {
		mockUseParams.mockReturnValue({ id: "uuid-12345-67890" });

		render(<PatientDetailView />);

		expect(screen.getByText("Patient uuid-12345-67890")).toBeInTheDocument();
	});

	it("renders content inside suspense wrapper", () => {
		mockUseParams.mockReturnValue({ id: "123" });

		render(<PatientDetailView />);

		const suspenseWrapper = screen.getByTestId("suspense-wrapper");
		const content = screen.getByTestId("patient-detail-content");

		expect(suspenseWrapper).toContainElement(content);
	});

	it("uses generic type for useParams", () => {
		mockUseParams.mockReturnValue({ id: "test-id-123" });

		render(<PatientDetailView />);

		expect(screen.getByText("Patient test-id-123")).toBeInTheDocument();
	});

	it("retrieves id from params object", () => {
		const testId = "specific-patient-id";
		mockUseParams.mockReturnValue({ id: testId });

		render(<PatientDetailView />);

		expect(screen.getByText(`Patient ${testId}`)).toBeInTheDocument();
	});

	it("renders single patient detail content", () => {
		mockUseParams.mockReturnValue({ id: "single-123" });

		const { container } = render(<PatientDetailView />);

		const contentDivs = container.querySelectorAll(
			'[data-testid="patient-detail-content"]',
		);
		expect(contentDivs).toHaveLength(1);
	});

	it("passes id as string type to content component", () => {
		mockUseParams.mockReturnValue({ id: "string-id" });

		render(<PatientDetailView />);

		const content = screen.getByTestId("patient-detail-content");
		expect(content).toHaveTextContent("Patient string-id");
	});

	it("handles numeric id as string", () => {
		mockUseParams.mockReturnValue({ id: "12345" });

		render(<PatientDetailView />);

		expect(screen.getByText("Patient 12345")).toBeInTheDocument();
	});

	it("re-renders when id param changes", () => {
		const { rerender } = render(<PatientDetailView />);

		mockUseParams.mockReturnValue({ id: "first-id" });
		rerender(<PatientDetailView />);
		expect(screen.getByText("Patient first-id")).toBeInTheDocument();

		mockUseParams.mockReturnValue({ id: "second-id" });
		rerender(<PatientDetailView />);
		expect(screen.getByText("Patient second-id")).toBeInTheDocument();
	});

	it("contains main layout structure", () => {
		mockUseParams.mockReturnValue({ id: "layout-test" });

		const { container } = render(<PatientDetailView />);

		expect(container.firstChild).toBeTruthy();
		expect(screen.getByTestId("suspense-wrapper")).toBeInTheDocument();
	});

	it("passes typed params correctly", () => {
		const mockId = "typed-id-123";
		mockUseParams.mockReturnValue({ id: mockId });

		render(<PatientDetailView />);

		expect(screen.getByText(`Patient ${mockId}`)).toBeInTheDocument();
	});

	it("renders without throwing errors for valid id", () => {
		mockUseParams.mockReturnValue({ id: "valid-id" });

		expect(() => {
			render(<PatientDetailView />);
		}).not.toThrow();
	});
});
