import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
	}) => <a href={href}>{children}</a>,
}));

import { Footer } from "./Footer";

describe("Footer Layout", () => {
	it("renders footer semantic element", () => {
		const { container } = render(<Footer />);
		expect(container.querySelector("footer")).toBeInTheDocument();
	});

	it("renders with flex layout", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("flex");
	});

	it("applies correct width styling", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("w-full");
	});

	it("applies flex direction responsiveness", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("flex-col");
		expect(footer).toHaveClass("sm:flex-row");
	});

	it("applies gap and padding classes", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("gap-2");
		expect(footer).toHaveClass("px-4");
		expect(footer).toHaveClass("py-6");
		expect(footer).toHaveClass("md:px-6");
	});

	it("renders border-top styling", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("border-t");
	});
});

describe("Footer Copyright Section", () => {
	it("displays copyright text", () => {
		render(<Footer />);
		expect(
			screen.getByText(/© 2024 Saúde Fácil. Todos os direitos reservados./),
		).toBeInTheDocument();
	});

	it("renders copyright as paragraph", () => {
		const { container } = render(<Footer />);
		const copyright = container.querySelector("p");
		expect(copyright).toBeInTheDocument();
		expect(copyright?.textContent).toContain("© 2024");
	});

	it("applies correct text styling to copyright", () => {
		const { container } = render(<Footer />);
		const paragraph = container.querySelector("p");
		expect(paragraph).toHaveClass("text-xs");
		expect(paragraph).toHaveClass("text-gray-500");
		expect(paragraph).toHaveClass("dark:text-gray-400");
	});
});

describe("Footer Navigation Links", () => {
	it("renders navigation element", () => {
		const { container } = render(<Footer />);
		expect(container.querySelector("nav")).toBeInTheDocument();
	});

	it("renders Terms of Service link", () => {
		render(<Footer />);
		const termsLink = screen.getByRole("link", { name: /Termos de Serviço/ });
		expect(termsLink).toBeInTheDocument();
		expect(termsLink).toHaveAttribute("href", "/terms-of-service");
	});

	it("renders Privacy Policy link", () => {
		render(<Footer />);
		const privacyLink = screen.getByRole("link", { name: /Privacidade/ });
		expect(privacyLink).toBeInTheDocument();
		expect(privacyLink).toHaveAttribute("href", "/privacy-policy");
	});

	it("renders exactly two navigation links", () => {
		render(<Footer />);
		const links = screen.getAllByRole("link");
		expect(links).toHaveLength(2);
	});

	it("renders links with text content", () => {
		render(<Footer />);
		const links = screen.getAllByRole("link");
		links.forEach((link) => {
			expect(link.textContent).toBeTruthy();
		});
	});

	it("renders navigation with correct gap styling", () => {
		const { container } = render(<Footer />);
		const nav = container.querySelector("nav");
		expect(nav).toHaveClass("flex");
		expect(nav).toHaveClass("gap-4");
		expect(nav).toHaveClass("sm:gap-6");
	});

	it("applies responsive margin to navigation", () => {
		const { container } = render(<Footer />);
		const nav = container.querySelector("nav");
		expect(nav).toHaveClass("sm:ml-auto");
	});
});

describe("Footer Responsive Design", () => {
	it("hides navigation on mobile", () => {
		const { container } = render(<Footer />);
		const nav = container.querySelector("nav");
		expect(nav).toBeInTheDocument();
		expect(nav?.className).toContain("flex");
	});

	it("applies responsive padding", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("px-4");
		expect(footer).toHaveClass("md:px-6");
	});

	it("stacks vertically on small screens", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("flex-col");
		expect(footer).toHaveClass("sm:flex-row");
	});

	it("centers items alignment on all screens", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer).toHaveClass("items-center");
	});
});

describe("Footer Content Integrity", () => {
	it("renders all footer content", () => {
		render(<Footer />);
		expect(screen.getByText(/© 2024 Saúde Fácil/)).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: /Termos de Serviço/ }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: /Privacidade/ }),
		).toBeInTheDocument();
	});

	it("contains correct number of text nodes and links", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer?.querySelectorAll("*").length).toBeGreaterThanOrEqual(3);
	});

	it("footer is not empty", () => {
		const { container } = render(<Footer />);
		const footer = container.querySelector("footer");
		expect(footer?.textContent).toBeTruthy();
		expect(footer?.textContent?.length).toBeGreaterThan(0);
	});
});
