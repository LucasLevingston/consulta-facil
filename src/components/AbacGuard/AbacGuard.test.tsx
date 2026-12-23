import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));

import { usePermission } from "@/components/auth/hooks";
import { AbacGuard } from "./AbacGuard";

const mockUsePermission = vi.mocked(usePermission);

describe("AbacGuard", () => {
	it("renders children when permission granted", () => {
		mockUsePermission.mockReturnValue({ can: () => true } as never);
		render(
			<AbacGuard permission="appointment:create">
				<span>Allowed content</span>
			</AbacGuard>,
		);
		expect(screen.getByText("Allowed content")).toBeInTheDocument();
	});

	it("renders nothing when permission denied and no fallback", () => {
		mockUsePermission.mockReturnValue({ can: () => false } as never);
		const { container } = render(
			<AbacGuard permission="appointment:create">
				<span>Allowed content</span>
			</AbacGuard>,
		);
		expect(screen.queryByText("Allowed content")).not.toBeInTheDocument();
		expect(container.firstChild).toBeNull();
	});

	it("renders fallback when permission denied", () => {
		mockUsePermission.mockReturnValue({ can: () => false } as never);
		render(
			<AbacGuard
				permission="appointment:create"
				fallback={<span>No access</span>}
			>
				<span>Allowed content</span>
			</AbacGuard>,
		);
		expect(screen.queryByText("Allowed content")).not.toBeInTheDocument();
		expect(screen.getByText("No access")).toBeInTheDocument();
	});

	it("passes permission and attrs to can()", () => {
		const can = vi.fn().mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can } as never);
		render(
			<AbacGuard permission="appointment:create" attrs={{ ownerId: "123" }}>
				<span>content</span>
			</AbacGuard>,
		);
		expect(can).toHaveBeenCalledWith("appointment:create", { ownerId: "123" });
	});
});
