import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
	AlertDialog,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTrigger,
} from "./alert-dialog";

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, asChild, ...props }: unknown) => {
		const ButtonComponent = asChild ? "button" : "div";
		return (
			<ButtonComponent type="button" {...props}>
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

describe("AlertDialog Components", () => {
	it("renders AlertDialog root component", () => {
		const { container } = render(
			<AlertDialog>
				<div>content</div>
			</AlertDialog>,
		);

		expect(container.firstChild).toBeInTheDocument();
	});

	it("renders AlertDialog with open prop", () => {
		render(
			<AlertDialog open={false}>
				<AlertDialogTrigger>Open</AlertDialogTrigger>
			</AlertDialog>,
		);

		expect(screen.getByText("Open")).toBeInTheDocument();
	});

	it("renders AlertDialogTrigger element", () => {
		render(
			<AlertDialog>
				<AlertDialogTrigger>Open Dialog</AlertDialogTrigger>
			</AlertDialog>,
		);

		expect(screen.getByText("Open Dialog")).toBeInTheDocument();
	});

	it("renders AlertDialogTrigger with custom props", () => {
		const { container } = render(
			<AlertDialog>
				<AlertDialogTrigger className="custom-trigger">
					Click Me
				</AlertDialogTrigger>
			</AlertDialog>,
		);

		expect(screen.getByText("Click Me")).toBeInTheDocument();
	});

	it("renders AlertDialogHeader element", () => {
		const { container } = render(
			<AlertDialogHeader>Header Content</AlertDialogHeader>,
		);

		const header = container.querySelector("[data-slot='alert-dialog-header']");
		expect(header).toBeInTheDocument();
		expect(screen.getByText("Header Content")).toBeInTheDocument();
	});

	it("renders AlertDialogHeader with custom className", () => {
		const { container } = render(
			<AlertDialogHeader className="custom-header">Header</AlertDialogHeader>,
		);

		const header = container.querySelector("[data-slot='alert-dialog-header']");
		expect(header).toHaveClass("custom-header");
	});

	it("renders AlertDialogFooter element", () => {
		const { container } = render(
			<AlertDialogFooter>Footer Content</AlertDialogFooter>,
		);

		const footer = container.querySelector("[data-slot='alert-dialog-footer']");
		expect(footer).toBeInTheDocument();
		expect(screen.getByText("Footer Content")).toBeInTheDocument();
	});

	it("renders AlertDialogFooter with custom className", () => {
		const { container } = render(
			<AlertDialogFooter className="custom-footer">Footer</AlertDialogFooter>,
		);

		const footer = container.querySelector("[data-slot='alert-dialog-footer']");
		expect(footer).toHaveClass("custom-footer");
	});

	it("renders AlertDialog with open and onOpenChange callbacks", () => {
		const handleOpenChange = vi.fn();
		render(
			<AlertDialog open={true} onOpenChange={handleOpenChange}>
				<AlertDialogTrigger>Open</AlertDialogTrigger>
			</AlertDialog>,
		);

		expect(screen.getByText("Open")).toBeInTheDocument();
	});

	it("renders AlertDialogMedia element", () => {
		const { container } = render(
			<AlertDialogMedia>Media Content</AlertDialogMedia>,
		);

		const media = container.querySelector("[data-slot='alert-dialog-media']");
		expect(media).toBeInTheDocument();
		expect(screen.getByText("Media Content")).toBeInTheDocument();
	});

	it("renders AlertDialogMedia with custom className", () => {
		const { container } = render(
			<AlertDialogMedia className="custom-media">Icon</AlertDialogMedia>,
		);

		const media = container.querySelector("[data-slot='alert-dialog-media']");
		expect(media).toHaveClass("custom-media");
	});

	it("renders AlertDialog with trigger element", () => {
		render(
			<AlertDialog>
				<AlertDialogTrigger>Open Alert</AlertDialogTrigger>
			</AlertDialog>,
		);

		const trigger = screen.getByText("Open Alert");
		expect(trigger).toBeInTheDocument();
		expect(trigger).toHaveAttribute("data-slot", "alert-dialog-trigger");
	});

	it("renders AlertDialogHeader with nested content", () => {
		const { container } = render(
			<AlertDialogHeader>
				<div>
					<span>Nested Title</span>
					<span>Nested Description</span>
				</div>
			</AlertDialogHeader>,
		);

		expect(screen.getByText("Nested Title")).toBeInTheDocument();
		expect(screen.getByText("Nested Description")).toBeInTheDocument();
	});

	it("renders AlertDialogFooter with nested content", () => {
		const { container } = render(
			<AlertDialogFooter>
				<button type="button">Button 1</button>
				<button type="button">Button 2</button>
			</AlertDialogFooter>,
		);

		expect(screen.getByText("Button 1")).toBeInTheDocument();
		expect(screen.getByText("Button 2")).toBeInTheDocument();
	});

	it("renders multiple AlertDialog components independently", () => {
		render(
			<div>
				<AlertDialog>
					<AlertDialogTrigger>Dialog 1</AlertDialogTrigger>
				</AlertDialog>
				<AlertDialog>
					<AlertDialogTrigger>Dialog 2</AlertDialogTrigger>
				</AlertDialog>
			</div>,
		);

		expect(screen.getByText("Dialog 1")).toBeInTheDocument();
		expect(screen.getByText("Dialog 2")).toBeInTheDocument();
	});
});
