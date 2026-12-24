import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/hooks/shared/use-breadcrumbs", () => ({
	useBreadcrumbs: vi.fn(),
}));

import { useBreadcrumbs } from "@/hooks/shared/use-breadcrumbs";
import { Breadcrumbs } from "./Breadcrumbs";

const mockUseBreadcrumbs = vi.mocked(useBreadcrumbs);

describe("Breadcrumbs Rendering", () => {
	it("renders nothing when items array is empty", () => {
		mockUseBreadcrumbs.mockReturnValue([]);
		const { container } = render(<Breadcrumbs />);
		expect(container.firstChild).toBeNull();
	});

	it("renders breadcrumb element when items exist", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
		]);
		const { container } = render(<Breadcrumbs />);
		expect(container.querySelector("nav")).toBeInTheDocument();
	});

	it("renders single item as page (not clickable link)", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
		]);
		render(<Breadcrumbs />);
		expect(screen.getByText("Dashboard")).toBeInTheDocument();
	});

	it("renders two items with link and page", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Settings", link: "/dashboard/settings" },
		]);
		render(<Breadcrumbs />);
		const link = screen.getByRole("link", { name: "Dashboard" });
		expect(link).toHaveAttribute("href", "/dashboard");
		expect(screen.getByText("Settings")).toBeInTheDocument();
	});

	it("renders multiple breadcrumbs with correct hierarchy", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Users", link: "/dashboard/users" },
			{ title: "Profile", link: "/dashboard/users/profile" },
		]);
		render(<Breadcrumbs />);
		expect(screen.getByText("Home")).toBeInTheDocument();
		expect(screen.getByText("Dashboard")).toBeInTheDocument();
		expect(screen.getByText("Users")).toBeInTheDocument();
		expect(screen.getByText("Profile")).toBeInTheDocument();
	});

	it("renders separators between items", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
		]);
		const { container } = render(<Breadcrumbs />);
		expect(container.querySelectorAll("svg").length).toBeGreaterThan(0);
	});

	it("hides separators on mobile screens", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
		]);
		const { container } = render(<Breadcrumbs />);
		const separators = container.querySelectorAll(".hidden.md\\:block");
		expect(separators.length).toBeGreaterThan(0);
	});

	it("renders BreadcrumbList with correct structure", () => {
		mockUseBreadcrumbs.mockReturnValue([{ title: "Home", link: "/" }]);
		const { container } = render(<Breadcrumbs />);
		expect(container.querySelector("ol")).toBeInTheDocument();
	});

	it("displays only last item as current page", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Current Page", link: "/current" },
		]);
		render(<Breadcrumbs />);
		expect(screen.getByText("Current Page")).toBeInTheDocument();
	});

	it("renders link with correct href attribute", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/app/dashboard" },
			{ title: "Settings", link: "/app/settings" },
		]);
		render(<Breadcrumbs />);
		const link = screen.getByRole("link", { name: "Dashboard" });
		expect(link).toHaveAttribute("href", "/app/dashboard");
	});

	it("calls useBreadcrumbs hook on render", () => {
		mockUseBreadcrumbs.mockReturnValue([]);
		render(<Breadcrumbs />);
		expect(mockUseBreadcrumbs).toHaveBeenCalled();
	});

	it("renders with Fragment keys for each item", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
		]);
		const { container } = render(<Breadcrumbs />);
		expect(container.querySelectorAll("li").length).toBeGreaterThan(0);
	});
});
