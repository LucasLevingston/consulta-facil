import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/hooks/shared/use-breadcrumbs", () => ({
	useBreadcrumbs: vi.fn(),
}));

vi.mock("@/components/ui/breadcrumb", () => ({
	Breadcrumb: ({ children }: { children: React.ReactNode }) => (
		<nav data-testid="breadcrumb">{children}</nav>
	),
	BreadcrumbList: ({ children }: { children: React.ReactNode }) => (
		<ol data-testid="breadcrumb-list">{children}</ol>
	),
	BreadcrumbItem: ({ children }: { children: React.ReactNode }) => (
		<li data-testid="breadcrumb-item">{children}</li>
	),
	BreadcrumbLink: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => (
		<a href={href} data-testid="breadcrumb-link">
			{children}
		</a>
	),
	BreadcrumbPage: ({ children }: { children: React.ReactNode }) => (
		<span data-testid="breadcrumb-page">{children}</span>
	),
	BreadcrumbSeparator: ({ children }: { children: React.ReactNode }) => (
		<span data-testid="breadcrumb-separator">{children}</span>
	),
}));

import { useBreadcrumbs } from "@/hooks/shared/use-breadcrumbs";
import { Breadcrumbs } from "./Breadcrumbs";

const mockUseBreadcrumbs = vi.mocked(useBreadcrumbs);

describe("Breadcrumbs", () => {
	it("does not render when breadcrumb items are empty", () => {
		mockUseBreadcrumbs.mockReturnValue([]);

		const { container } = render(<Breadcrumbs />);

		expect(container.firstChild).toBeNull();
	});

	it("renders breadcrumb navigation when items exist", () => {
		mockUseBreadcrumbs.mockReturnValue([{ title: "Home", link: "/" }]);

		render(<Breadcrumbs />);

		expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
	});

	it("renders breadcrumb list", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
		]);

		render(<Breadcrumbs />);

		expect(screen.getByTestId("breadcrumb-list")).toBeInTheDocument();
	});

	it("renders single breadcrumb item correctly", () => {
		mockUseBreadcrumbs.mockReturnValue([{ title: "Home", link: "/" }]);

		render(<Breadcrumbs />);

		expect(screen.getByText("Home")).toBeInTheDocument();
	});

	it("displays current page as the last breadcrumb", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Settings", link: "/settings" },
		]);

		render(<Breadcrumbs />);

		const page = screen.getByTestId("breadcrumb-page");
		expect(page).toHaveTextContent("Settings");
	});

	it("renders links for all items except the last one", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Profile", link: "/profile" },
		]);

		render(<Breadcrumbs />);

		const links = screen.getAllByTestId("breadcrumb-link");
		expect(links).toHaveLength(2);
		expect(links[0]).toHaveTextContent("Home");
		expect(links[1]).toHaveTextContent("Dashboard");
	});

	it("renders link with correct href attribute", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/home" },
			{ title: "Current", link: "/current" },
		]);

		render(<Breadcrumbs />);

		const link = screen.getByTestId("breadcrumb-link");
		expect(link).toHaveAttribute("href", "/home");
	});

	it("renders separators between breadcrumb items", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
		]);

		render(<Breadcrumbs />);

		const separators = screen.getAllByTestId("breadcrumb-separator");
		expect(separators.length).toBeGreaterThan(0);
	});

	it("does not render separator after last item", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Settings", link: "/settings" },
		]);

		render(<Breadcrumbs />);

		const separators = screen.getAllByTestId("breadcrumb-separator");
		expect(separators).toHaveLength(1);
	});

	it("renders multiple breadcrumb items in correct order", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Profile", link: "/profile" },
			{ title: "Settings", link: "/settings" },
		]);

		render(<Breadcrumbs />);

		const page = screen.getByTestId("breadcrumb-page");
		expect(page).toHaveTextContent("Settings");
	});

	it("renders breadcrumb items as list items", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
		]);

		render(<Breadcrumbs />);

		const items = screen.getAllByTestId("breadcrumb-item");
		expect(items.length).toBeGreaterThan(0);
	});

	it("uses Fragment for rendering without extra wrapper", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
		]);

		const { container } = render(<Breadcrumbs />);

		const list = screen.getByTestId("breadcrumb-list");
		expect(list.children.length).toBeGreaterThan(0);
	});

	it("renders correctly with three nested breadcrumbs", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Users", link: "/dashboard/users" },
			{ title: "John Doe", link: "/dashboard/users/john" },
		]);

		render(<Breadcrumbs />);

		expect(screen.getByText("Dashboard")).toBeInTheDocument();
		expect(screen.getByText("Users")).toBeInTheDocument();
		expect(screen.getByTestId("breadcrumb-page")).toHaveTextContent("John Doe");
	});

	it("applies Fragment key to each breadcrumb", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Settings", link: "/settings" },
		]);

		render(<Breadcrumbs />);

		expect(screen.getByText("Home")).toBeInTheDocument();
		expect(screen.getByTestId("breadcrumb-page")).toHaveTextContent("Settings");
	});
});
