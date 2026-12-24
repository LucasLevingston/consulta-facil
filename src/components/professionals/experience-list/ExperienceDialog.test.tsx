import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open }: { children: React.ReactNode; open: boolean }) =>
		open ? <div data-testid="dialog">{children}</div> : null,
	DialogContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-header">{children}</div>
	),
	DialogTitle: ({ children }: { children: React.ReactNode }) => (
		<h2>{children}</h2>
	),
}));

vi.mock("./ExperienceDialogForm", () => ({
	ExperienceDialogForm: () => <form data-testid="experience-form">Form</form>,
}));

vi.mock("./use-add-experience", () => ({
	useAddExperience: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("./use-update-experience", () => ({
	useUpdateExperience: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

import { ExperienceDialog } from "./ExperienceDialog";

describe("ExperienceDialog", () => {
	it("renders nothing when dialog is closed", () => {
		render(<ExperienceDialog open={false} onClose={vi.fn()} />);
		expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
	});

	it("renders dialog when open is true", () => {
		render(<ExperienceDialog open onClose={vi.fn()} />);
		expect(screen.getByTestId("dialog")).toBeInTheDocument();
	});

	it("renders 'Nova experiência' title when not editing", () => {
		render(<ExperienceDialog open onClose={vi.fn()} />);
		expect(screen.getByText("Nova experiência")).toBeInTheDocument();
	});

	it("renders 'Editar experiência' title when editing", () => {
		const editing = {
			id: "exp-1",
			position: "Cardiologista",
			institution: "Hospital X",
			startYear: 2020,
			endYear: 2024,
			description: "Experiência como cardiologista",
		};
		render(<ExperienceDialog open onClose={vi.fn()} editing={editing} />);
		expect(screen.getByText("Editar experiência")).toBeInTheDocument();
	});

	it("renders the experience form inside dialog content", () => {
		render(<ExperienceDialog open onClose={vi.fn()} />);
		expect(screen.getByTestId("experience-form")).toBeInTheDocument();
	});
});
