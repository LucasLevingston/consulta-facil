import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
		className,
	}: {
		href: string;
		children: React.ReactNode;
		className?: string;
	}) => (
		<a href={href} className={className} data-testid="logo-link">
			{children}
		</a>
	),
}));

vi.mock("./logo-content", () => ({
	LogoContent: ({ className }: { className?: string }) => (
		<div data-testid="logo-content" className={className}>
			Logo Content
		</div>
	),
}));

vi.mock("./logo-icon", () => ({
	LogoIcon: ({ className }: { className?: string }) => (
		<div data-testid="logo-icon" className={className}>
			Logo Icon
		</div>
	),
}));

import { Logo } from "./index";

describe("Logo", () => {
	it("renders a link to home page", () => {
		render(<Logo />);
		const link = screen.getByTestId("logo-link");
		expect(link).toHaveAttribute("href", "/");
	});

	it("renders both logo icon and logo content", () => {
		render(<Logo />);
		expect(screen.getByTestId("logo-icon")).toBeInTheDocument();
		expect(screen.getByTestId("logo-content")).toBeInTheDocument();
	});

	it("applies flex and gap-2 classes to link", () => {
		render(<Logo />);
		const link = screen.getByTestId("logo-link");
		expect(link).toHaveClass("flex");
		expect(link).toHaveClass("items-center");
		expect(link).toHaveClass("gap-2");
	});

	it("hides logo content on smaller screens with xl:block", () => {
		render(<Logo />);
		const logoContent = screen.getByTestId("logo-content");
		expect(logoContent).toHaveClass("hidden");
		expect(logoContent).toHaveClass("xl:block");
	});

	it("passes props to logo icon", () => {
		render(<Logo className="custom-icon-class" />);
		const logoIcon = screen.getByTestId("logo-icon");
		expect(logoIcon.className).toContain("custom-icon-class");
	});

	it("applies hardcoded hidden xl:block class to logo content", () => {
		render(<Logo />);
		const logoContent = screen.getByTestId("logo-content");
		expect(logoContent).toHaveClass("hidden");
		expect(logoContent).toHaveClass("xl:block");
	});

	it("renders logo icon and content in correct order", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a");
		const children = link?.childNodes || [];
		expect(children[0]?.textContent).toContain("Logo Icon");
		expect(children[1]?.textContent).toContain("Logo Content");
	});

	it("renders link accessible as semantic HTML", () => {
		render(<Logo />);
		const link = screen.getByTestId("logo-link");
		expect(link.tagName).toBe("A");
	});
});
