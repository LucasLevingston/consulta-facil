import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerOverlay,
	DrawerPortal,
	DrawerTitle,
	DrawerTrigger,
} from "./drawer";

vi.mock("vaul", () => {
	// biome-ignore lint/suspicious/noExplicitAny: test mock
	const React = require("react") as any;
	return {
		Drawer: {
			Root: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="drawer" {...props}>
					{children}
				</div>
			),
			Trigger: ({ children, ...props }: { children: React.ReactNode }) => (
				<button data-slot="drawer-trigger" type="button" {...props}>
					{children}
				</button>
			),
			Portal: ({ children }: { children: React.ReactNode }) => (
				<div data-slot="drawer-portal">{children}</div>
			),
			Close: ({ children, ...props }: { children: React.ReactNode }) => (
				<button data-slot="drawer-close" type="button" {...props}>
					{children}
				</button>
			),
			Overlay: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="drawer-overlay" {...props}>
					{children}
				</div>
			),
			Content: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="drawer-content" {...props}>
					{children}
				</div>
			),
			Title: ({ children }: { children: React.ReactNode }) => (
				<div data-slot="drawer-title">{children}</div>
			),
			Description: ({ children }: { children: React.ReactNode }) => (
				<div data-slot="drawer-description">{children}</div>
			),
		} as never,
	};
});

describe("Drawer components", () => {
	it("renders Drawer wrapper with correct slot", () => {
		const { container } = render(
			<Drawer open={true}>
				<div>Drawer content</div>
			</Drawer>,
		);

		expect(container.querySelector('[data-slot="drawer"]')).toBeInTheDocument();
		expect(screen.getByText("Drawer content")).toBeInTheDocument();
	});

	it("renders DrawerTrigger button", () => {
		const { container } = render(
			<DrawerTrigger>
				<button type="button">Open Drawer</button>
			</DrawerTrigger>,
		);

		expect(
			container.querySelector('[data-slot="drawer-trigger"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Open Drawer")).toBeInTheDocument();
	});

	it("renders DrawerPortal", () => {
		const { container } = render(
			<DrawerPortal>
				<div>Portal content</div>
			</DrawerPortal>,
		);

		expect(
			container.querySelector('[data-slot="drawer-portal"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Portal content")).toBeInTheDocument();
	});

	it("renders DrawerClose button", () => {
		const { container } = render(
			<DrawerClose>
				<button type="button">Close</button>
			</DrawerClose>,
		);

		expect(
			container.querySelector('[data-slot="drawer-close"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Close")).toBeInTheDocument();
	});

	it("renders DrawerOverlay with correct slot", () => {
		const { container } = render(
			<DrawerOverlay>
				<div>Overlay</div>
			</DrawerOverlay>,
		);

		expect(
			container.querySelector('[data-slot="drawer-overlay"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Overlay")).toBeInTheDocument();
	});

	it("renders DrawerContent with children", () => {
		const { container } = render(
			<DrawerContent>
				<div>Content</div>
			</DrawerContent>,
		);

		expect(
			container.querySelector('[data-slot="drawer-content"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Content")).toBeInTheDocument();
	});

	it("renders DrawerHeader as a div container", () => {
		render(
			<DrawerHeader>
				<div>Header content</div>
			</DrawerHeader>,
		);

		expect(screen.getByText("Header content")).toBeInTheDocument();
	});

	it("renders DrawerFooter as a div container", () => {
		render(
			<DrawerFooter>
				<div>Footer content</div>
			</DrawerFooter>,
		);

		expect(screen.getByText("Footer content")).toBeInTheDocument();
	});

	it("renders DrawerTitle with correct slot", () => {
		const { container } = render(<DrawerTitle>Drawer Title</DrawerTitle>);

		expect(
			container.querySelector('[data-slot="drawer-title"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Drawer Title")).toBeInTheDocument();
	});

	it("renders DrawerDescription with correct slot", () => {
		const { container } = render(
			<DrawerDescription>Drawer description</DrawerDescription>,
		);

		expect(
			container.querySelector('[data-slot="drawer-description"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Drawer description")).toBeInTheDocument();
	});

	it("applies custom className to DrawerHeader", () => {
		const { container } = render(
			<DrawerHeader className="custom-header">
				<div>Header</div>
			</DrawerHeader>,
		);

		const header = container.firstChild as HTMLElement;
		expect(header).toHaveClass("custom-header");
	});

	it("applies custom className to DrawerFooter", () => {
		const { container } = render(
			<DrawerFooter className="custom-footer">
				<div>Footer</div>
			</DrawerFooter>,
		);

		const footer = container.firstChild as HTMLElement;
		expect(footer).toHaveClass("custom-footer");
	});

	it("renders nested drawer structure", () => {
		const { container } = render(
			<Drawer>
				<DrawerTrigger>
					<button type="button">Open</button>
				</DrawerTrigger>
				<DrawerContent>
					<DrawerHeader>
						<DrawerTitle>Title</DrawerTitle>
					</DrawerHeader>
					<div>Body</div>
					<DrawerFooter>
						<button type="button">Action</button>
					</DrawerFooter>
				</DrawerContent>
			</Drawer>,
		);

		expect(container.querySelector('[data-slot="drawer"]')).toBeInTheDocument();
		expect(screen.getByText("Open")).toBeInTheDocument();
		expect(screen.getByText("Title")).toBeInTheDocument();
	});
});
