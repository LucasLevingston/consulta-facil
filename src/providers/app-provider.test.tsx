import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/bottom-nav", () => ({
	BottomNav: () => <div data-testid="bottom-nav">BottomNav</div>,
}));

vi.mock("@/components/Footer", () => ({
	Footer: () => <div data-testid="footer">Footer</div>,
}));

vi.mock("@/components/Header", () => ({
	Header: () => <div data-testid="header">Header</div>,
}));

vi.mock("@/store/useUserStore", () => ({
	useUserStore: () => ({
		loadUser: vi.fn(),
	}),
}));

import { AppProvider } from "./app-provider";

describe("AppProvider", () => {
	it("renders header, main content, footer, and bottom nav", () => {
		render(
			<AppProvider>
				<div data-testid="test-content">Test Content</div>
			</AppProvider>,
		);

		expect(screen.getByTestId("header")).toBeInTheDocument();
		expect(screen.getByTestId("footer")).toBeInTheDocument();
		expect(screen.getByTestId("bottom-nav")).toBeInTheDocument();
		expect(screen.getByTestId("test-content")).toBeInTheDocument();
	});

	it("renders children inside main container", () => {
		render(
			<AppProvider>
				<span>Child Content</span>
			</AppProvider>,
		);

		expect(screen.getByText("Child Content")).toBeInTheDocument();
	});

	it("applies correct layout structure with flex columns", () => {
		const { container } = render(
			<AppProvider>
				<div>Content</div>
			</AppProvider>,
		);

		const mainDiv = container.querySelector(".flex.min-h-screen.flex-col");
		expect(mainDiv).toBeInTheDocument();
	});

	it("renders gradient background on main element", () => {
		const { container } = render(
			<AppProvider>
				<div>Content</div>
			</AppProvider>,
		);

		const main = container.querySelector(
			".bg-gradient-to-br.from-background.via-primary\\/5.to-background",
		);
		expect(main).toBeInTheDocument();
	});

	it("contains max-width container for children", () => {
		const { container } = render(
			<AppProvider>
				<div>Content</div>
			</AppProvider>,
		);

		const maxWidthDiv = container.querySelector(".max-w-\\[1800px\\]");
		expect(maxWidthDiv).toBeInTheDocument();
	});

	it("renders multiple children correctly", () => {
		render(
			<AppProvider>
				<div>First Child</div>
				<div>Second Child</div>
			</AppProvider>,
		);

		expect(screen.getByText("First Child")).toBeInTheDocument();
		expect(screen.getByText("Second Child")).toBeInTheDocument();
	});
});
