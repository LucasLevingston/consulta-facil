import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	FileText: () => <span data-testid="file-text-icon" />,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/exams/hooks", () => ({
	useReviewExam: () => ({
		mutateAsync: vi.fn().mockResolvedValue(undefined),
	}),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		size,
		variant,
		className,
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		size?: string;
		variant?: string;
		className?: string;
	}) => (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			data-size={size}
			data-variant={variant}
			className={className}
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
	}: {
		value: string;
		onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
		placeholder: string;
		rows?: number;
		className?: string;
	}) => (
		<textarea
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			rows={rows}
			className={className}
		/>
	),
}));

import { ExamReviewForm } from "./ExamReviewForm";

describe("ExamReviewForm", () => {
	const examId = "exam-123";

	it("renders initial button to add notes", () => {
		render(<ExamReviewForm examId={examId} />);
		expect(
			screen.getByRole("button", { name: /Adicionar observações/i }),
		).toBeInTheDocument();
	});

	it("displays file text icon on initial button", () => {
		render(<ExamReviewForm examId={examId} />);
		expect(screen.getByTestId("file-text-icon")).toBeInTheDocument();
	});

	it("shows textarea when button is clicked", async () => {
		const user = userEvent.setup();
		render(<ExamReviewForm examId={examId} />);
		const addButton = screen.getByRole("button", {
			name: /Adicionar observações/i,
		});
		await user.click(addButton);
		expect(
			screen.getByPlaceholderText(/Descreva suas observações/i),
		).toBeInTheDocument();
	});

	it("displays save and cancel buttons in form view", async () => {
		const user = userEvent.setup();
		render(<ExamReviewForm examId={examId} />);
		await user.click(
			screen.getByRole("button", { name: /Adicionar observações/i }),
		);
		expect(screen.getByRole("button", { name: /Salvar/i })).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("hides form when cancel button is clicked", async () => {
		const user = userEvent.setup();
		render(<ExamReviewForm examId={examId} />);
		await user.click(
			screen.getByRole("button", { name: /Adicionar observações/i }),
		);
		const cancelButton = screen.getByRole("button", { name: /Cancelar/i });
		await user.click(cancelButton);
		expect(
			screen.queryByPlaceholderText(/Descreva suas observações/i),
		).not.toBeInTheDocument();
	});

	it("updates textarea value when user types", async () => {
		const user = userEvent.setup();
		render(<ExamReviewForm examId={examId} />);
		await user.click(
			screen.getByRole("button", { name: /Adicionar observações/i }),
		);
		const textarea = screen.getByPlaceholderText(/Descreva suas observações/i);
		await user.type(textarea, "Test observation");
		expect(textarea).toHaveValue("Test observation");
	});
});
