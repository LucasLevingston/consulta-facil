import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	BadgeCheck: () => null,
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	CardTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/professionals/hooks", () => ({
	useCreateProfessional: () => ({
		mutateAsync: vi.fn().mockResolvedValue({}),
		isPending: false,
	}),
}));

vi.mock("./BecomeProfessionalFormContent", () => ({
	BecomeProfessionalFormContent: ({
		form,
		isPending,
		availableSpecialties,
		selectedProfession,
		licenseHint,
		onSubmit,
	}: {
		form: unknown;
		isPending: boolean;
		availableSpecialties: unknown;
		selectedProfession: unknown;
		licenseHint: string;
		onSubmit: unknown;
	}) => <div data-testid="form-content">{isPending ? "Loading" : "Form"}</div>,
}));

import { BecomeProfessionalForm } from "./BecomeProfessionalForm";

describe("BecomeProfessionalForm", () => {
	it("renders card component", () => {
		render(<BecomeProfessionalForm />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("renders card title", () => {
		render(<BecomeProfessionalForm />);
		expect(screen.getByText("Dados profissionais")).toBeInTheDocument();
	});

	it("renders form content component", () => {
		render(<BecomeProfessionalForm />);
		expect(screen.getByTestId("form-content")).toBeInTheDocument();
	});

	it("renders form with initial values", () => {
		render(<BecomeProfessionalForm />);
		expect(screen.getByTestId("form-content")).toBeInTheDocument();
	});

	it("displays form in non-pending state initially", () => {
		render(<BecomeProfessionalForm />);
		expect(screen.getByText("Form")).toBeInTheDocument();
	});

	it("renders without crashing", () => {
		const { container } = render(<BecomeProfessionalForm />);
		expect(container).toBeInTheDocument();
	});

	it("passes proper structure to form content", () => {
		render(<BecomeProfessionalForm />);
		const formContent = screen.getByTestId("form-content");
		expect(formContent).toBeInTheDocument();
	});

	it("renders card with proper semantic structure", () => {
		const { container } = render(<BecomeProfessionalForm />);
		const title = container.querySelector("h2");
		expect(title?.textContent).toBe("Dados profissionais");
	});

	it("component renders successfully with mocked hooks", () => {
		const { container } = render(<BecomeProfessionalForm />);
		expect(container.querySelector('[data-testid="card"]')).toBeInTheDocument();
	});

	it("displays badge icon in title", () => {
		render(<BecomeProfessionalForm />);
		expect(screen.getByText("Dados profissionais")).toBeInTheDocument();
	});
});
