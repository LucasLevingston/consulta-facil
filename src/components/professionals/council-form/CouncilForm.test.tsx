import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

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

vi.mock("./CouncilFormFields", () => ({
	CouncilFormFields: () => (
		<div data-testid="council-form-fields">CouncilFormFields</div>
	),
}));

vi.mock("./use-update-council", () => ({
	useUpdateCouncil: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

import { CouncilForm } from "./CouncilForm";

describe("CouncilForm", () => {
	const mockProfessional = {
		id: "prof-1",
		councilType: "CRM",
		councilState: "SP",
		name: "Dr. Test",
	};

	it("renderiza o card container", () => {
		render(<CouncilForm professional={mockProfessional as never} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("renderiza o card header", () => {
		render(<CouncilForm professional={mockProfessional as never} />);
		expect(screen.getByTestId("card-header")).toBeInTheDocument();
	});

	it("renderiza título correto", () => {
		render(<CouncilForm professional={mockProfessional as never} />);
		expect(screen.getByTestId("card-title")).toHaveTextContent(
			"Conselho profissional",
		);
	});

	it("renderiza descrição correta", () => {
		render(<CouncilForm professional={mockProfessional as never} />);
		expect(screen.getByTestId("card-description")).toHaveTextContent(
			"Seu conselho de classe (ex: CRP, CRN, CRM ou CREFITO).",
		);
	});

	it("renderiza card content", () => {
		render(<CouncilForm professional={mockProfessional as never} />);
		expect(screen.getByTestId("card-content")).toBeInTheDocument();
	});

	it("renderiza Form component", () => {
		render(<CouncilForm professional={mockProfessional as never} />);
		expect(screen.getByTestId("form")).toBeInTheDocument();
	});

	it("renderiza CouncilFormFields", () => {
		render(<CouncilForm professional={mockProfessional as never} />);
		expect(screen.getByTestId("council-form-fields")).toBeInTheDocument();
	});

	it("renderiza card com professional data vazia", () => {
		const emptyProfessional = {
			id: "prof-2",
			councilType: null,
			councilState: null,
			name: "Novo",
		};
		render(<CouncilForm professional={emptyProfessional as never} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
		expect(screen.getByTestId("council-form-fields")).toBeInTheDocument();
	});

	it("renderiza form dentro de card content", () => {
		const { container } = render(
			<CouncilForm professional={mockProfessional as never} />,
		);
		const form = container.querySelector('[data-testid="form"]');
		expect(form).toBeInTheDocument();
	});

	it("renderiza card header com title e description", () => {
		render(<CouncilForm professional={mockProfessional as never} />);
		const title = screen.getByTestId("card-title");
		const description = screen.getByTestId("card-description");
		expect(title).toBeInTheDocument();
		expect(description).toBeInTheDocument();
	});
});
