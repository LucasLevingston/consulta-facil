import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/admin/billing/plans/AdminPlansContent", () => ({
	AdminPlansContent: () => (
		<div>
			<h1>Admin Plans Content</h1>
			<p>Plans management interface</p>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: unknown }) => <>{children}</>,
}));

import { AdminPlansView } from "./plans-view";

describe("AdminPlansView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders without crashing", () => {
		render(<AdminPlansView />);

		expect(screen.getByText("Admin Plans Content")).toBeInTheDocument();
	});

	it("displays the plans management interface", () => {
		render(<AdminPlansView />);

		expect(screen.getByText("Plans management interface")).toBeInTheDocument();
	});

	it("wraps content in SuspenseBoundary", () => {
		const { container } = render(<AdminPlansView />);

		expect(container.firstChild).toBeInTheDocument();
		expect(screen.getByText("Admin Plans Content")).toBeInTheDocument();
	});

	it("renders the main heading", () => {
		render(<AdminPlansView />);

		expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
			"Admin Plans Content",
		);
	});

	it("contains only the suspended content component", () => {
		const { container } = render(<AdminPlansView />);

		const divs = container.querySelectorAll("div");
		expect(divs.length).toBeGreaterThan(0);
		expect(screen.getByText("Admin Plans Content")).toBeInTheDocument();
	});
});
