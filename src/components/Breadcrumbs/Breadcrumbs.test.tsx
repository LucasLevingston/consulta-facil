import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/hooks/shared/use-breadcrumbs", () => ({
	useBreadcrumbs: vi.fn(),
}));

import { useBreadcrumbs } from "@/hooks/shared/use-breadcrumbs";
import { Breadcrumbs } from "./Breadcrumbs";

const mockUseBreadcrumbs = vi.mocked(useBreadcrumbs);

describe("Breadcrumbs", () => {
	it("renders nothing when no items", () => {
		mockUseBreadcrumbs.mockReturnValue([]);
		const { container } = render(<Breadcrumbs />);
		expect(container.firstChild).toBeNull();
	});

	it("renders last item as page (not link)", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
		]);
		render(<Breadcrumbs />);
		expect(screen.getByText("Dashboard")).toBeInTheDocument();
	});

	it("renders multiple breadcrumb items", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Consultas", link: "/dashboard/appointments" },
		]);
		render(<Breadcrumbs />);
		expect(screen.getByText("Dashboard")).toBeInTheDocument();
		expect(screen.getByText("Consultas")).toBeInTheDocument();
	});

	it("renders link for non-last items", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Consultas", link: "/dashboard/appointments" },
		]);
		render(<Breadcrumbs />);
		const link = screen.getByRole("link", { name: "Dashboard" });
		expect(link).toHaveAttribute("href", "/dashboard");
	});

	it("hides links and separators on mobile", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Consultas", link: "/dashboard/appointments" },
		]);
		const { container } = render(<Breadcrumbs />);
		const hiddenElements = container.querySelectorAll(".hidden");
		expect(hiddenElements.length).toBeGreaterThan(0);
	});

	it("renders three nested items correctly", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Perfil", link: "/dashboard/profile" },
		]);
		render(<Breadcrumbs />);
		expect(screen.getByText("Home")).toBeInTheDocument();
		expect(screen.getByText("Dashboard")).toBeInTheDocument();
		expect(screen.getByText("Perfil")).toBeInTheDocument();
	});

	it("renders all breadcrumb items in hierarchy", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Perfil", link: "/dashboard/profile" },
		]);
		render(<Breadcrumbs />);
		expect(screen.getByText("Home")).toBeInTheDocument();
		expect(screen.getByText("Dashboard")).toBeInTheDocument();
		expect(screen.getByText("Perfil")).toBeInTheDocument();
	});

	it("renders last item as page content", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Home", link: "/" },
			{ title: "Current", link: "/current" },
		]);
		render(<Breadcrumbs />);
		expect(screen.getByText("Current")).toBeInTheDocument();
	});

	it("calls useBreadcrumbs hook", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
		]);
		render(<Breadcrumbs />);
		expect(mockUseBreadcrumbs).toHaveBeenCalled();
	});

	it("renders breadcrumb navigation element", () => {
		mockUseBreadcrumbs.mockReturnValue([
			{ title: "Dashboard", link: "/dashboard" },
		]);
		const { container } = render(<Breadcrumbs />);
		const nav = container.querySelector("nav");
		expect(nav).toBeInTheDocument();
	});
});
