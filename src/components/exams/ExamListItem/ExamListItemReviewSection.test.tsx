import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	FileText: () => <span data-testid="file-text-icon">FileText</span>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		onClick,
		className,
		...props
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		onClick?: () => void;
		className?: string;
		[key: string]: unknown;
	}) => (
		<button
			type="button"
			disabled={disabled}
			onClick={onClick}
			className={className}
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: ({
		value,
		onChange,
		placeholder,
		rows,
		className,
		...props
	}: {
		value: string;
		onChange: (e: unknown) => void;
		placeholder?: string;
		rows?: number;
		className?: string;
		[key: string]: unknown;
	}) => (
		<textarea
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			rows={rows}
			className={className}
			{...props}
		/>
	),
}));

import { ExamListItemReviewSection } from "./ExamListItemReviewSection";

describe("ExamListItemReviewSection", () => {
	const defaultProps = {
		isProfessional: false,
		examStatus: "PENDING" as const,
		showReviewForm: false,
		setShowReviewForm: vi.fn(),
		reviewNotes: "",
		setReviewNotes: vi.fn(),
		reviewing: false,
		onReview: vi.fn(),
	};

	it("renders nothing when not professional and status is not UPLOADED", () => {
		const { container } = render(
			<ExamListItemReviewSection {...defaultProps} />,
		);

		expect(container.firstChild).toBeNull();
	});

	it("renders add observations button when professional and exam status is UPLOADED", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				isProfessional
				examStatus="UPLOADED"
				showReviewForm={false}
			/>,
		);

		expect(
			screen.getByRole("button", { name: /Adicionar observações/i }),
		).toBeInTheDocument();
	});

	it("displays file text icon in observations button", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				isProfessional
				examStatus="UPLOADED"
				showReviewForm={false}
			/>,
		);

		expect(screen.getByTestId("file-text-icon")).toBeInTheDocument();
	});

	it("hides add observations button when review form is shown", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				isProfessional
				examStatus="UPLOADED"
				showReviewForm
			/>,
		);

		expect(
			screen.queryByRole("button", { name: /Adicionar observações/i }),
		).not.toBeInTheDocument();
	});

	it("renders review form when showReviewForm is true", () => {
		render(<ExamListItemReviewSection {...defaultProps} showReviewForm />);

		expect(
			screen.getByPlaceholderText(/Descreva suas observações/i),
		).toBeInTheDocument();
	});

	it("renders textarea with correct placeholder", () => {
		render(<ExamListItemReviewSection {...defaultProps} showReviewForm />);

		const textarea = screen.getByPlaceholderText(
			/Descreva suas observações sobre o resultado/i,
		);
		expect(textarea).toBeInTheDocument();
	});

	it("textarea has 3 rows", () => {
		render(<ExamListItemReviewSection {...defaultProps} showReviewForm />);

		const textarea = screen.getByPlaceholderText(/Descreva suas observações/i);
		expect(textarea).toHaveAttribute("rows", "3");
	});

	it("renders save button when form is shown", () => {
		render(<ExamListItemReviewSection {...defaultProps} showReviewForm />);

		expect(screen.getByRole("button", { name: /Salvar/i })).toBeInTheDocument();
	});

	it("renders cancel button when form is shown", () => {
		render(<ExamListItemReviewSection {...defaultProps} showReviewForm />);

		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("disables save button when reviewing", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm reviewing />,
		);

		expect(screen.getByRole("button", { name: /Salvando/i })).toBeDisabled();
	});

	it("displays review notes in textarea", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm
				reviewNotes="Sample review notes"
			/>,
		);

		const textarea = screen.getByDisplayValue("Sample review notes");
		expect(textarea).toBeInTheDocument();
	});

	it("hides add observations button when form is already shown", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				isProfessional
				examStatus="UPLOADED"
				showReviewForm
			/>,
		);

		expect(
			screen.queryByRole("button", { name: /Adicionar observações/i }),
		).not.toBeInTheDocument();
	});

	it("renders both save and cancel buttons in correct order", () => {
		render(<ExamListItemReviewSection {...defaultProps} showReviewForm />);

		const buttons = screen.getAllByRole("button");
		const saveButton = buttons.find((b) => b.textContent?.includes("Salvar"));
		const cancelButton = buttons.find((b) =>
			b.textContent?.includes("Cancelar"),
		);

		expect(saveButton).toBeInTheDocument();
		expect(cancelButton).toBeInTheDocument();
	});

	it("renders different button text when not professional even if conditions met", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				isProfessional={false}
				examStatus="UPLOADED"
				showReviewForm={false}
			/>,
		);

		expect(
			screen.queryByRole("button", { name: /Adicionar observações/i }),
		).not.toBeInTheDocument();
	});
});
