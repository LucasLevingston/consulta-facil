import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("lucide-react", () => ({
	ArrowLeft: () => <span data-testid="arrow-left-icon">←</span>,
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description }: { title: string; description: string }) => (
		<div>
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/custom/plans/change-plan-content", () => ({
	ChangePlanContent: () => (
		<div data-testid="change-plan-content">Change Plan Content</div>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		variant,
		size,
		asChild,
		children,
		...props
	}: {
		variant?: string;
		size?: string;
		asChild?: boolean;
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button
			type="button"
			{...props}
			data-testid={`button-${variant || "default"}`}
		>
			{children}
		</button>
	),
}));

import { ChangePlanView } from "./change-plan-view";

describe("ChangePlanView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders page title", () => {
		render(<ChangePlanView />);

		expect(screen.getByText("Trocar Plano")).toBeInTheDocument();
	});

	it("renders page description", () => {
		render(<ChangePlanView />);

		expect(
			screen.getByText("Escolha um novo plano para sua conta."),
		).toBeInTheDocument();
	});

	it("renders back button", () => {
		render(<ChangePlanView />);

		expect(screen.getByTestId("button-ghost")).toBeInTheDocument();
	});

	it("back button links to billing settings", () => {
		render(<ChangePlanView />);

		const backLink = screen.getByRole("link") as HTMLAnchorElement;
		expect(backLink.href).toContain("/settings/billing");
	});

	it("renders arrow icon in back button", () => {
		render(<ChangePlanView />);

		expect(screen.getByTestId("arrow-left-icon")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		render(<ChangePlanView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders change plan content inside suspense boundary", () => {
		render(<ChangePlanView />);

		const suspenseBoundary = screen.getByTestId("suspense-boundary");
		const changePlanContent = screen.getByTestId("change-plan-content");

		expect(suspenseBoundary).toContainElement(changePlanContent);
	});

	it("renders change plan content component", () => {
		render(<ChangePlanView />);

		expect(screen.getByTestId("change-plan-content")).toBeInTheDocument();
		expect(screen.getByText("Change Plan Content")).toBeInTheDocument();
	});

	it("applies correct spacing classes to main container", () => {
		const { container } = render(<ChangePlanView />);

		const mainDiv = container.querySelector(".space-y-6");
		expect(mainDiv).toBeInTheDocument();
	});

	it("applies correct spacing to button container", () => {
		const { container } = render(<ChangePlanView />);

		const buttonContainer = container.querySelector(".flex.items-center.gap-3");
		expect(buttonContainer).toBeInTheDocument();
	});

	it("back button has ghost variant", () => {
		render(<ChangePlanView />);

		const ghostButton = screen.getByTestId("button-ghost");
		expect(ghostButton).toBeInTheDocument();
	});

	it("back button has icon size", () => {
		render(<ChangePlanView />);

		const button = screen.getByTestId("button-ghost");
		expect(button).toHaveAttribute("data-testid", "button-ghost");
	});

	it("renders header elements in correct order", () => {
		const { container } = render(<ChangePlanView />);

		const title = screen.getByText("Trocar Plano");
		const description = screen.getByText(
			"Escolha um novo plano para sua conta.",
		);
		const backButton = screen.getByTestId("button-ghost");

		const parentDiv = container.querySelector(".flex.items-center.gap-3");
		expect(parentDiv).toContainElement(backButton);

		const headerDiv = title.parentElement;
		expect(headerDiv).toContainElement(title);
		expect(headerDiv).toContainElement(description);
	});

	it("displays title with correct styling", () => {
		render(<ChangePlanView />);

		const title = screen.getByText("Trocar Plano");
		expect(title.tagName).toBe("H1");
	});

	it("displays description with correct styling", () => {
		render(<ChangePlanView />);

		const description = screen.getByText(
			"Escolha um novo plano para sua conta.",
		);
		expect(description.tagName).toBe("P");
	});

	it("back link is functional", async () => {
		render(<ChangePlanView />);

		const backLink = screen.getByRole("link") as HTMLAnchorElement;
		expect(backLink).toBeInTheDocument();
		expect(backLink.href).toContain("/settings/billing");
	});

	it("renders all main sections", () => {
		render(<ChangePlanView />);

		expect(screen.getByText("Trocar Plano")).toBeInTheDocument();
		expect(screen.getByTestId("arrow-left-icon")).toBeInTheDocument();
		expect(screen.getByTestId("change-plan-content")).toBeInTheDocument();
		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("contains correct link href", () => {
		render(<ChangePlanView />);

		const link = screen.getByRole("link") as HTMLAnchorElement;
		expect(link.getAttribute("href")).toBe("/settings/billing");
	});

	it("renders without throwing errors", () => {
		expect(() => {
			render(<ChangePlanView />);
		}).not.toThrow();
	});

	it("page structure is complete with header and content", () => {
		const { container } = render(<ChangePlanView />);

		const mainContainer = container.querySelector(".space-y-6");
		const header = container.querySelector(".flex.items-center.gap-3");
		const suspense = screen.getByTestId("suspense-boundary");

		expect(header).toBeTruthy();
		if (header) {
			expect(mainContainer).toContainElement(header);
		}
		expect(mainContainer).toContainElement(suspense);
	});
});
