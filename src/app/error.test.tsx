import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/error-state/error-state", () => ({
	ErrorState: ({
		message,
		onRetry,
	}: {
		message: string;
		onRetry: () => void;
	}) => (
		<div data-testid="error-state">
			<div>{message}</div>
			<button type="button" onClick={onRetry} data-testid="retry-button">
				Retry
			</button>
		</div>
	),
}));

import ErrorPage from "./error";

describe("ErrorPage", () => {
	const mockReset = vi.fn();
	const mockError = new Error("Test error message");

	beforeEach(() => {
		vi.clearAllMocks();
		vi.spyOn(console, "error").mockImplementation(() => {});
	});

	it("renders without crashing", () => {
		render(<ErrorPage error={mockError} reset={mockReset} />);
		expect(screen.getByTestId("error-state")).toBeInTheDocument();
	});

	it("displays the error state component", () => {
		render(<ErrorPage error={mockError} reset={mockReset} />);

		expect(
			screen.getByText("Ocorreu um erro inesperado. Tente novamente."),
		).toBeInTheDocument();
	});

	it("passes reset function to ErrorState", () => {
		render(<ErrorPage error={mockError} reset={mockReset} />);

		const retryButton = screen.getByTestId("retry-button");
		retryButton.click();

		expect(mockReset).toHaveBeenCalled();
	});

	it("logs the error to console", () => {
		const consoleErrorSpy = vi.spyOn(console, "error");

		render(<ErrorPage error={mockError} reset={mockReset} />);

		expect(consoleErrorSpy).toHaveBeenCalledWith(mockError);

		consoleErrorSpy.mockRestore();
	});

	it("renders with flex container layout", () => {
		const { container } = render(
			<ErrorPage error={mockError} reset={mockReset} />,
		);

		const mainDiv = container.firstChild;
		expect(mainDiv).toHaveClass("flex");
		expect(mainDiv).toHaveClass("min-h-screen");
		expect(mainDiv).toHaveClass("items-center");
		expect(mainDiv).toHaveClass("justify-center");
	});

	it("accepts error with digest property", () => {
		const errorWithDigest: Error & { digest?: string } = new Error(
			"Error with digest",
		);
		errorWithDigest.digest = "digest-12345";

		render(<ErrorPage error={errorWithDigest} reset={mockReset} />);

		expect(screen.getByTestId("error-state")).toBeInTheDocument();
	});

	it("calls console.error whenever error prop changes", () => {
		const consoleErrorSpy = vi.spyOn(console, "error");

		const error1 = new Error("Error 1");
		const { rerender } = render(<ErrorPage error={error1} reset={mockReset} />);

		const error2 = new Error("Error 2");
		rerender(<ErrorPage error={error2} reset={mockReset} />);

		expect(consoleErrorSpy).toHaveBeenCalledTimes(2);
		expect(consoleErrorSpy).toHaveBeenNthCalledWith(1, error1);
		expect(consoleErrorSpy).toHaveBeenNthCalledWith(2, error2);

		consoleErrorSpy.mockRestore();
	});

	it("renders the error boundary container", () => {
		const { container } = render(
			<ErrorPage error={mockError} reset={mockReset} />,
		);

		expect(container.querySelectorAll("div").length).toBeGreaterThan(0);
	});
});
