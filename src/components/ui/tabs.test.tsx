import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

describe("Tabs Components", () => {
	it("renders Tabs with data-slot attribute", () => {
		const { container } = render(
			<Tabs>
				<div>Content</div>
			</Tabs>,
		);
		const tabs = container.querySelector('[data-slot="tabs"]');
		expect(tabs).toBeInTheDocument();
	});

	it("renders Tabs with horizontal orientation by default", () => {
		const { container } = render(
			<Tabs>
				<div>Content</div>
			</Tabs>,
		);
		const tabs = container.querySelector('[data-slot="tabs"]');
		expect(tabs).toHaveAttribute("data-orientation", "horizontal");
	});

	it("renders Tabs with vertical orientation", () => {
		const { container } = render(
			<Tabs orientation="vertical">
				<div>Content</div>
			</Tabs>,
		);
		const tabs = container.querySelector('[data-slot="tabs"]');
		expect(tabs).toHaveAttribute("data-orientation", "vertical");
	});

	it("renders TabsList with data-slot attribute", () => {
		const { container } = render(
			<Tabs>
				<TabsList>
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
				</TabsList>
			</Tabs>,
		);
		const list = container.querySelector('[data-slot="tabs-list"]');
		expect(list).toBeInTheDocument();
	});

	it("renders TabsList with default variant", () => {
		const { container } = render(
			<Tabs>
				<TabsList>
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
				</TabsList>
			</Tabs>,
		);
		const list = container.querySelector('[data-slot="tabs-list"]');
		expect(list).toHaveAttribute("data-variant", "default");
	});

	it("renders TabsList with line variant", () => {
		const { container } = render(
			<Tabs>
				<TabsList variant="line">
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
				</TabsList>
			</Tabs>,
		);
		const list = container.querySelector('[data-slot="tabs-list"]');
		expect(list).toHaveAttribute("data-variant", "line");
	});

	it("renders TabsTrigger with data-slot attribute", () => {
		const { container } = render(
			<Tabs>
				<TabsList>
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
				</TabsList>
			</Tabs>,
		);
		const trigger = container.querySelector('[data-slot="tabs-trigger"]');
		expect(trigger).toBeInTheDocument();
	});

	it("renders TabsTrigger with accessible role", () => {
		render(
			<Tabs>
				<TabsList>
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
				</TabsList>
			</Tabs>,
		);
		const trigger = screen.getByRole("tab");
		expect(trigger).toBeInTheDocument();
	});

	it("renders TabsContent with data-slot attribute", () => {
		const { container } = render(
			<Tabs value="tab1">
				<TabsList>
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
				</TabsList>
				<TabsContent value="tab1">Content 1</TabsContent>
			</Tabs>,
		);
		const content = container.querySelector('[data-slot="tabs-content"]');
		expect(content).toBeInTheDocument();
	});

	it("displays correct content for active tab", async () => {
		const user = userEvent.setup();
		render(
			<Tabs defaultValue="tab1">
				<TabsList>
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
					<TabsTrigger value="tab2">Tab 2</TabsTrigger>
				</TabsList>
				<TabsContent value="tab1">Content 1</TabsContent>
				<TabsContent value="tab2">Content 2</TabsContent>
			</Tabs>,
		);
		expect(screen.getByText("Content 1")).toBeInTheDocument();
	});

	it("switches content when tab is clicked", async () => {
		const user = userEvent.setup();
		render(
			<Tabs defaultValue="tab1">
				<TabsList>
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
					<TabsTrigger value="tab2">Tab 2</TabsTrigger>
				</TabsList>
				<TabsContent value="tab1">Content 1</TabsContent>
				<TabsContent value="tab2">Content 2</TabsContent>
			</Tabs>,
		);
		const tab2Button = screen.getByRole("tab", { name: /tab 2/i });
		await user.click(tab2Button);
		expect(screen.getByText("Content 2")).toBeInTheDocument();
	});

	it("applies custom className to Tabs", () => {
		const { container } = render(
			<Tabs className="my-custom-class">
				<div>Content</div>
			</Tabs>,
		);
		const tabs = container.querySelector('[data-slot="tabs"]');
		expect(tabs).toHaveClass("my-custom-class");
	});

	it("renders multiple tabs", () => {
		render(
			<Tabs defaultValue="tab1">
				<TabsList>
					<TabsTrigger value="tab1">Tab 1</TabsTrigger>
					<TabsTrigger value="tab2">Tab 2</TabsTrigger>
					<TabsTrigger value="tab3">Tab 3</TabsTrigger>
				</TabsList>
				<TabsContent value="tab1">Content 1</TabsContent>
				<TabsContent value="tab2">Content 2</TabsContent>
				<TabsContent value="tab3">Content 3</TabsContent>
			</Tabs>,
		);
		expect(screen.getByRole("tab", { name: /tab 1/i })).toBeInTheDocument();
		expect(screen.getByRole("tab", { name: /tab 2/i })).toBeInTheDocument();
		expect(screen.getByRole("tab", { name: /tab 3/i })).toBeInTheDocument();
	});
});
