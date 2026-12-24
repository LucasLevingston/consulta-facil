import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/error-state/error-state", () => ({
	ErrorState: ({
		message,
		onRetry,
	}: {
		message: string;
		onRetry: () => void;
	}) => (
		<div data-testid="error-state">
			<p>{message}</p>
			<button type="button" onClick={onRetry} data-testid="retry-button">
				Retry
			</button>
		</div>
	),
}));

import ProtectedErrorPage from "./error";

describe("ProtectedErrorPage", () => {
	it("renders error state component with correct message", () => {
		const mockReset = vi.fn();
		const mockError = new Error("Test error");

		render(<ProtectedErrorPage error={mockError} reset={mockReset} />);

		expect(
			screen.getByText("Ocorreu um erro inesperado. Tente novamente."),
		).toBeInTheDocument();
	});

	it("calls reset function when retry button is clicked", () => {
		const mockReset = vi.fn();
		const mockError = new Error("Test error");

		render(<ProtectedErrorPage error={mockError} reset={mockReset} />);

		const retryButton = screen.getByTestId("retry-button");
		retryButton.click();

		expect(mockReset).toHaveBeenCalledOnce();
	});

	it("renders error state within centered container", () => {
		const mockReset = vi.fn();
		const mockError = new Error("Test error");

		const { container } = render(
			<ProtectedErrorPage error={mockError} reset={mockReset} />,
		);

		const outerDiv = container.querySelector(
			".flex.min-h-screen.items-center.justify-center",
		);
		expect(outerDiv).toBeInTheDocument();
	});

	it("displays error state with digest when provided", () => {
		const mockReset = vi.fn();
		const mockError = new Error("Test error");
		mockError.digest = "error-digest-123";

		render(<ProtectedErrorPage error={mockError} reset={mockReset} />);

		expect(screen.getByTestId("error-state")).toBeInTheDocument();
	});

	it("handles multiple retry attempts", () => {
		const mockReset = vi.fn();
		const mockError = new Error("Test error");

		render(<ProtectedErrorPage error={mockError} reset={mockReset} />);

		const retryButton = screen.getByTestId("retry-button");
		retryButton.click();
		retryButton.click();
		retryButton.click();

		expect(mockReset).toHaveBeenCalledTimes(3);
	});
});
