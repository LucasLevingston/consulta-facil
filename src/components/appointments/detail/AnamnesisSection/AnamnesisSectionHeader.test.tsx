import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	ClipboardList: () => null,
	Sparkles: () => null,
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		children,
		onClick,
		type,
		variant: _variant,
		size: _size,
		className,
		disabled,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		type?: string;
		variant?: string;
		size?: string;
		className?: string;
		disabled?: boolean;
	}) => (
		<button
			type={type as "button" | "submit" | undefined}
			onClick={onClick}
			className={className}
			disabled={disabled}
			data-testid="custom-button"
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	CardHeader: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-header">{children}</div>
	),
	CardTitle: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<h2 data-testid="card-title" className={className}>
			{children}
		</h2>
	),
}));

import { AnamnesisSectionHeader } from "./AnamnesisSectionHeader";

describe("AnamnesisSectionHeader", () => {
	it("renders Anamnese title", () => {
		const mockOnStartEdit = vi.fn();
		const mockOnOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={false}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={false}
				onStartEdit={mockOnStartEdit}
				onOpenAi={mockOnOpenAi}
			/>,
		);
		expect(screen.getByText("Anamnese")).toBeInTheDocument();
	});

	it("renders 'Preencher' button when canEdit and !hasAnamnesis", () => {
		const mockOnStartEdit = vi.fn();
		const mockOnOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={false}
				onStartEdit={mockOnStartEdit}
				onOpenAi={mockOnOpenAi}
			/>,
		);
		expect(screen.getByText("Preencher")).toBeInTheDocument();
	});

	it("renders 'Editar' button when canEdit and hasAnamnesis", () => {
		const mockOnStartEdit = vi.fn();
		const mockOnOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={true}
				onStartEdit={mockOnStartEdit}
				onOpenAi={mockOnOpenAi}
			/>,
		);
		expect(screen.getByText("Editar")).toBeInTheDocument();
	});

	it("hides edit button when editing is true", () => {
		const mockOnStartEdit = vi.fn();
		const mockOnOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={true}
				showAiHelper={false}
				hasAnamnesis={false}
				onStartEdit={mockOnStartEdit}
				onOpenAi={mockOnOpenAi}
			/>,
		);
		expect(screen.queryByText("Preencher")).not.toBeInTheDocument();
	});

	it("renders 'Preencher com IA' button when showAiHelper is true", () => {
		const mockOnStartEdit = vi.fn();
		const mockOnOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={true}
				hasAnamnesis={false}
				onStartEdit={mockOnStartEdit}
				onOpenAi={mockOnOpenAi}
			/>,
		);
		expect(screen.getByText("Preencher com IA")).toBeInTheDocument();
	});

	it("calls onStartEdit when edit button is clicked", async () => {
		const mockOnStartEdit = vi.fn();
		const mockOnOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={false}
				hasAnamnesis={false}
				onStartEdit={mockOnStartEdit}
				onOpenAi={mockOnOpenAi}
			/>,
		);
		await userEvent.click(screen.getByText("Preencher"));
		expect(mockOnStartEdit).toHaveBeenCalled();
	});

	it("calls onOpenAi when AI button is clicked", async () => {
		const mockOnStartEdit = vi.fn();
		const mockOnOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={true}
				editing={false}
				showAiHelper={true}
				hasAnamnesis={false}
				onStartEdit={mockOnStartEdit}
				onOpenAi={mockOnOpenAi}
			/>,
		);
		await userEvent.click(screen.getByText("Preencher com IA"));
		expect(mockOnOpenAi).toHaveBeenCalled();
	});

	it("hides all buttons when canEdit is false", () => {
		const mockOnStartEdit = vi.fn();
		const mockOnOpenAi = vi.fn();
		render(
			<AnamnesisSectionHeader
				canEdit={false}
				editing={false}
				showAiHelper={true}
				hasAnamnesis={true}
				onStartEdit={mockOnStartEdit}
				onOpenAi={mockOnOpenAi}
			/>,
		);
		const buttons = screen.queryAllByTestId("custom-button");
		expect(buttons.length).toBe(0);
	});
});
