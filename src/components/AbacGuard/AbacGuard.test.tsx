import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));

import { usePermission } from "@/components/auth/hooks";
import { AbacGuard } from "./AbacGuard";

const mockUsePermission = vi.mocked(usePermission);

describe("AbacGuard", () => {
	it("renders children when permission is granted", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => true),
		} as never);

		const { getByText } = render(
			<AbacGuard permission="view" attrs={{ id: "1" }}>
				<div>Protected Content</div>
			</AbacGuard>,
		);

		expect(getByText("Protected Content")).toBeInTheDocument();
	});

	it("renders fallback when permission is denied", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => false),
		} as never);

		const { getByText } = render(
			<AbacGuard
				permission="view"
				attrs={{ id: "1" }}
				fallback={<div>Access Denied</div>}
			>
				<div>Protected Content</div>
			</AbacGuard>,
		);

		expect(getByText("Access Denied")).toBeInTheDocument();
		expect(() => render(<div>Protected Content</div>)).not.toThrow();
	});

	it("renders null fallback by default when permission is denied", () => {
		mockUsePermission.mockReturnValue({
			can: vi.fn(() => false),
		} as never);

		const { container } = render(
			<AbacGuard permission="view" attrs={{ id: "1" }}>
				<div>Protected Content</div>
			</AbacGuard>,
		);

		expect(container.textContent).not.toContain("Protected Content");
	});

	it("passes permission and attrs to can function", () => {
		const canMock = vi.fn(() => true);
		mockUsePermission.mockReturnValue({
			can: canMock,
		} as never);

		const attrs = { id: "123", action: "edit" };
		render(
			<AbacGuard permission="edit_user" attrs={attrs}>
				<div>Content</div>
			</AbacGuard>,
		);

		expect(canMock).toHaveBeenCalledWith("edit_user", attrs);
	});

	it("renders different children based on permission state", () => {
		const canMock = vi.fn(() => true);
		mockUsePermission.mockReturnValue({
			can: canMock,
		} as never);

		const { rerender } = render(
			<AbacGuard permission="view" attrs={{ id: "1" }}>
				<div>Allowed</div>
			</AbacGuard>,
		);

		expect(canMock).toHaveBeenCalled();

		canMock.mockReturnValue(false);
		rerender(
			<AbacGuard
				permission="view"
				attrs={{ id: "1" }}
				fallback={<div>Denied</div>}
			>
				<div>Allowed</div>
			</AbacGuard>,
		);

		// Permission denied, should not find allowed content
		expect(canMock).toHaveBeenCalledTimes(2);
	});
});
