import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Upload: () => <div data-testid="upload-icon" />,
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		onClick,
		...props
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		onClick?: () => void;
		[key: string]: unknown;
	}) => (
		<button disabled={disabled} onClick={onClick} {...props} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/components/exams/hooks", () => ({
	useUploadExamResult: () => ({
		mutateAsync: vi.fn().mockResolvedValue({}),
	}),
}));

import { ExamUploadButton } from "./ExamUploadButton";

describe("ExamUploadButton", () => {
	it("renders button with upload icon", () => {
		render(<ExamUploadButton examId="exam-1" />);
		expect(screen.getByTestId("upload-icon")).toBeInTheDocument();
		expect(screen.getByText("Enviar resultado")).toBeInTheDocument();
	});

	it("renders button with initial text 'Enviar resultado'", () => {
		render(<ExamUploadButton examId="exam-1" />);
		expect(screen.getByRole("button")).toHaveTextContent("Enviar resultado");
	});

	it("hides file input", () => {
		const { container } = render(<ExamUploadButton examId="exam-1" />);
		const fileInput = container.querySelector('input[type="file"]');
		expect(fileInput).toBeInTheDocument();
		expect(fileInput).toHaveClass("hidden");
	});

	it("accepts only pdf and image files", () => {
		const { container } = render(<ExamUploadButton examId="exam-1" />);
		const fileInput = container.querySelector(
			'input[type="file"]',
		) as HTMLInputElement;
		expect(fileInput?.accept).toBe(".pdf,.jpg,.jpeg,.png");
	});

	it("opens file dialog when button is clicked", async () => {
		const { container } = render(<ExamUploadButton examId="exam-1" />);
		const fileInput = container.querySelector(
			'input[type="file"]',
		) as HTMLInputElement;
		const clickSpy = vi.spyOn(fileInput, "click");
		const button = screen.getByRole("button");
		await userEvent.click(button);
		expect(clickSpy).toHaveBeenCalled();
	});
});
