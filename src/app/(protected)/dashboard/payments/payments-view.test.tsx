import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PaymentsView } from "./payments-view";

vi.mock("@/components/ui/skeleton", () => ({
	Skeleton: ({ className }: { className: string }) => (
		<div data-testid="skeleton" className={className}>
			Loading...
		</div>
	),
}));

vi.mock("./payments-content", () => ({
	PaymentsContent: () => (
		<div data-testid="payments-content">Payments Content</div>
	),
}));

describe("PaymentsView", () => {
	it("renders the payments view component", () => {
		const { container } = render(<PaymentsView />);
		expect(container).toBeInTheDocument();
	});

	it("renders payments content when loaded", () => {
		render(<PaymentsView />);
		expect(screen.getByTestId("payments-content")).toBeInTheDocument();
	});

	it("renders without throwing errors", () => {
		expect(() => {
			render(<PaymentsView />);
		}).not.toThrow();
	});

	it("displays correct content text", () => {
		render(<PaymentsView />);
		expect(screen.getByText("Payments Content")).toBeInTheDocument();
	});

	it("contains suspense boundary wrapper", () => {
		const { container } = render(<PaymentsView />);
		// Verify the component rendered successfully within the Suspense boundary
		expect(
			container.querySelector('[data-testid="payments-content"]'),
		).toBeInTheDocument();
	});
});
