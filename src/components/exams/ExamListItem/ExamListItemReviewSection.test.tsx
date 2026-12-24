import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExamListItemReviewSection } from "./ExamListItemReviewSection";

vi.mock("lucide-react", () => ({
	FileText: ({ className }: { className?: string }) => (
		<div className={className} data-testid="file-text-icon" />
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		type,
	}: {
		children?: string;
		onClick?: () => void;
		disabled?: boolean;
		type?: string;
	}) => (
		<button onClick={onClick} disabled={disabled} type={type ?? "button"}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: ({
		value,
		onChange,
		placeholder,
	}: {
		value?: string;
		onChange?: (e: { target: { value: string } }) => void;
		placeholder?: string;
	}) => (
		<textarea
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			data-testid="review-textarea"
		/>
	),
}));

describe("ExamListItemReviewSection", () => {
	const defaultProps = {
		isProfessional: true,
		examStatus: "UPLOADED" as const,
		showReviewForm: false,
		setShowReviewForm: vi.fn(),
		reviewNotes: "",
		setReviewNotes: vi.fn(),
		reviewing: false,
		onReview: vi.fn(),
	};

	it("renders add observations button for professional with uploaded exam", () => {
		render(<ExamListItemReviewSection {...defaultProps} />);
		expect(
			screen.getByRole("button", { name: /Adicionar observações/ }),
		).toBeInTheDocument();
	});

	it("hides button when form is shown", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={true} />,
		);
		expect(
			screen.queryByRole("button", { name: /Adicionar observações/ }),
		).not.toBeInTheDocument();
	});

	it("renders textarea when form is shown", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={true} />,
		);
		expect(screen.getByTestId("review-textarea")).toBeInTheDocument();
	});

	it("displays save and cancel buttons when form is shown", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} showReviewForm={true} />,
		);
		expect(screen.getByRole("button", { name: /Salvar/ })).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Cancelar/ }),
		).toBeInTheDocument();
	});

	it("calls onReview when save button is clicked", async () => {
		const onReview = vi.fn();
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				onReview={onReview}
			/>,
		);
		const saveButton = screen.getByRole("button", { name: /Salvar/ });
		await userEvent.click(saveButton);
		expect(onReview).toHaveBeenCalled();
	});

	it("disables save button when reviewing", () => {
		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				reviewing={true}
			/>,
		);
		const saveButton = screen.getByRole("button", { name: /Salvando/ });
		expect(saveButton).toBeDisabled();
	});

	it("hides section for non-professionals", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} isProfessional={false} />,
		);
		expect(
			screen.queryByRole("button", { name: /Adicionar observações/ }),
		).not.toBeInTheDocument();
	});

	it("hides button when exam status is not UPLOADED", () => {
		render(
			<ExamListItemReviewSection {...defaultProps} examStatus="PENDING" />,
		);
		expect(
			screen.queryByRole("button", { name: /Adicionar observações/ }),
		).not.toBeInTheDocument();
	});
});
