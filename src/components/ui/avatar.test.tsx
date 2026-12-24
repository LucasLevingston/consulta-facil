import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("radix-ui", () => ({
	Avatar: {
		Root: ({ children, ...props }) => <div {...props}>{children}</div>,
		Image: (props) => <img {...props} />,
		Fallback: ({ children, ...props }) => <div {...props}>{children}</div>,
	},
}));

import {
	Avatar,
	AvatarBadge,
	AvatarFallback,
	AvatarGroup,
	AvatarGroupCount,
	AvatarImage,
} from "./avatar";

describe("Avatar Components", () => {
	describe("Avatar", () => {
		it("renders avatar with default size", () => {
			render(<Avatar data-testid="avatar">Content</Avatar>);
			expect(screen.getByTestId("avatar")).toHaveAttribute(
				"data-size",
				"default",
			);
		});

		it("renders avatar with small size", () => {
			render(
				<Avatar data-testid="avatar" size="sm">
					Content
				</Avatar>,
			);
			expect(screen.getByTestId("avatar")).toHaveAttribute("data-size", "sm");
		});

		it("renders avatar with large size", () => {
			render(
				<Avatar data-testid="avatar" size="lg">
					Content
				</Avatar>,
			);
			expect(screen.getByTestId("avatar")).toHaveAttribute("data-size", "lg");
		});

		it("applies data-slot attribute", () => {
			render(<Avatar data-testid="avatar">Content</Avatar>);
			expect(screen.getByTestId("avatar")).toHaveAttribute(
				"data-slot",
				"avatar",
			);
		});

		it("applies default styling classes", () => {
			render(<Avatar data-testid="avatar">Content</Avatar>);
			const avatar = screen.getByTestId("avatar");
			expect(avatar).toHaveClass("relative");
			expect(avatar).toHaveClass("flex");
			expect(avatar).toHaveClass("rounded-full");
		});

		it("accepts custom className", () => {
			render(
				<Avatar data-testid="avatar" className="custom-class">
					Content
				</Avatar>,
			);
			expect(screen.getByTestId("avatar")).toHaveClass("custom-class");
		});
	});

	describe("AvatarImage", () => {
		it("renders image with correct data slot", () => {
			render(
				<Avatar>
					<AvatarImage src="test.jpg" alt="User" data-testid="avatar-image" />
				</Avatar>,
			);
			expect(screen.getByTestId("avatar-image")).toHaveAttribute(
				"data-slot",
				"avatar-image",
			);
		});

		it("applies correct styling classes", () => {
			render(
				<Avatar>
					<AvatarImage src="test.jpg" alt="User" data-testid="avatar-image" />
				</Avatar>,
			);
			const image = screen.getByTestId("avatar-image");
			expect(image).toHaveClass("aspect-square");
			expect(image).toHaveClass("rounded-full");
			expect(image).toHaveClass("object-cover");
		});

		it("accepts custom className", () => {
			render(
				<Avatar>
					<AvatarImage
						src="test.jpg"
						alt="User"
						data-testid="avatar-image"
						className="custom"
					/>
				</Avatar>,
			);
			expect(screen.getByTestId("avatar-image")).toHaveClass("custom");
		});
	});

	describe("AvatarFallback", () => {
		it("renders fallback with correct data slot", () => {
			render(
				<Avatar>
					<AvatarFallback data-testid="avatar-fallback">JD</AvatarFallback>
				</Avatar>,
			);
			expect(screen.getByTestId("avatar-fallback")).toHaveAttribute(
				"data-slot",
				"avatar-fallback",
			);
		});

		it("renders fallback text", () => {
			render(
				<Avatar>
					<AvatarFallback>JD</AvatarFallback>
				</Avatar>,
			);
			expect(screen.getByText("JD")).toBeInTheDocument();
		});

		it("applies flex and centering classes", () => {
			render(
				<Avatar>
					<AvatarFallback data-testid="avatar-fallback">JD</AvatarFallback>
				</Avatar>,
			);
			const fallback = screen.getByTestId("avatar-fallback");
			expect(fallback).toHaveClass("flex");
			expect(fallback).toHaveClass("items-center");
			expect(fallback).toHaveClass("justify-center");
		});

		it("applies text styling classes", () => {
			render(
				<Avatar>
					<AvatarFallback data-testid="avatar-fallback">JD</AvatarFallback>
				</Avatar>,
			);
			const fallback = screen.getByTestId("avatar-fallback");
			expect(fallback).toHaveClass("bg-muted");
			expect(fallback).toHaveClass("text-muted-foreground");
		});

		it("accepts custom className", () => {
			render(
				<Avatar>
					<AvatarFallback data-testid="avatar-fallback" className="custom">
						JD
					</AvatarFallback>
				</Avatar>,
			);
			expect(screen.getByTestId("avatar-fallback")).toHaveClass("custom");
		});
	});

	describe("AvatarBadge", () => {
		it("renders badge with correct data slot", () => {
			render(
				<Avatar>
					<AvatarBadge data-testid="avatar-badge" />
				</Avatar>,
			);
			expect(screen.getByTestId("avatar-badge")).toHaveAttribute(
				"data-slot",
				"avatar-badge",
			);
		});

		it("applies positioning classes", () => {
			render(
				<Avatar>
					<AvatarBadge data-testid="avatar-badge" />
				</Avatar>,
			);
			const badge = screen.getByTestId("avatar-badge");
			expect(badge).toHaveClass("absolute");
			expect(badge).toHaveClass("bottom-0");
			expect(badge).toHaveClass("right-0");
		});

		it("applies styling classes", () => {
			render(
				<Avatar>
					<AvatarBadge data-testid="avatar-badge" />
				</Avatar>,
			);
			const badge = screen.getByTestId("avatar-badge");
			expect(badge).toHaveClass("rounded-full");
			expect(badge).toHaveClass("bg-primary");
		});

		it("accepts custom className", () => {
			render(
				<Avatar>
					<AvatarBadge data-testid="avatar-badge" className="custom" />
				</Avatar>,
			);
			expect(screen.getByTestId("avatar-badge")).toHaveClass("custom");
		});
	});

	describe("AvatarGroup", () => {
		it("renders group with correct data slot", () => {
			render(
				<AvatarGroup data-testid="avatar-group">
					<Avatar>Content</Avatar>
				</AvatarGroup>,
			);
			expect(screen.getByTestId("avatar-group")).toHaveAttribute(
				"data-slot",
				"avatar-group",
			);
		});

		it("applies flex and spacing classes", () => {
			render(
				<AvatarGroup data-testid="avatar-group">
					<Avatar>Content</Avatar>
				</AvatarGroup>,
			);
			const group = screen.getByTestId("avatar-group");
			expect(group).toHaveClass("flex");
			expect(group).toHaveClass("-space-x-2");
		});

		it("accepts custom className", () => {
			render(
				<AvatarGroup data-testid="avatar-group" className="custom">
					<Avatar>Content</Avatar>
				</AvatarGroup>,
			);
			expect(screen.getByTestId("avatar-group")).toHaveClass("custom");
		});
	});

	describe("AvatarGroupCount", () => {
		it("renders count with correct data slot", () => {
			render(
				<AvatarGroupCount data-testid="avatar-group-count">
					+5
				</AvatarGroupCount>,
			);
			expect(screen.getByTestId("avatar-group-count")).toHaveAttribute(
				"data-slot",
				"avatar-group-count",
			);
		});

		it("renders count text", () => {
			render(<AvatarGroupCount>+5</AvatarGroupCount>);
			expect(screen.getByText("+5")).toBeInTheDocument();
		});

		it("applies flex and centering classes", () => {
			render(
				<AvatarGroupCount data-testid="avatar-group-count">
					+5
				</AvatarGroupCount>,
			);
			const count = screen.getByTestId("avatar-group-count");
			expect(count).toHaveClass("flex");
			expect(count).toHaveClass("items-center");
			expect(count).toHaveClass("justify-center");
		});

		it("applies styling classes", () => {
			render(
				<AvatarGroupCount data-testid="avatar-group-count">
					+5
				</AvatarGroupCount>,
			);
			const count = screen.getByTestId("avatar-group-count");
			expect(count).toHaveClass("rounded-full");
			expect(count).toHaveClass("bg-muted");
		});

		it("accepts custom className", () => {
			render(
				<AvatarGroupCount data-testid="avatar-group-count" className="custom">
					+5
				</AvatarGroupCount>,
			);
			expect(screen.getByTestId("avatar-group-count")).toHaveClass("custom");
		});
	});
});
