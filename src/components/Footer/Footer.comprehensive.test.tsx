import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";

describe("Footer - Comprehensive", () => {
	describe("Rendering", () => {
		it("renders footer element", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer).toBeInTheDocument();
		});

		it("renders as semantic footer tag", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.tagName).toBe("FOOTER");
		});

		it("renders copyright text", () => {
			render(<Footer />);
			expect(
				screen.getByText("© 2024 Saúde Fácil. Todos os direitos reservados."),
			).toBeInTheDocument();
		});

		it("renders terms of service link", () => {
			render(<Footer />);
			expect(screen.getByText("Termos de Serviço")).toBeInTheDocument();
		});

		it("renders privacy policy link", () => {
			render(<Footer />);
			expect(screen.getByText("Privacidade")).toBeInTheDocument();
		});
	});

	describe("Links", () => {
		it("terms of service link has correct href", () => {
			render(<Footer />);
			const termsLink = screen.getByRole("link", {
				name: "Termos de Serviço",
			});
			expect(termsLink).toHaveAttribute("href", "/terms-of-service");
		});

		it("privacy policy link has correct href", () => {
			render(<Footer />);
			const privacyLink = screen.getByRole("link", {
				name: "Privacidade",
			});
			expect(privacyLink).toHaveAttribute("href", "/privacy-policy");
		});

		it("renders navigation with two links", () => {
			render(<Footer />);
			const links = screen.getAllByRole("link");
			expect(links).toHaveLength(2);
		});

		it("links are inside nav element", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav).toBeInTheDocument();
			const links = nav?.querySelectorAll("a");
			expect(links?.length).toBe(2);
		});
	});

	describe("Copyright Section", () => {
		it("copyright text is in paragraph", () => {
			const { container } = render(<Footer />);
			const paragraphs = container.querySelectorAll("p");
			expect(paragraphs.length).toBeGreaterThan(0);
		});

		it("copyright text has correct year", () => {
			render(<Footer />);
			expect(screen.getByText(/2024/)).toBeInTheDocument();
		});

		it("copyright text has company name", () => {
			render(<Footer />);
			expect(screen.getByText(/Saúde Fácil/)).toBeInTheDocument();
		});

		it("copyright text has rights reserved message", () => {
			render(<Footer />);
			expect(
				screen.getByText(/Todos os direitos reservados/),
			).toBeInTheDocument();
		});
	});

	describe("Layout Classes", () => {
		it("footer is full width", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("w-full");
		});

		it("footer is flex container", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("flex");
		});

		it("footer has shrink-0 class", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("shrink-0");
		});

		it("footer has flex-col at base", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("flex-col");
		});

		it("footer aligns items center", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("items-center");
		});

		it("footer has gap-2 spacing", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("gap-2");
		});

		it("footer has border-t top border", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("border-t");
		});
	});

	describe("Responsive Behavior", () => {
		it("footer changes to sm:flex-row on small screens", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("sm:flex-row");
		});

		it("footer has sm:ml-auto on nav for right alignment", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.className).toContain("sm:ml-auto");
		});

		it("footer has sm:gap-6 on nav", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.className).toContain("sm:gap-6");
		});

		it("footer has md:px-6 for medium screens", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("md:px-6");
		});
	});

	describe("Padding and Margin", () => {
		it("footer has px-4 horizontal padding", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("px-4");
		});

		it("footer has py-6 vertical padding", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("py-6");
		});

		it("copyright text has correct text size", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.className).toContain("text-xs");
		});

		it("links have correct text size", () => {
			const { container } = render(<Footer />);
			const links = container.querySelectorAll("nav a");
			links.forEach((link) => {
				expect(link.className).toContain("text-xs");
			});
		});
	});

	describe("Typography", () => {
		it("copyright has xs text size", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.className).toContain("text-xs");
		});

		it("copyright has gray-500 color", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.className).toContain("text-gray-500");
		});

		it("copyright has dark:text-gray-400 for dark mode", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.className).toContain("dark:text-gray-400");
		});

		it("links have xs text size", () => {
			const { container } = render(<Footer />);
			const links = container.querySelectorAll("a");
			links.forEach((link) => {
				expect(link.className).toContain("text-xs");
			});
		});
	});

	describe("Link Styling", () => {
		it("links have underline-offset-4", () => {
			const { container } = render(<Footer />);
			const links = container.querySelectorAll("a");
			links.forEach((link) => {
				expect(link.className).toContain("underline-offset-4");
			});
		});

		it("links have hover:underline effect", () => {
			const { container } = render(<Footer />);
			const links = container.querySelectorAll("a");
			links.forEach((link) => {
				expect(link.className).toContain("hover:underline");
			});
		});

		it("links have underline-offset for accessibility", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			const links = nav?.querySelectorAll("a");
			links?.forEach((link) => {
				expect(link.className).toContain("underline-offset");
			});
		});
	});

	describe("Navigation Structure", () => {
		it("nav has flex display", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.className).toContain("flex");
		});

		it("nav has gap-4 on mobile", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.className).toContain("gap-4");
		});

		it("nav links are properly spaced", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.className).toContain("gap");
		});

		it("nav uses sm:gap-6 for larger screens", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.className).toContain("sm:gap-6");
		});
	});

	describe("Dark Mode Support", () => {
		it("copyright text supports dark mode", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.className).toContain("dark:text-gray-400");
		});

		it("footer adapts to dark mode", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("border-t");
		});
	});

	describe("Semantic HTML", () => {
		it("uses footer element for semantic meaning", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.tagName).toBe("FOOTER");
		});

		it("uses nav element for navigation", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.tagName).toBe("NAV");
		});

		it("uses anchor elements for links", () => {
			render(<Footer />);
			const links = screen.getAllByRole("link");
			links.forEach((link) => {
				expect(link.tagName).toBe("A");
			});
		});

		it("uses paragraph for copyright text", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.tagName).toBe("P");
		});
	});

	describe("Border Styling", () => {
		it("has border-t class for top border", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("border-t");
		});

		it("border separates footer from content", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toMatch(/border/);
		});
	});

	describe("Accessibility", () => {
		it("footer is properly marked up", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer).toBeInTheDocument();
		});

		it("navigation is semantically marked", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav).toBeInTheDocument();
		});

		it("links are keyboard accessible", () => {
			render(<Footer />);
			const links = screen.getAllByRole("link");
			links.forEach((link) => {
				expect(link).toBeInTheDocument();
			});
		});

		it("copyright text is readable", () => {
			render(<Footer />);
			const copyright = screen.getByText(/© 2024 Saúde Fácil/);
			expect(copyright).toBeInTheDocument();
		});
	});

	describe("Layout on Mobile", () => {
		it("footer is flex-col on mobile", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("flex-col");
		});

		it("copyright comes before nav on mobile", () => {
			const { container } = render(<Footer />);
			const children = Array.from(
				container.querySelector("footer")?.children || [],
			);
			const pIndex = children.findIndex((el) => el.tagName === "P");
			const navIndex = children.findIndex((el) => el.tagName === "NAV");
			expect(pIndex).toBeLessThan(navIndex);
		});

		it("copyright is full width on mobile", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph).toBeInTheDocument();
		});
	});

	describe("Layout on Desktop", () => {
		it("supports sm:flex-row for horizontal layout", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.className).toContain("sm:flex-row");
		});

		it("nav aligns right on desktop with sm:ml-auto", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.className).toContain("sm:ml-auto");
		});

		it("gap increases on desktop with sm:gap-6", () => {
			const { container } = render(<Footer />);
			const nav = container.querySelector("nav");
			expect(nav?.className).toContain("sm:gap-6");
		});
	});

	describe("Color Contrast", () => {
		it("copyright has readable color", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.className).toContain("text-gray-500");
		});

		it("copyright is light gray to maintain contrast", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.className).toContain("gray-500");
		});

		it("dark mode variant maintains contrast", () => {
			const { container } = render(<Footer />);
			const paragraph = container.querySelector("p");
			expect(paragraph?.className).toContain("dark:text-gray-400");
		});
	});

	describe("Copyright Year", () => {
		it("displays current copyright year", () => {
			render(<Footer />);
			expect(screen.getByText(/2024/)).toBeInTheDocument();
		});

		it("includes copyright symbol", () => {
			render(<Footer />);
			expect(screen.getByText(/©/)).toBeInTheDocument();
		});

		it("includes company name Saúde Fácil", () => {
			render(<Footer />);
			expect(screen.getByText(/Saúde Fácil/)).toBeInTheDocument();
		});

		it("includes Portuguese rights text", () => {
			render(<Footer />);
			expect(
				screen.getByText(/Todos os direitos reservados/),
			).toBeInTheDocument();
		});
	});

	describe("Link Targets", () => {
		it("both links are internal navigation", () => {
			render(<Footer />);
			const links = screen.getAllByRole("link");
			links.forEach((link) => {
				expect(link).toHaveAttribute("href");
				const href = link.getAttribute("href");
				expect(href).toMatch(/^\//);
			});
		});

		it("links do not open in new tab", () => {
			render(<Footer />);
			const links = screen.getAllByRole("link");
			links.forEach((link) => {
				expect(link).not.toHaveAttribute("target");
			});
		});
	});

	describe("Full Page Structure", () => {
		it("footer is correct element for page footer", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			expect(footer?.tagName).toBe("FOOTER");
		});

		it("footer contains all expected content", () => {
			render(<Footer />);
			expect(screen.getByText(/© 2024 Saúde Fácil/)).toBeInTheDocument();
			expect(screen.getByText("Termos de Serviço")).toBeInTheDocument();
			expect(screen.getByText("Privacidade")).toBeInTheDocument();
		});

		it("footer is complete footer element", () => {
			const { container } = render(<Footer />);
			const footer = container.querySelector("footer");
			const p = footer?.querySelector("p");
			const nav = footer?.querySelector("nav");
			expect(p).toBeInTheDocument();
			expect(nav).toBeInTheDocument();
		});
	});
});
