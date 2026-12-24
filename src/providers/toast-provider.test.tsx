import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/sonner", () => ({
	Toaster: (props: Record<string, unknown>) => (
		<div
			data-testid="toaster"
			data-rich-colors={String(props.richColors)}
			data-close-button={String(props.closeButton)}
			data-position={String(props.position)}
		>
			Toaster
		</div>
	),
}));

import { ToastProvider } from "./toast-provider";

describe("ToastProvider", () => {
	it("renders Toaster component", () => {
		const { container } = render(<ToastProvider />);
		expect(
			container.querySelector('[data-testid="toaster"]'),
		).toBeInTheDocument();
	});

	it("passes richColors prop as true", () => {
		const { container } = render(<ToastProvider />);
		const toaster = container.querySelector('[data-testid="toaster"]');
		expect(toaster).toHaveAttribute("data-rich-colors", "true");
	});

	it("passes closeButton prop as true", () => {
		const { container } = render(<ToastProvider />);
		const toaster = container.querySelector('[data-testid="toaster"]');
		expect(toaster).toHaveAttribute("data-close-button", "true");
	});

	it("passes position prop as top-right", () => {
		const { container } = render(<ToastProvider />);
		const toaster = container.querySelector('[data-testid="toaster"]');
		expect(toaster).toHaveAttribute("data-position", "top-right");
	});

	it("renders without throwing errors", () => {
		expect(() => render(<ToastProvider />)).not.toThrow();
	});

	it("component is a valid React component", () => {
		const { container } = render(<ToastProvider />);
		expect(container.children.length).toBeGreaterThan(0);
	});
});
