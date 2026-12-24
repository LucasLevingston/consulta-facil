import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("class-variance-authority", () => ({
	cva: (base: string, _config: Record<string, unknown>) => {
		return (_props?: Record<string, unknown>) => base;
	},
}));

vi.mock("radix-ui", () => ({
	Slot: {
		Root: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div {...props} data-testid="slot-root">
				{children}
			</div>
		),
	},
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: ({ ...props }: { [key: string]: unknown }) => (
		<div data-testid="separator" {...props} />
	),
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemFooter,
	ItemGroup,
	ItemHeader,
	ItemMedia,
	ItemSeparator,
	ItemTitle,
} from "./item";

describe("Item", () => {
	it("renders an item div with default variant", () => {
		const { container } = render(
			<Item data-testid="item-test">Item Content</Item>,
		);
		const item = container.querySelector("[data-slot='item']");
		expect(item).toBeInTheDocument();
		expect(item).toHaveAttribute("data-variant", "default");
	});

	it("renders item with outline variant", () => {
		const { container } = render(<Item variant="outline">Item</Item>);
		const item = container.querySelector("[data-slot='item']");
		expect(item).toHaveAttribute("data-variant", "outline");
	});

	it("renders item with muted variant", () => {
		const { container } = render(<Item variant="muted">Item</Item>);
		const item = container.querySelector("[data-slot='item']");
		expect(item).toHaveAttribute("data-variant", "muted");
	});

	it("renders item with default size", () => {
		const { container } = render(<Item size="default">Item</Item>);
		const item = container.querySelector("[data-slot='item']");
		expect(item).toHaveAttribute("data-size", "default");
	});

	it("renders item with sm size", () => {
		const { container } = render(<Item size="sm">Item</Item>);
		const item = container.querySelector("[data-slot='item']");
		expect(item).toHaveAttribute("data-size", "sm");
	});

	it("renders item with xs size", () => {
		const { container } = render(<Item size="xs">Item</Item>);
		const item = container.querySelector("[data-slot='item']");
		expect(item).toHaveAttribute("data-size", "xs");
	});

	it("renders with asChild prop", () => {
		const { container } = render(
			<Item asChild>
				<article>Item as article</article>
			</Item>,
		);
		const article = container.querySelector("article");
		expect(article).toBeInTheDocument();
	});
});

describe("ItemGroup", () => {
	it("renders a list container", () => {
		const { container } = render(
			<ItemGroup>
				<Item>Item 1</Item>
			</ItemGroup>,
		);
		const group = container.querySelector("[data-slot='item-group']");
		expect(group).toBeInTheDocument();
		expect(group).toHaveAttribute("role", "list");
	});

	it("renders multiple items in a group", () => {
		const { container } = render(
			<ItemGroup>
				<Item>Item 1</Item>
				<Item>Item 2</Item>
				<Item>Item 3</Item>
			</ItemGroup>,
		);
		const items = container.querySelectorAll("[data-slot='item']");
		expect(items).toHaveLength(3);
	});

	it("accepts and applies custom className", () => {
		const { container } = render(
			<ItemGroup className="custom-group-class">
				<Item>Item</Item>
			</ItemGroup>,
		);
		const group = container.querySelector("[data-slot='item-group']");
		expect(group).toHaveClass("custom-group-class");
	});
});

describe("ItemSeparator", () => {
	it("renders a separator with item-separator slot", () => {
		const { container } = render(
			<ItemGroup>
				<Item>Item 1</Item>
				<ItemSeparator />
				<Item>Item 2</Item>
			</ItemGroup>,
		);
		const separator = container.querySelector("[data-slot='item-separator']");
		expect(separator).toBeInTheDocument();
	});

	it("renders separator with correct orientation", () => {
		const { container } = render(
			<ItemGroup>
				<ItemSeparator />
			</ItemGroup>,
		);
		const separator = container.querySelector("[data-slot='item-separator']");
		expect(separator).toHaveAttribute("orientation", "horizontal");
	});
});

describe("ItemMedia", () => {
	it("renders item media with default variant", () => {
		const { container } = render(
			<Item>
				<ItemMedia>Content</ItemMedia>
			</Item>,
		);
		const media = container.querySelector("[data-slot='item-media']");
		expect(media).toBeInTheDocument();
		expect(media).toHaveAttribute("data-variant", "default");
	});

	it("renders item media with icon variant", () => {
		const { container } = render(
			<Item>
				<ItemMedia variant="icon">Icon</ItemMedia>
			</Item>,
		);
		const media = container.querySelector("[data-slot='item-media']");
		expect(media).toHaveAttribute("data-variant", "icon");
	});

	it("renders item media with image variant", () => {
		const { container } = render(
			<Item>
				<ItemMedia variant="image">
					{/* biome-ignore lint/performance/noImgElement: mock */}
					<img src="test.jpg" alt="test" />
				</ItemMedia>
			</Item>,
		);
		const media = container.querySelector("[data-slot='item-media']");
		expect(media).toHaveAttribute("data-variant", "image");
	});
});

describe("ItemContent", () => {
	it("renders item content", () => {
		const { container } = render(
			<Item>
				<ItemContent>Content</ItemContent>
			</Item>,
		);
		const content = container.querySelector("[data-slot='item-content']");
		expect(content).toBeInTheDocument();
	});

	it("accepts and applies custom className", () => {
		const { container } = render(
			<Item>
				<ItemContent className="custom-content">Content</ItemContent>
			</Item>,
		);
		const content = container.querySelector("[data-slot='item-content']");
		expect(content).toHaveClass("custom-content");
	});
});

describe("ItemTitle", () => {
	it("renders item title", () => {
		render(
			<Item>
				<ItemTitle>Title Text</ItemTitle>
			</Item>,
		);
		const title = screen.getByText("Title Text");
		expect(title).toBeInTheDocument();
	});

	it("renders with item-title slot", () => {
		const { container } = render(
			<Item>
				<ItemTitle>Title</ItemTitle>
			</Item>,
		);
		const title = container.querySelector("[data-slot='item-title']");
		expect(title).toBeInTheDocument();
	});
});

describe("ItemDescription", () => {
	it("renders item description", () => {
		render(
			<Item>
				<ItemDescription>Description Text</ItemDescription>
			</Item>,
		);
		const description = screen.getByText("Description Text");
		expect(description).toBeInTheDocument();
	});

	it("renders as paragraph element", () => {
		const { container } = render(
			<Item>
				<ItemDescription>Description</ItemDescription>
			</Item>,
		);
		const description = container.querySelector(
			"[data-slot='item-description']",
		);
		expect(description?.tagName).toBe("P");
	});
});

describe("ItemHeader", () => {
	it("renders item header", () => {
		const { container } = render(
			<Item>
				<ItemHeader>Header</ItemHeader>
			</Item>,
		);
		const header = container.querySelector("[data-slot='item-header']");
		expect(header).toBeInTheDocument();
	});
});

describe("ItemFooter", () => {
	it("renders item footer", () => {
		const { container } = render(
			<Item>
				<ItemFooter>Footer</ItemFooter>
			</Item>,
		);
		const footer = container.querySelector("[data-slot='item-footer']");
		expect(footer).toBeInTheDocument();
	});
});

describe("ItemActions", () => {
	it("renders item actions container", () => {
		const { container } = render(
			<Item>
				<ItemActions>Actions</ItemActions>
			</Item>,
		);
		const actions = container.querySelector("[data-slot='item-actions']");
		expect(actions).toBeInTheDocument();
	});
});
