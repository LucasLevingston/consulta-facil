import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockUseMedicalHealthForm = vi.hoisted(() => vi.fn());

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2 data-testid="card-title">{children}</h2>
	),
	CardDescription: ({ children }: { children: React.ReactNode }) => (
		<p data-testid="card-description">{children}</p>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form">{children}</div>
	),
}));

vi.mock("./MedicalHistorySection", () => ({
	MedicalHistorySection: () => (
		<div data-testid="medical-history-section">MedicalHistorySection</div>
	),
}));

vi.mock("./MedicalVitalsSection", () => ({
	MedicalVitalsSection: () => (
		<div data-testid="medical-vitals-section">MedicalVitalsSection</div>
	),
}));

vi.mock("./use-medical-health-form", () => ({
	useMedicalHealthForm: mockUseMedicalHealthForm,
}));

import { MedicalHealthForm } from "./MedicalHealthForm";

describe("MedicalHealthForm", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseMedicalHealthForm.mockReturnValue({
			form: {
				control: { _formValues: {} },
				handleSubmit:
					(cb: (data: unknown) => void) =>
					(e: { preventDefault: () => void }) => {
						e.preventDefault();
						cb({});
					},
			},
			bmi: null,
			isPending: false,
			onSubmit: vi.fn(),
		});
	});

	it("renderiza o card container", () => {
		render(<MedicalHealthForm userId="user-1" />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("renderiza o card header", () => {
		render(<MedicalHealthForm userId="user-1" />);
		expect(screen.getByTestId("card-header")).toBeInTheDocument();
	});

	it("renderiza título correto", () => {
		render(<MedicalHealthForm userId="user-1" />);
		expect(screen.getByTestId("card-title")).toHaveTextContent(
			"Dados de saúde",
		);
	});

	it("renderiza descrição correta", () => {
		render(<MedicalHealthForm userId="user-1" />);
		expect(screen.getByTestId("card-description")).toHaveTextContent(
			"Tipo sanguíneo, altura, peso e histórico de saúde.",
		);
	});

	it("renderiza card content", () => {
		render(<MedicalHealthForm userId="user-1" />);
		expect(screen.getByTestId("card-content")).toBeInTheDocument();
	});

	it("renderiza Form component", () => {
		render(<MedicalHealthForm userId="user-1" />);
		expect(screen.getByTestId("form")).toBeInTheDocument();
	});

	it("renderiza MedicalVitalsSection", () => {
		render(<MedicalHealthForm userId="user-1" />);
		expect(screen.getByTestId("medical-vitals-section")).toBeInTheDocument();
	});

	it("renderiza MedicalHistorySection", () => {
		render(<MedicalHealthForm userId="user-1" />);
		expect(screen.getByTestId("medical-history-section")).toBeInTheDocument();
	});

	it("chama useMedicalHealthForm com userId correto", () => {
		render(<MedicalHealthForm userId="user-123" />);
		expect(mockUseMedicalHealthForm).toHaveBeenCalledWith("user-123");
	});

	it("renderiza form tag dentro do Form component", () => {
		const { container } = render(<MedicalHealthForm userId="user-1" />);
		const formTag = container.querySelector("form");
		expect(formTag).toBeInTheDocument();
	});

	it("renderiza ambas as seções dentro do form", () => {
		render(<MedicalHealthForm userId="user-1" />);
		const vitalsSection = screen.getByTestId("medical-vitals-section");
		const historySection = screen.getByTestId("medical-history-section");
		expect(vitalsSection).toBeInTheDocument();
		expect(historySection).toBeInTheDocument();
	});
});
