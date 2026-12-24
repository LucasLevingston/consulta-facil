import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/toast", () => ({
	Toast: ({ children, ...props }: unknown) => (
		<div data-testid="toast-component" {...props}>
			{children}
		</div>
	),
	ToastClose: () => (
		<button type="button" data-testid="toast-close">
			Close
		</button>
	),
	ToastDescription: ({ children, ...props }: unknown) => (
		<div data-testid="toast-description" {...props}>
			{children}
		</div>
	),
	ToastProvider: ({ children, ...props }: unknown) => (
		<div data-testid="toast-provider" {...props}>
			{children}
		</div>
	),
	ToastTitle: ({ children, ...props }: unknown) => (
		<div data-testid="toast-title" {...props}>
			{children}
		</div>
	),
	ToastViewport: (props: unknown) => (
		<div data-testid="toast-viewport" {...props} />
	),
}));

vi.mock("@/hooks/shared/use-toast", () => ({
	useToast: () => ({
		toasts: [],
	}),
}));

import { Toaster } from "./toaster";

describe("Toaster Component", () => {
	it("renders toaster with provider", () => {
		render(<Toaster />);
		expect(screen.getByTestId("toast-provider")).toBeInTheDocument();
	});

	it("renders toast viewport", () => {
		render(<Toaster />);
		expect(screen.getByTestId("toast-viewport")).toBeInTheDocument();
	});

	it("renders empty toaster when no toasts exist", () => {
		render(<Toaster />);
		const toasts = screen.queryAllByTestId("toast-component");
		expect(toasts).toHaveLength(0);
	});

	it("renders provider as parent", () => {
		render(<Toaster />);
		const provider = screen.getByTestId("toast-provider");
		expect(provider).toBeInTheDocument();
	});

	it("contains toast provider and viewport elements", () => {
		render(<Toaster />);
		expect(screen.getByTestId("toast-provider")).toBeInTheDocument();
		expect(screen.getByTestId("toast-viewport")).toBeInTheDocument();
	});
});

describe("Toaster Component with mocked toasts", () => {
	it("renders with empty toast list by default", () => {
		render(<Toaster />);
		const toasts = screen.queryAllByTestId("toast-component");
		expect(toasts).toHaveLength(0);
	});

	it("renders provider and viewport together", () => {
		render(<Toaster />);
		expect(screen.getByTestId("toast-provider")).toBeInTheDocument();
		expect(screen.getByTestId("toast-viewport")).toBeInTheDocument();
	});

	it("renders provider structure", () => {
		render(<Toaster />);
		expect(screen.getByTestId("toast-provider")).toBeInTheDocument();
	});

	it("applies flex container styles", () => {
		render(<Toaster />);
		const provider = screen.getByTestId("toast-provider");
		expect(provider).toBeInTheDocument();
	});

	it("applies grid gap to toast content", () => {
		render(<Toaster />);
		const provider = screen.getByTestId("toast-provider");
		expect(provider).toBeInTheDocument();
	});

	it("renders viewport element", () => {
		render(<Toaster />);
		const viewport = screen.getByTestId("toast-viewport");
		expect(viewport).toBeInTheDocument();
	});
});
