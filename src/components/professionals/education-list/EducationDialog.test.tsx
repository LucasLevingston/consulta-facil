import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open }: Record<string, unknown>) =>
		open ? <div data-testid="dialog">{children}</div> : null,
	DialogContent: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-header">{children}</div>
	),
	DialogTitle: ({ children }: Record<string, unknown>) => (
		<div data-testid="dialog-title">{children}</div>
	),
}));

vi.mock("./EducationDialogForm", () => ({
	EducationDialogForm: ({ onClose }: Record<string, unknown>) => (
		<div data-testid="education-form">
			<button type="button" onClick={onClose} data-testid="form-close-button">
				Close Form
			</button>
		</div>
	),
}));

vi.mock("./use-add-education", () => ({
	useAddEducation: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("./use-update-education", () => ({
	useUpdateEducation: () => ({
		mutate: vi.fn(),
		isPending: false,
	}),
}));

vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: vi.fn(() => vi.fn()),
}));

vi.mock("react-hook-form", () => ({
	useForm: vi.fn(() => ({
		register: vi.fn(),
		handleSubmit: vi.fn((cb) => cb),
		reset: vi.fn(),
		formState: { errors: {} },
	})),
}));

vi.mock("@/features/professionals", () => ({
	professionalEducationSchema: vi.fn(),
}));

import { EducationDialog } from "./EducationDialog";

describe("EducationDialog", () => {
	it("does not render when open is false", () => {
		const { container } = render(
			<EducationDialog open={false} onClose={vi.fn()} editing={undefined} />,
		);

		expect(
			container.querySelector('[data-testid="dialog"]'),
		).not.toBeInTheDocument();
	});

	it("renders dialog when open is true", () => {
		render(
			<EducationDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("dialog")).toBeInTheDocument();
	});

	it("displays title for new education entry", () => {
		render(
			<EducationDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByText("Nova formação")).toBeInTheDocument();
	});

	it("displays title for editing education entry", () => {
		render(
			<EducationDialog
				open={true}
				onClose={vi.fn()}
				editing={{
					id: "1",
					degree: "Bacharelado",
					institution: "USP",
					fieldOfStudy: "Medicina",
					graduationYear: 2020,
				}}
			/>,
		);

		expect(screen.getByText("Editar formação")).toBeInTheDocument();
	});

	it("renders dialog content", () => {
		render(
			<EducationDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("dialog-content")).toBeInTheDocument();
	});

	it("renders dialog header with title", () => {
		render(
			<EducationDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("dialog-header")).toBeInTheDocument();
		expect(screen.getByTestId("dialog-title")).toBeInTheDocument();
	});

	it("renders education form", () => {
		render(
			<EducationDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("education-form")).toBeInTheDocument();
	});

	it("hides dialog when open prop changes from true to false", () => {
		const { rerender } = render(
			<EducationDialog open={true} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.getByTestId("dialog")).toBeInTheDocument();

		rerender(
			<EducationDialog open={false} onClose={vi.fn()} editing={undefined} />,
		);

		expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
	});

	it("calls onClose when form closes", () => {
		const onClose = vi.fn();
		render(
			<EducationDialog open={true} onClose={onClose} editing={undefined} />,
		);

		const closeButton = screen.getByTestId("form-close-button");
		closeButton.click();

		expect(onClose).toHaveBeenCalled();
	});

	it("renders with editing data for update scenario", () => {
		render(
			<EducationDialog
				open={true}
				onClose={vi.fn()}
				editing={{
					id: "2",
					degree: "Mestrado",
					institution: "UNICAMP",
					fieldOfStudy: "Cardiologia",
					graduationYear: 2023,
				}}
			/>,
		);

		expect(screen.getByTestId("education-form")).toBeInTheDocument();
		expect(screen.getByText("Editar formação")).toBeInTheDocument();
	});
});
