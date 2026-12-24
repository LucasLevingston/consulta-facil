import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Logo } from "./index";

vi.mock("next/link", () => ({
	default: ({ children, href, className }: Record<string, unknown>) => (
		<a href={href as string} className={className as string}>
			{children}
		</a>
	),
}));

vi.mock("./logo-icon", () => ({
	LogoIcon: ({ className }: Record<string, unknown>) => (
		<span className={`logo-icon ${className || ""}`}>LogoIcon</span>
	),
}));

vi.mock("./logo-content", () => ({
	LogoContent: ({ className }: Record<string, unknown>) => (
		<span className={className as string}>Saúde Fácil</span>
	),
}));

describe("Logo", () => {
	it("should render as a link to home page", () => {
		render(<Logo />);
		const link = screen.getByRole("link");
		expect(link).toHaveAttribute("href", "/");
	});

	it("should render logo icon component", () => {
		render(<Logo />);
		expect(screen.getByText("LogoIcon")).toBeInTheDocument();
	});

	it("should render logo content component with text", () => {
		render(<Logo />);
		expect(screen.getByText("Saúde Fácil")).toBeInTheDocument();
	});

	it("should apply flex layout classes to link", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a");
		expect(link).toHaveClass("flex");
		expect(link).toHaveClass("items-center");
		expect(link).toHaveClass("gap-2");
	});

	it("should hide logo content on smaller screens", () => {
		render(<Logo />);
		const logoContent = screen.getByText("Saúde Fácil");
		expect(logoContent).toHaveClass("hidden");
		expect(logoContent).toHaveClass("xl:block");
	});

	it("should accept custom props and pass to logo icon", () => {
		render(<Logo className="custom-class" />);
		expect(screen.getByText("LogoIcon")).toBeInTheDocument();
	});

	it("should render both icon and content inside link", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a");
		const children = link?.querySelectorAll("span");
		expect(children).toHaveLength(2);
	});

	it("should maintain proper gap between icon and content", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a");
		expect(link).toHaveClass("gap-2");
	});
});
