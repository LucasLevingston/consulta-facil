import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "./pagination";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		asChild,
		variant,
		size,
		className,
		...props
	}: unknown) => {
		const ButtonComponent = asChild ? "a" : "button";
		return (
			<ButtonComponent
				type="button"
				data-variant={variant}
				data-size={size}
				className={className}
				{...props}
			>
				{children}
			</ButtonComponent>
		);
	},
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes
			.filter((c) => typeof c === "string")
			.join(" ")
			.trim();
	},
}));

describe("Pagination Components", () => {
	it("renders Pagination nav element", () => {
		const { container } = render(
			<Pagination>
				<div>content</div>
			</Pagination>,
		);

		const nav = container.querySelector(
			"nav[role='navigation'][aria-label='pagination']",
		);
		expect(nav).toBeInTheDocument();
	});

	it("applies custom className to Pagination", () => {
		const { container } = render(
			<Pagination className="custom-class">
				<div>content</div>
			</Pagination>,
		);

		const nav = container.querySelector("nav");
		expect(nav).toHaveClass("custom-class");
	});

	it("renders PaginationContent as ul element", () => {
		const { container } = render(<PaginationContent />);

		const ul = container.querySelector("ul[data-slot='pagination-content']");
		expect(ul).toBeInTheDocument();
	});

	it("renders PaginationItem as li element", () => {
		const { container } = render(<PaginationItem>Item</PaginationItem>);

		const li = container.querySelector("li[data-slot='pagination-item']");
		expect(li).toBeInTheDocument();
		expect(screen.getByText("Item")).toBeInTheDocument();
	});

	it("renders PaginationLink as active link", () => {
		const { container } = render(
			<PaginationLink href="/page/1" isActive={true}>
				1
			</PaginationLink>,
		);

		const link = container.querySelector("a[data-active='true']");
		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute("aria-current", "page");
		expect(screen.getByText("1")).toBeInTheDocument();
	});

	it("renders PaginationLink as inactive link", () => {
		const { container } = render(
			<PaginationLink href="/page/2" isActive={false}>
				2
			</PaginationLink>,
		);

		const link = container.querySelector("a[data-active='false']");
		expect(link).toBeInTheDocument();
		expect(link).not.toHaveAttribute("aria-current");
	});

	it("renders PaginationPrevious button with text", () => {
		const { container } = render(
			<PaginationPrevious href="/page/1" text="Previous" />,
		);

		expect(screen.getByText("Previous")).toBeInTheDocument();
		expect(screen.getByLabelText("Go to previous page")).toBeInTheDocument();
	});

	it("renders PaginationPrevious with default text", () => {
		render(<PaginationPrevious href="/page/1" />);

		expect(screen.getByText("Previous")).toBeInTheDocument();
	});

	it("renders PaginationNext button with text", () => {
		const { container } = render(<PaginationNext href="/page/3" text="Next" />);

		expect(screen.getByText("Next")).toBeInTheDocument();
		expect(screen.getByLabelText("Go to next page")).toBeInTheDocument();
	});

	it("renders PaginationNext with default text", () => {
		render(<PaginationNext href="/page/3" />);

		expect(screen.getByText("Next")).toBeInTheDocument();
	});

	it("renders PaginationEllipsis with aria-hidden", () => {
		const { container } = render(<PaginationEllipsis />);

		const ellipsis = container.querySelector(
			"span[data-slot='pagination-ellipsis']",
		);
		expect(ellipsis).toBeInTheDocument();
		expect(ellipsis).toHaveAttribute("aria-hidden", "true");
	});

	it("renders PaginationEllipsis with sr-only text", () => {
		render(<PaginationEllipsis />);

		expect(screen.getByText("More pages")).toBeInTheDocument();
	});

	it("renders complete pagination structure", () => {
		const { container } = render(
			<Pagination>
				<PaginationContent>
					<PaginationItem>
						<PaginationPrevious href="/page/1" />
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/page/1" isActive={true}>
							1
						</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/page/2" isActive={false}>
							2
						</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/page/3" isActive={false}>
							3
						</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationEllipsis />
					</PaginationItem>
					<PaginationItem>
						<PaginationNext href="/page/3" />
					</PaginationItem>
				</PaginationContent>
			</Pagination>,
		);

		const nav = container.querySelector("nav[aria-label='pagination']");
		const items = container.querySelectorAll("li[data-slot='pagination-item']");

		expect(nav).toBeInTheDocument();
		expect(items.length).toBe(6);
	});

	it("applies custom className to PaginationContent", () => {
		const { container } = render(
			<PaginationContent className="gap-4">content</PaginationContent>,
		);

		const ul = container.querySelector("ul");
		expect(ul).toHaveClass("gap-4");
	});

	it("renders pagination with multiple pages", () => {
		render(
			<Pagination>
				<PaginationContent>
					<PaginationItem>
						<PaginationLink href="/page/1">1</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/page/2">2</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/page/3">3</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/page/4">4</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="/page/5">5</PaginationLink>
					</PaginationItem>
				</PaginationContent>
			</Pagination>,
		);

		expect(screen.getByText("1")).toBeInTheDocument();
		expect(screen.getByText("2")).toBeInTheDocument();
		expect(screen.getByText("3")).toBeInTheDocument();
		expect(screen.getByText("4")).toBeInTheDocument();
		expect(screen.getByText("5")).toBeInTheDocument();
	});

	it("renders PaginationNext with custom text", () => {
		render(<PaginationNext href="/page/3" text="Forward" />);

		expect(screen.getByText("Forward")).toBeInTheDocument();
	});
});
