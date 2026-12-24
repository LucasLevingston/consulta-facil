import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("radix-ui", () => ({
	Direction: {
		DirectionProvider: ({
			dir,
			children,
		}: {
			dir: string;
			children: React.ReactNode;
		}) => <div data-direction={dir}>{children}</div>,
		useDirection: () => ({ dir: "ltr" }),
	},
}));

import { DirectionProvider, useDirection } from "./direction";

describe("Direction Components", () => {
	describe("DirectionProvider", () => {
		it("renders children inside the provider", () => {
			const { container } = render(
				<DirectionProvider dir="ltr">
					<div>Test child</div>
				</DirectionProvider>,
			);
			expect(container.textContent).toContain("Test child");
		});

		it("passes the dir prop to radix DirectionProvider", () => {
			const { container } = render(
				<DirectionProvider dir="rtl">
					<span>Content</span>
				</DirectionProvider>,
			);
			const directionDiv = container.querySelector('[data-direction="rtl"]');
			expect(directionDiv).toBeInTheDocument();
		});

		it("uses direction prop when dir is not provided", () => {
			const { container } = render(
				<DirectionProvider direction="rtl">
					<span>Content</span>
				</DirectionProvider>,
			);
			const directionDiv = container.querySelector('[data-direction="rtl"]');
			expect(directionDiv).toBeInTheDocument();
		});

		it("prefers direction prop over dir when both are provided", () => {
			const { container } = render(
				<DirectionProvider dir="ltr" direction="rtl">
					<span>Content</span>
				</DirectionProvider>,
			);
			const directionDiv = container.querySelector('[data-direction="rtl"]');
			expect(directionDiv).toBeInTheDocument();
		});

		it("accepts ltr direction", () => {
			const { container } = render(
				<DirectionProvider dir="ltr">
					<span>LTR content</span>
				</DirectionProvider>,
			);
			const directionDiv = container.querySelector('[data-direction="ltr"]');
			expect(directionDiv).toBeInTheDocument();
			expect(directionDiv).toHaveTextContent("LTR content");
		});

		it("accepts rtl direction", () => {
			const { container } = render(
				<DirectionProvider dir="rtl">
					<span>RTL content</span>
				</DirectionProvider>,
			);
			const directionDiv = container.querySelector('[data-direction="rtl"]');
			expect(directionDiv).toBeInTheDocument();
			expect(directionDiv).toHaveTextContent("RTL content");
		});
	});

	describe("useDirection", () => {
		it("returns a direction object", () => {
			const result = useDirection();
			expect(result).toBeDefined();
			expect(typeof result).toBe("object");
		});

		it("has a dir property", () => {
			const result = useDirection();
			expect(result).toHaveProperty("dir");
		});

		it("returns ltr direction by default", () => {
			const result = useDirection();
			expect(result.dir).toBe("ltr");
		});
	});
});
