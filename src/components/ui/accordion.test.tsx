import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@remixicon/react", () => ({
	RiArrowDownSLine: () => <span data-testid="arrow-down">↓</span>,
	RiArrowUpSLine: () => <span data-testid="arrow-up">↑</span>,
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("radix-ui", () => ({
	Accordion: {
		Root: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="accordion-root" {...props}>
				{children}
			</div>
		),
		Item: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="accordion-item" {...props}>
				{children}
			</div>
		),
		Header: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="accordion-header" {...props}>
				{children}
			</div>
		),
		Trigger: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button data-testid="accordion-trigger" type="button" {...props}>
				{children}
			</button>
		),
		Content: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="accordion-content" {...props}>
				{children}
			</div>
		),
	},
}));

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "./accordion";

describe("Accordion", () => {
	it("renders accordion root with correct data-slot", () => {
		render(<Accordion>Content</Accordion>);
		expect(screen.getByTestId("accordion-root")).toHaveAttribute(
			"data-slot",
			"accordion",
		);
	});

	it("renders accordion root with flex flex-col classes", () => {
		const { container } = render(<Accordion>Test</Accordion>);
		const root = screen.getByTestId("accordion-root");
		expect(root).toHaveClass("flex", "w-full", "flex-col");
	});

	it("renders accordion item with data-slot", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">Test</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByTestId("accordion-item")).toHaveAttribute(
			"data-slot",
			"accordion-item",
		);
	});

	it("renders accordion item with not-last:border-b class", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">Test</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByTestId("accordion-item")).toHaveClass(
			"not-last:border-b",
		);
	});

	it("renders accordion trigger button", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">
					<AccordionTrigger>Trigger</AccordionTrigger>
				</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByTestId("accordion-trigger")).toBeInTheDocument();
	});

	it("renders trigger with data-slot attribute", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">
					<AccordionTrigger>Open</AccordionTrigger>
				</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByTestId("accordion-trigger")).toHaveAttribute(
			"data-slot",
			"accordion-trigger",
		);
	});

	it("renders trigger text content", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">
					<AccordionTrigger>Expandable Section</AccordionTrigger>
				</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByText("Expandable Section")).toBeInTheDocument();
	});

	it("renders down arrow icon by default", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">
					<AccordionTrigger>Item</AccordionTrigger>
				</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByTestId("arrow-down")).toBeInTheDocument();
	});

	it("renders accordion content", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">
					<AccordionContent>Content here</AccordionContent>
				</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByTestId("accordion-content")).toBeInTheDocument();
	});

	it("renders content with data-slot attribute", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">
					<AccordionContent>Test</AccordionContent>
				</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByTestId("accordion-content")).toHaveAttribute(
			"data-slot",
			"accordion-content",
		);
	});

	it("renders content text", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1">
					<AccordionContent>Detailed information here</AccordionContent>
				</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByText("Detailed information here")).toBeInTheDocument();
	});

	it("accepts custom className on accordion", () => {
		const { container } = render(
			<Accordion className="custom-accordion">Test</Accordion>,
		);
		expect(screen.getByTestId("accordion-root")).toHaveClass(
			"custom-accordion",
		);
	});

	it("accepts custom className on item", () => {
		render(
			<Accordion>
				<AccordionItem value="item-1" className="custom-item">
					Test
				</AccordionItem>
			</Accordion>,
		);
		expect(screen.getByTestId("accordion-item")).toHaveClass("custom-item");
	});
});
