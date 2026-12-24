import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("radix-ui", () => ({
	Collapsible: {
		Root: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="collapsible-root" {...props}>
				{children}
			</div>
		),
		CollapsibleTrigger: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button data-testid="collapsible-trigger" type="button" {...props}>
				{children}
			</button>
		),
		CollapsibleContent: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="collapsible-content" {...props}>
				{children}
			</div>
		),
	},
}));

import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "./collapsible";

describe("Collapsible", () => {
	it("renders collapsible root element", () => {
		render(<Collapsible>Test</Collapsible>);
		expect(screen.getByTestId("collapsible-root")).toBeInTheDocument();
	});

	it("sets data-slot attribute on root", () => {
		render(<Collapsible>Content</Collapsible>);
		expect(screen.getByTestId("collapsible-root")).toHaveAttribute(
			"data-slot",
			"collapsible",
		);
	});

	it("renders trigger button", () => {
		render(
			<Collapsible>
				<CollapsibleTrigger>Trigger</CollapsibleTrigger>
			</Collapsible>,
		);
		expect(screen.getByTestId("collapsible-trigger")).toBeInTheDocument();
	});

	it("sets data-slot on trigger", () => {
		render(
			<Collapsible>
				<CollapsibleTrigger>Toggle</CollapsibleTrigger>
			</Collapsible>,
		);
		expect(screen.getByTestId("collapsible-trigger")).toHaveAttribute(
			"data-slot",
			"collapsible-trigger",
		);
	});

	it("renders trigger text content", () => {
		render(
			<Collapsible>
				<CollapsibleTrigger>Show Details</CollapsibleTrigger>
			</Collapsible>,
		);
		expect(screen.getByText("Show Details")).toBeInTheDocument();
	});

	it("renders collapsible content", () => {
		render(
			<Collapsible>
				<CollapsibleContent>Hidden content</CollapsibleContent>
			</Collapsible>,
		);
		expect(screen.getByTestId("collapsible-content")).toBeInTheDocument();
	});

	it("sets data-slot on content", () => {
		render(
			<Collapsible>
				<CollapsibleContent>Content</CollapsibleContent>
			</Collapsible>,
		);
		expect(screen.getByTestId("collapsible-content")).toHaveAttribute(
			"data-slot",
			"collapsible-content",
		);
	});

	it("renders content text", () => {
		render(
			<Collapsible>
				<CollapsibleContent>Additional information</CollapsibleContent>
			</Collapsible>,
		);
		expect(screen.getByText("Additional information")).toBeInTheDocument();
	});

	it("renders trigger and content together", () => {
		render(
			<Collapsible>
				<CollapsibleTrigger>Expand</CollapsibleTrigger>
				<CollapsibleContent>Expanded content</CollapsibleContent>
			</Collapsible>,
		);
		expect(screen.getByText("Expand")).toBeInTheDocument();
		expect(screen.getByText("Expanded content")).toBeInTheDocument();
	});

	it("accepts custom props on root", () => {
		render(
			<Collapsible data-testid="custom-collapsible" className="custom-class">
				Test
			</Collapsible>,
		);
		expect(screen.getByTestId("custom-collapsible")).toBeInTheDocument();
	});

	it("accepts custom props on trigger", () => {
		render(
			<Collapsible>
				<CollapsibleTrigger className="custom-trigger" data-id="trigger-1">
					Click
				</CollapsibleTrigger>
			</Collapsible>,
		);
		const trigger = screen.getByTestId("collapsible-trigger");
		expect(trigger).toHaveClass("custom-trigger");
		expect(trigger).toHaveAttribute("data-id", "trigger-1");
	});

	it("accepts custom props on content", () => {
		render(
			<Collapsible>
				<CollapsibleContent className="custom-content">Info</CollapsibleContent>
			</Collapsible>,
		);
		expect(screen.getByTestId("collapsible-content")).toHaveClass(
			"custom-content",
		);
	});

	it("renders complex content structure", () => {
		render(
			<Collapsible>
				<CollapsibleTrigger>Toggle</CollapsibleTrigger>
				<CollapsibleContent>
					<div>
						<p>Nested content</p>
						<button type="button">Action</button>
					</div>
				</CollapsibleContent>
			</Collapsible>,
		);
		expect(screen.getByText("Nested content")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Action" })).toBeInTheDocument();
	});
});
