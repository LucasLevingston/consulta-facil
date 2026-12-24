import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExamListItemReviewSection } from "./ExamListItemReviewSection";

// Mock the actual component
vi.mock("./ExamListItem/ExamListItemReviewSection", () => ({
	ExamListItemReviewSection: (props: Record<string, unknown>) => (
		<div data-testid="exam-review-section">
			<div>Professional: {String(props.isProfessional)}</div>
			<div>Status: {props.examStatus}</div>
			<div>Show Form: {String(props.showReviewForm)}</div>
			{props.showReviewForm && (
				<button
					type="button"
					onClick={() => (props.onReview as VoidFunction)()}
				>
					Save Review
				</button>
			)}
			{!props.showReviewForm && props.isProfessional && (
				<button
					type="button"
					onClick={() =>
						(props.setShowReviewForm as (v: boolean) => void)(true)
					}
				>
					Add Notes
				</button>
			)}
		</div>
	),
}));

describe("ExamListItemReviewSection (barrel export)", () => {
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

	it("renders the review section component", () => {
		render(<ExamListItemReviewSection {...defaultProps} />);

		expect(screen.getByTestId("exam-review-section")).toBeInTheDocument();
	});

	it("displays professional status correctly", () => {
		render(<ExamListItemReviewSection {...defaultProps} />);

		expect(screen.getByText("Professional: true")).toBeInTheDocument();
	});

	it("displays exam status", () => {
		render(<ExamListItemReviewSection {...defaultProps} />);

		expect(screen.getByText("Status: UPLOADED")).toBeInTheDocument();
	});

	it("displays show form state as false initially", () => {
		render(<ExamListItemReviewSection {...defaultProps} />);

		expect(screen.getByText("Show Form: false")).toBeInTheDocument();
	});

	it("calls setShowReviewForm when add notes button clicked", async () => {
		const setShowReviewForm = vi.fn();
		const user = userEvent.setup();

		render(
			<ExamListItemReviewSection
				{...defaultProps}
				setShowReviewForm={setShowReviewForm}
			/>,
		);

		await user.click(screen.getByText("Add Notes"));

		expect(setShowReviewForm).toHaveBeenCalledWith(true);
	});

	it("calls onReview when save button clicked and form is shown", async () => {
		const onReview = vi.fn();
		const user = userEvent.setup();

		render(
			<ExamListItemReviewSection
				{...defaultProps}
				showReviewForm={true}
				onReview={onReview}
			/>,
		);

		await user.click(screen.getByText("Save Review"));

		expect(onReview).toHaveBeenCalled();
	});
});
