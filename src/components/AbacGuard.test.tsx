import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { PermissionKey } from "@/features/auth";
import { AbacGuard } from "./AbacGuard";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));

import { usePermission } from "@/components/auth/hooks";

const mockUsePermission = usePermission as ReturnType<typeof vi.fn>;

const FallbackComponent = () => (
	<div>
		<p>No Permission</p>
		<button type="button">Request Access</button>
	</div>
);

describe("AbacGuard", () => {
	it("renders children when permission is granted", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => true),
		});

		render(
			<AbacGuard permission="READ_APPOINTMENT" attrs={{}}>
				<div>Protected Content</div>
			</AbacGuard>,
		);

		expect(screen.getByText("Protected Content")).toBeInTheDocument();
	});

	it("renders fallback when permission is denied", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => false),
		});

		render(
			<AbacGuard
				permission="DELETE_APPOINTMENT"
				attrs={{}}
				fallback={<div>Access Denied</div>}
			>
				<div>Protected Content</div>
			</AbacGuard>,
		);

		expect(screen.getByText("Access Denied")).toBeInTheDocument();
		expect(screen.queryByText("Protected Content")).not.toBeInTheDocument();
	});

	it("renders null fallback by default when permission is denied", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => false),
		});

		const { container } = render(
			<AbacGuard permission="WRITE_APPOINTMENT">
				<div>Protected Content</div>
			</AbacGuard>,
		);

		expect(container.textContent).toBe("");
	});

	it("passes permission and attrs to the can function", () => {
		const canMock = vi.fn(() => true);
		mockUsePermission.mockReturnValue({
			can: canMock,
		});

		const attrs = { resourceId: "123", ownerId: "user-456" };
		const permission: PermissionKey = "UPDATE_PROFESSIONAL";

		render(
			<AbacGuard permission={permission} attrs={attrs}>
				<div>Content</div>
			</AbacGuard>,
		);

		expect(canMock).toHaveBeenCalledWith(permission, attrs);
	});

	it("handles undefined attrs gracefully", () => {
		const canMock = vi.fn(() => true);
		mockUsePermission.mockReturnValue({
			can: canMock,
		});

		render(
			<AbacGuard permission="READ_PATIENT">
				<div>Content</div>
			</AbacGuard>,
		);

		expect(canMock).toHaveBeenCalledWith("READ_PATIENT", undefined);
	});

	it("supports custom fallback component", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => false),
		});

		render(
			<AbacGuard permission="DELETE_RECORD" fallback={<FallbackComponent />}>
				<div>Secret Content</div>
			</AbacGuard>,
		);

		expect(screen.getByText("No Permission")).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /request access/i }),
		).toBeInTheDocument();
	});

	it("re-evaluates permission on props change", () => {
		const canMock = vi.fn(() => false);
		mockUsePermission.mockReturnValue({
			can: canMock,
		});

		const { rerender } = render(
			<AbacGuard
				permission="READ_APPOINTMENT"
				attrs={{ appointmentId: "1" }}
				fallback={<div>Denied</div>}
			>
				<div>Content</div>
			</AbacGuard>,
		);

		expect(screen.getByText("Denied")).toBeInTheDocument();

		canMock.mockReturnValue(true);
		rerender(
			<AbacGuard
				permission="READ_APPOINTMENT"
				attrs={{ appointmentId: "1" }}
				fallback={<div>Denied</div>}
			>
				<div>Content</div>
			</AbacGuard>,
		);

		expect(screen.getByText("Content")).toBeInTheDocument();
	});
});
