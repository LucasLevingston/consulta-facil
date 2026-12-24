import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
	Breadcrumb,
	BreadcrumbEllipsis,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "./breadcrumb";

describe("Breadcrumb Components", () => {
	it("renders Breadcrumb with correct aria label", () => {
		const { container } = render(
			<Breadcrumb>
				<div>content</div>
			</Breadcrumb>,
		);

		const nav = container.querySelector("nav[aria-label='breadcrumb']");
		expect(nav).toBeInTheDocument();
	});

	it("applies custom className to Breadcrumb", () => {
		const { container } = render(
			<Breadcrumb className="custom-class">
				<div>content</div>
			</Breadcrumb>,
		);

		const nav = container.querySelector("nav");
		expect(nav).toHaveClass("custom-class");
	});

	it("renders BreadcrumbList as ol element", () => {
		const { container } = render(<BreadcrumbList />);

		expect(
			container.querySelector("ol[data-slot='breadcrumb-list']"),
		).toBeInTheDocument();
	});

	it("renders BreadcrumbItem as li element", () => {
		const { container } = render(<BreadcrumbItem>Item</BreadcrumbItem>);

		expect(
			container.querySelector("li[data-slot='breadcrumb-item']"),
		).toBeInTheDocument();
	});

	it("renders BreadcrumbLink as anchor tag", () => {
		const { container } = render(
			<BreadcrumbLink href="/home">Home</BreadcrumbLink>,
		);

		const link = container.querySelector("a[data-slot='breadcrumb-link']");
		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute("href", "/home");
	});

	it("renders BreadcrumbPage with correct role and attributes", () => {
		const { container } = render(<BreadcrumbPage>Current Page</BreadcrumbPage>);

		const page = container.querySelector("span[data-slot='breadcrumb-page']");
		expect(page).toBeInTheDocument();
		expect(page).toHaveAttribute("role", "link");
		expect(page).toHaveAttribute("aria-disabled", "true");
		expect(page).toHaveAttribute("aria-current", "page");
	});

	it("renders BreadcrumbPage with correct text", () => {
		render(<BreadcrumbPage>Current Page</BreadcrumbPage>);

		expect(screen.getByText("Current Page")).toBeInTheDocument();
	});

	it("renders BreadcrumbSeparator with default icon", () => {
		const { container } = render(<BreadcrumbSeparator />);

		const separator = container.querySelector(
			"li[data-slot='breadcrumb-separator']",
		);
		expect(separator).toBeInTheDocument();
		expect(separator).toHaveAttribute("role", "presentation");
		expect(separator).toHaveAttribute("aria-hidden", "true");
	});

	it("renders BreadcrumbSeparator with custom children", () => {
		const { container } = render(
			<BreadcrumbSeparator>
				<span>/</span>
			</BreadcrumbSeparator>,
		);

		expect(screen.getByText("/")).toBeInTheDocument();
	});

	it("renders BreadcrumbEllipsis with correct attributes", () => {
		const { container } = render(<BreadcrumbEllipsis />);

		const ellipsis = container.querySelector(
			"span[data-slot='breadcrumb-ellipsis']",
		);
		expect(ellipsis).toBeInTheDocument();
		expect(ellipsis).toHaveAttribute("role", "presentation");
		expect(ellipsis).toHaveAttribute("aria-hidden", "true");
	});

	it("renders BreadcrumbEllipsis with sr-only text", () => {
		render(<BreadcrumbEllipsis />);

		const srOnly = screen.getByText("More");
		expect(srOnly).toHaveClass("sr-only");
	});

	it("renders complete breadcrumb navigation structure", () => {
		const { container } = render(
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href="/">Home</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href="/docs">Documentation</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Current</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>,
		);

		const nav = container.querySelector("nav[aria-label='breadcrumb']");
		const ol = container.querySelector("ol[data-slot='breadcrumb-list']");
		const items = container.querySelectorAll("li[data-slot='breadcrumb-item']");

		expect(nav).toBeInTheDocument();
		expect(ol).toBeInTheDocument();
		expect(items.length).toBe(3);
	});
});
