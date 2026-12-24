import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "./card";

describe("Card Components", () => {
	it("renders Card with default size", () => {
		const { container } = render(
			<Card>
				<div>content</div>
			</Card>,
		);

		const card = container.querySelector("div[data-slot='card']");
		expect(card).toBeInTheDocument();
		expect(card).toHaveAttribute("data-size", "default");
	});

	it("renders Card with sm size", () => {
		const { container } = render(
			<Card size="sm">
				<div>content</div>
			</Card>,
		);

		const card = container.querySelector("div[data-slot='card']");
		expect(card).toHaveAttribute("data-size", "sm");
	});

	it("applies custom className to Card", () => {
		const { container } = render(
			<Card className="custom-card">
				<div>content</div>
			</Card>,
		);

		const card = container.querySelector("div[data-slot='card']");
		expect(card).toHaveClass("custom-card");
	});

	it("renders CardHeader element", () => {
		const { container } = render(<CardHeader>Header</CardHeader>);

		const header = container.querySelector("div[data-slot='card-header']");
		expect(header).toBeInTheDocument();
		expect(screen.getByText("Header")).toBeInTheDocument();
	});

	it("renders CardTitle element", () => {
		const { container } = render(<CardTitle>Title</CardTitle>);

		const title = container.querySelector("div[data-slot='card-title']");
		expect(title).toBeInTheDocument();
		expect(screen.getByText("Title")).toBeInTheDocument();
	});

	it("renders CardDescription element", () => {
		const { container } = render(
			<CardDescription>Description</CardDescription>,
		);

		const description = container.querySelector(
			"div[data-slot='card-description']",
		);
		expect(description).toBeInTheDocument();
		expect(screen.getByText("Description")).toBeInTheDocument();
	});

	it("renders CardAction element", () => {
		const { container } = render(<CardAction>Action</CardAction>);

		const action = container.querySelector("div[data-slot='card-action']");
		expect(action).toBeInTheDocument();
		expect(screen.getByText("Action")).toBeInTheDocument();
	});

	it("renders CardContent element", () => {
		const { container } = render(<CardContent>Content</CardContent>);

		const content = container.querySelector("div[data-slot='card-content']");
		expect(content).toBeInTheDocument();
		expect(screen.getByText("Content")).toBeInTheDocument();
	});

	it("renders CardFooter element", () => {
		const { container } = render(<CardFooter>Footer</CardFooter>);

		const footer = container.querySelector("div[data-slot='card-footer']");
		expect(footer).toBeInTheDocument();
		expect(screen.getByText("Footer")).toBeInTheDocument();
	});

	it("renders complete card structure", () => {
		const { container } = render(
			<Card>
				<CardHeader>
					<CardTitle>Card Title</CardTitle>
					<CardDescription>Card Description</CardDescription>
				</CardHeader>
				<CardContent>Main content goes here</CardContent>
				<CardFooter>Footer content</CardFooter>
			</Card>,
		);

		expect(screen.getByText("Card Title")).toBeInTheDocument();
		expect(screen.getByText("Card Description")).toBeInTheDocument();
		expect(screen.getByText("Main content goes here")).toBeInTheDocument();
		expect(screen.getByText("Footer content")).toBeInTheDocument();

		const card = container.querySelector("div[data-slot='card']");
		expect(card).toBeInTheDocument();
	});

	it("renders card with action button", () => {
		const { container } = render(
			<Card>
				<CardHeader>
					<CardTitle>Title</CardTitle>
					<CardAction>Action</CardAction>
				</CardHeader>
			</Card>,
		);

		const action = container.querySelector("div[data-slot='card-action']");
		expect(action).toBeInTheDocument();
		expect(screen.getByText("Action")).toBeInTheDocument();
	});

	it("applies className to CardHeader", () => {
		const { container } = render(
			<CardHeader className="bg-blue-100">Header</CardHeader>,
		);

		const header = container.querySelector("div[data-slot='card-header']");
		expect(header).toHaveClass("bg-blue-100");
	});

	it("applies className to CardTitle", () => {
		const { container } = render(
			<CardTitle className="text-xl">Title</CardTitle>,
		);

		const title = container.querySelector("div[data-slot='card-title']");
		expect(title).toHaveClass("text-xl");
	});

	it("renders nested card sections", () => {
		const { container } = render(
			<Card size="sm">
				<CardHeader>
					<div>Nested Header</div>
				</CardHeader>
				<CardContent>
					<div>Nested Content</div>
				</CardContent>
				<CardFooter>
					<div>Nested Footer</div>
				</CardFooter>
			</Card>,
		);

		expect(screen.getByText("Nested Header")).toBeInTheDocument();
		expect(screen.getByText("Nested Content")).toBeInTheDocument();
		expect(screen.getByText("Nested Footer")).toBeInTheDocument();

		const card = container.querySelector(
			"div[data-slot='card'][data-size='sm']",
		);
		expect(card).toBeInTheDocument();
	});
});
