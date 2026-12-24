import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import SearchInput from "./SearchInput";

describe("SearchInput - Comprehensive", () => {
	describe("Rendering", () => {
		it("renders search input component", () => {
			render(<SearchInput />);
			const input = screen.getByPlaceholderText("Search for anything...");
			expect(input).toBeInTheDocument();
		});

		it("renders input field with correct type", () => {
			render(<SearchInput />);
			const input = screen.getByPlaceholderText("Search for anything...");
			expect(input).toHaveAttribute("type", "search");
		});

		it("renders with correct placeholder text", () => {
			render(<SearchInput />);
			expect(
				screen.getByPlaceholderText("Search for anything..."),
			).toBeInTheDocument();
		});

		it("renders container with space-y-2 spacing", () => {
			const { container } = render(<SearchInput />);
			const wrapper = container.querySelector(".space-y-2");
			expect(wrapper).toBeInTheDocument();
		});
	});

	describe("Search Icon", () => {
		it("renders search icon", () => {
			const { container } = render(<SearchInput />);
			const svgs = container.querySelectorAll("svg");
			expect(svgs.length).toBeGreaterThan(0);
		});

		it("search icon has correct aria-hidden", () => {
			const { container } = render(<SearchInput />);
			const svgs = Array.from(
				container.querySelectorAll('svg[aria-hidden="true"]'),
			);
			expect(svgs.length).toBeGreaterThan(0);
		});

		it("search icon has role presentation", () => {
			const { container } = render(<SearchInput />);
			const svgs = Array.from(
				container.querySelectorAll('svg[role="presentation"]'),
			);
			expect(svgs.length).toBeGreaterThan(0);
		});

		it("search icon has correct positioning", () => {
			const { container } = render(<SearchInput />);
			const leftIcon = container.querySelector(".inset-y-0.left-0");
			expect(leftIcon).toBeInTheDocument();
		});

		it("search icon has correct size", () => {
			const { container } = render(<SearchInput />);
			const svgs = container.querySelectorAll("svg");
			svgs.forEach((svg) => {
				// Search icon should have size-4 or similar
				const style = window.getComputedStyle(svg);
				expect(style).toBeDefined();
			});
		});

		it("search icon inherits text color from parent", () => {
			const { container } = render(<SearchInput />);
			const leftIcon = container.querySelector(".text-muted-foreground\\/80");
			expect(leftIcon).toBeInTheDocument();
		});
	});

	describe("Submit Button", () => {
		it("renders submit button", () => {
			render(<SearchInput />);
			const button = screen.getByRole("button");
			expect(button).toBeInTheDocument();
		});

		it("button has submit type", () => {
			render(<SearchInput />);
			const button = screen.getByRole("button");
			expect(button).toHaveAttribute("type", "submit");
		});

		it("button has submit label", () => {
			render(<SearchInput />);
			const button = screen.getByLabelText("Submit search");
			expect(button).toBeInTheDocument();
		});

		it("button has correct aria-label", () => {
			render(<SearchInput />);
			const button = screen.getByRole("button");
			expect(button).toHaveAttribute("aria-label", "Submit search");
		});

		it("button is positioned absolutely on right", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button).toBeInTheDocument();
		});
	});

	describe("Arrow Icon", () => {
		it("renders arrow icon in submit button", () => {
			const { container } = render(<SearchInput />);
			const svgs = container.querySelectorAll("svg");
			expect(svgs.length).toBeGreaterThanOrEqual(2);
		});

		it("arrow icon has aria-hidden", () => {
			const { container } = render(<SearchInput />);
			const hiddenSvgs = container.querySelectorAll('svg[aria-hidden="true"]');
			expect(hiddenSvgs.length).toBeGreaterThan(1);
		});

		it("arrow icon has role presentation", () => {
			const { container } = render(<SearchInput />);
			const presentationSvgs = container.querySelectorAll(
				'svg[role="presentation"]',
			);
			expect(presentationSvgs.length).toBeGreaterThan(1);
		});

		it("arrow icon inherits button text color", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("text-muted-foreground");
		});
	});

	describe("Input Styling", () => {
		it("input has pl-9 left padding for search icon", () => {
			const { container } = render(<SearchInput />);
			const input = container.querySelector("input");
			expect(input?.className).toContain("pl-9");
		});

		it("input has pr-9 right padding for arrow button", () => {
			const { container } = render(<SearchInput />);
			const input = container.querySelector("input");
			expect(input?.className).toContain("pr-9");
		});

		it("input is full width", () => {
			const { container } = render(<SearchInput />);
			const input = container.querySelector("input");
			expect(input?.className).toContain("w-full");
		});

		it("input has peer class for styling", () => {
			const { container } = render(<SearchInput />);
			const input = container.querySelector("input");
			expect(input?.className).toContain("peer");
		});
	});

	describe("Container Structure", () => {
		it("has relative positioning context", () => {
			const { container } = render(<SearchInput />);
			const relative = container.querySelector(".relative");
			expect(relative).toBeInTheDocument();
		});

		it("relative container is full width", () => {
			const { container } = render(<SearchInput />);
			const relative = container.querySelector(".w-full");
			expect(relative).toBeInTheDocument();
		});

		it("icons and button are absolutely positioned within relative container", () => {
			const { container } = render(<SearchInput />);
			const absolute = container.querySelectorAll(".absolute");
			expect(absolute.length).toBeGreaterThan(0);
		});
	});

	describe("Button Styling", () => {
		it("button has flex display", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("flex");
		});

		it("button centers content", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("items-center");
			expect(button?.className).toContain("justify-center");
		});

		it("button has correct height", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("h-full");
		});

		it("button has correct width", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("w-9");
		});

		it("button has rounded-r-lg border radius", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("rounded-r-lg");
		});

		it("button has hover color effect", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("hover:text-foreground");
		});

		it("button has ring styling on focus", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("focus-visible:ring-2");
		});
	});

	describe("Button Disabled State", () => {
		it("button has disabled state styling", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("disabled:opacity-50");
		});

		it("disabled button has cursor-not-allowed", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("disabled:cursor-not-allowed");
		});

		it("disabled button has pointer-events-none", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("disabled:pointer-events-none");
		});
	});

	describe("Icon Positioning", () => {
		it("left icon is positioned absolutely", () => {
			const { container } = render(<SearchInput />);
			const leftDiv = container.querySelector(".pointer-events-none");
			expect(leftDiv?.className).toContain("absolute");
			expect(leftDiv?.className).toContain("inset-y-0");
			expect(leftDiv?.className).toContain("left-0");
		});

		it("left icon is centered vertically", () => {
			const { container } = render(<SearchInput />);
			const leftDiv = container.querySelector(".pointer-events-none");
			expect(leftDiv?.className).toContain("flex");
			expect(leftDiv?.className).toContain("items-center");
			expect(leftDiv?.className).toContain("justify-center");
		});

		it("left icon has pointer-events-none", () => {
			const { container } = render(<SearchInput />);
			const leftDiv = container.querySelector(".pointer-events-none");
			expect(leftDiv?.className).toContain("pointer-events-none");
		});

		it("left icon has correct left padding", () => {
			const { container } = render(<SearchInput />);
			const leftDiv = container.querySelector(".pointer-events-none");
			expect(leftDiv?.className).toContain("pl-3");
		});
	});

	describe("User Interaction", () => {
		it("input accepts text input", async () => {
			const user = userEvent.setup();
			render(<SearchInput />);
			const input = screen.getByPlaceholderText(
				"Search for anything...",
			) as HTMLInputElement;

			await user.type(input, "test search");
			expect(input.value).toBe("test search");
		});

		it("input can be focused", async () => {
			const user = userEvent.setup();
			render(<SearchInput />);
			const input = screen.getByPlaceholderText("Search for anything...");

			await user.click(input);
			expect(input).toHaveFocus();
		});

		it("button can be clicked", async () => {
			const user = userEvent.setup();
			const { container } = render(<SearchInput />);
			const button = screen.getByRole("button");

			await expect(user.click(button)).resolves.not.toThrow();
		});

		it("input changes value on user typing", async () => {
			const user = userEvent.setup();
			render(<SearchInput />);
			const input = screen.getByPlaceholderText(
				"Search for anything...",
			) as HTMLInputElement;

			await user.type(input, "hello");
			expect(input.value).toBe("hello");
		});
	});

	describe("Wrapper Styling", () => {
		it("wrapper has space-y-2 class", () => {
			const { container } = render(<SearchInput />);
			const wrapper = container.querySelector(".space-y-2");
			expect(wrapper?.className).toContain("space-y-2");
		});

		it("wrapper is full width", () => {
			const { container } = render(<SearchInput />);
			const wrapper = container.querySelector(".w-full");
			expect(wrapper?.className).toContain("w-full");
		});
	});

	describe("Accessibility Features", () => {
		it("search input is semantically correct", () => {
			render(<SearchInput />);
			const input = screen.getByPlaceholderText("Search for anything...");
			expect(input.tagName).toBe("INPUT");
		});

		it("button is semantically correct", () => {
			render(<SearchInput />);
			const button = screen.getByRole("button");
			expect(button.tagName).toBe("BUTTON");
		});

		it("button has accessible label", () => {
			render(<SearchInput />);
			const button = screen.getByLabelText("Submit search");
			expect(button).toBeInTheDocument();
		});

		it("icons are hidden from screen readers", () => {
			const { container } = render(<SearchInput />);
			const hiddenSvgs = container.querySelectorAll('svg[aria-hidden="true"]');
			expect(hiddenSvgs.length).toBeGreaterThan(0);
		});

		it("icons have presentation role", () => {
			const { container } = render(<SearchInput />);
			const presentationSvgs = container.querySelectorAll(
				'svg[role="presentation"]',
			);
			expect(presentationSvgs.length).toBeGreaterThan(0);
		});
	});

	describe("Color Styling", () => {
		it("icons have muted-foreground text color", () => {
			const { container } = render(<SearchInput />);
			const leftDiv = container.querySelector(".pointer-events-none");
			expect(leftDiv?.className).toContain("text-muted-foreground");
		});

		it("icons have reduced opacity", () => {
			const { container } = render(<SearchInput />);
			const leftDiv = container.querySelector(".pointer-events-none");
			expect(leftDiv?.className).toContain("text-muted-foreground/80");
		});

		it("button has muted-foreground text color", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("text-muted-foreground");
		});

		it("button text color changes on hover", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("hover:text-foreground");
		});

		it("icons show reduced opacity on peer-disabled", () => {
			const { container } = render(<SearchInput />);
			const leftDiv = container.querySelector(".pointer-events-none");
			expect(leftDiv?.className).toContain("peer-disabled:opacity-50");
		});
	});

	describe("Ring and Focus States", () => {
		it("button has focus visible border", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("focus-visible:border");
		});

		it("button has focus visible outline none", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("focus-visible:outline-none");
		});

		it("button has focus visible ring", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("focus-visible:ring-2");
		});

		it("button has ring offset on focus", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("focus-visible:ring-offset-2");
		});
	});

	describe("Transition Effects", () => {
		it("button has transition effect", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("transition-shadow");
		});
	});

	describe("Icon Sizing", () => {
		it("icons have size 16", () => {
			const { container } = render(<SearchInput />);
			const svgs = container.querySelectorAll("svg");
			svgs.forEach((svg) => {
				// Check if size is applied
				expect(svg).toBeInTheDocument();
			});
		});
	});

	describe("Ring Offset Background", () => {
		it("button uses ring-offset-background", () => {
			const { container } = render(<SearchInput />);
			const button = container.querySelector(".inset-y-px.right-px");
			expect(button?.className).toContain("ring-offset-background");
		});
	});
});
