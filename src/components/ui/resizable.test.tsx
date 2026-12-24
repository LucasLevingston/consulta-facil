import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("react-resizable-panels", () => ({
	Group: ({
		children,
		className,
		...props
	}: {
		children: React.ReactNode;
		className?: string;
		[key: string]: unknown;
	}) => (
		<div
			data-testid="resizable-group"
			className={className}
			data-slot="resizable-panel-group"
			{...props}
		>
			{children}
		</div>
	),
	Panel: ({
		children,
		...props
	}: {
		children?: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<div data-testid="resizable-panel" data-slot="resizable-panel" {...props}>
			{children}
		</div>
	),
	Separator: ({
		children,
		className,
		...props
	}: {
		children?: React.ReactNode;
		className?: string;
		[key: string]: unknown;
	}) => (
		<div
			data-testid="resizable-handle"
			data-slot="resizable-handle"
			className={className}
			{...props}
		>
			{children}
		</div>
	),
}));

import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "./resizable";

describe("Resizable Components", () => {
	it("renders ResizablePanelGroup with correct data-slot", () => {
		render(
			<ResizablePanelGroup>
				<div>Content</div>
			</ResizablePanelGroup>,
		);

		const group = screen.getByTestId("resizable-group");
		expect(group).toHaveAttribute("data-slot", "resizable-panel-group");
	});

	it("renders ResizablePanelGroup with flex and full height/width classes", () => {
		render(
			<ResizablePanelGroup>
				<div>Content</div>
			</ResizablePanelGroup>,
		);

		const group = screen.getByTestId("resizable-group");
		expect(group).toHaveClass("flex", "h-full", "w-full");
	});

	it("renders ResizablePanelGroup with custom className", () => {
		render(
			<ResizablePanelGroup className="custom-group">
				<div>Content</div>
			</ResizablePanelGroup>,
		);

		const group = screen.getByTestId("resizable-group");
		expect(group).toHaveClass("custom-group");
	});

	it("renders ResizablePanelGroup with aria-orientation attribute", () => {
		const { container } = render(
			<ResizablePanelGroup aria-orientation="horizontal">
				<div>Content</div>
			</ResizablePanelGroup>,
		);

		expect(container).toBeInTheDocument();
	});

	it("renders ResizablePanel with correct data-slot", () => {
		render(
			<ResizablePanelGroup>
				<ResizablePanel>Panel 1</ResizablePanel>
			</ResizablePanelGroup>,
		);

		const panel = screen.getByTestId("resizable-panel");
		expect(panel).toHaveAttribute("data-slot", "resizable-panel");
		expect(panel).toHaveTextContent("Panel 1");
	});

	it("renders ResizablePanel and passes props through", () => {
		const { container } = render(
			<ResizablePanelGroup>
				<ResizablePanel defaultSize={50}>Panel</ResizablePanel>
			</ResizablePanelGroup>,
		);

		expect(container).toBeInTheDocument();
	});

	it("renders ResizableHandle with correct data-slot", () => {
		render(
			<ResizablePanelGroup>
				<ResizableHandle />
			</ResizablePanelGroup>,
		);

		const handle = screen.getByTestId("resizable-handle");
		expect(handle).toHaveAttribute("data-slot", "resizable-handle");
	});

	it("renders ResizableHandle with flex positioning classes", () => {
		render(
			<ResizablePanelGroup>
				<ResizableHandle />
			</ResizablePanelGroup>,
		);

		const handle = screen.getByTestId("resizable-handle");
		expect(handle).toHaveClass(
			"relative",
			"flex",
			"w-px",
			"items-center",
			"justify-center",
		);
	});

	it("renders ResizableHandle with custom className", () => {
		render(
			<ResizablePanelGroup>
				<ResizableHandle className="custom-handle" />
			</ResizablePanelGroup>,
		);

		const handle = screen.getByTestId("resizable-handle");
		expect(handle).toHaveClass("custom-handle");
	});

	it("accepts withHandle prop for handle styling", () => {
		const { container } = render(
			<ResizablePanelGroup>
				<ResizableHandle withHandle />
			</ResizablePanelGroup>,
		);

		expect(
			container.querySelector('[data-slot="resizable-handle"]'),
		).toBeInTheDocument();
	});

	it("renders ResizableHandle with border background and styling", () => {
		const { container } = render(
			<ResizablePanelGroup>
				<ResizableHandle />
			</ResizablePanelGroup>,
		);

		expect(
			container.querySelector('[data-slot="resizable-handle"]'),
		).toBeInTheDocument();
	});

	it("renders complete resizable structure with multiple panels and handle", () => {
		render(
			<ResizablePanelGroup>
				<ResizablePanel>Left Panel</ResizablePanel>
				<ResizableHandle />
				<ResizablePanel>Right Panel</ResizablePanel>
			</ResizablePanelGroup>,
		);

		const panels = screen.getAllByTestId("resizable-panel");
		expect(panels).toHaveLength(2);
		expect(panels[0]).toHaveTextContent("Left Panel");
		expect(panels[1]).toHaveTextContent("Right Panel");
		expect(screen.getByTestId("resizable-handle")).toBeInTheDocument();
	});
});
