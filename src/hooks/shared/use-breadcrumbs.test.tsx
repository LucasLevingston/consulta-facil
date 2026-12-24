import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
}));

import { usePathname } from "next/navigation";
import { useBreadcrumbs } from "./use-breadcrumbs";

const mockUsePathname = vi.mocked(usePathname);

describe("useBreadcrumbs", () => {
	it("returns mapped breadcrumbs for dashboard route", () => {
		mockUsePathname.mockReturnValue("/dashboard");

		const { result } = renderHook(() => useBreadcrumbs());

		expect(result.current).toEqual([{ title: "Dashboard", link: "/dashboard" }]);
	});

	it("returns mapped breadcrumbs for dashboard employee route", () => {
		mockUsePathname.mockReturnValue("/dashboard/employee");

		const { result } = renderHook(() => useBreadcrumbs());

		expect(result.current).toEqual([
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Employee", link: "/dashboard/employee" },
		]);
	});

	it("returns mapped breadcrumbs for dashboard product route", () => {
		mockUsePathname.mockReturnValue("/dashboard/product");

		const { result } = renderHook(() => useBreadcrumbs());

		expect(result.current).toEqual([
			{ title: "Dashboard", link: "/dashboard" },
			{ title: "Product", link: "/dashboard/product" },
		]);
	});

	it("generates breadcrumbs for unmapped routes", () => {
		mockUsePathname.mockReturnValue("/settings/billing");

		const { result } = renderHook(() => useBreadcrumbs());

		expect(result.current).toEqual([
			{ title: "Settings", link: "/settings" },
			{ title: "Billing", link: "/settings/billing" },
		]);
	});

	it("generates breadcrumbs with proper capitalization", () => {
		mockUsePathname.mockReturnValue("/admin/payments/history");

		const { result } = renderHook(() => useBreadcrumbs());

		expect(result.current).toEqual([
			{ title: "Admin", link: "/admin" },
			{ title: "Payments", link: "/admin/payments" },
			{ title: "History", link: "/admin/payments/history" },
		]);
	});

	it("handles single segment routes", () => {
		mockUsePathname.mockReturnValue("/clinics");

		const { result } = renderHook(() => useBreadcrumbs());

		expect(result.current).toEqual([{ title: "Clinics", link: "/clinics" }]);
	});

	it("builds correct link paths for nested routes", () => {
		mockUsePathname.mockReturnValue("/app/users/profile/settings");

		const { result } = renderHook(() => useBreadcrumbs());

		expect(result.current[0].link).toBe("/app");
		expect(result.current[1].link).toBe("/app/users");
		expect(result.current[2].link).toBe("/app/users/profile");
		expect(result.current[3].link).toBe("/app/users/profile/settings");
	});

	it("returns empty array for root path", () => {
		mockUsePathname.mockReturnValue("/");

		const { result } = renderHook(() => useBreadcrumbs());

		expect(result.current).toEqual([]);
	});
});
