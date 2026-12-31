import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/dropdown-menu", () => ({
	DropdownMenu: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DropdownMenuTrigger: ({ children }: { children: React.ReactNode }) => (
		<>{children}</>
	),
	DropdownMenuContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DropdownMenuItem: ({
		children,
		onClick,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
	}) => (
		<button type="button" onClick={onClick} data-testid="logout-btn">
			{children}
		</button>
	),
	DropdownMenuLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DropdownMenuSeparator: () => <hr />,
}));
vi.mock("./HeaderDropdownLinks", () => ({ HeaderDropdownLinks: () => null }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

const mockLogout = vi.hoisted(() => vi.fn());
const mockClear = vi.hoisted(() => vi.fn());
vi.mock("@/features/auth", () => ({
	useAuthStore: () => ({ logout: mockLogout }),
}));
vi.mock("@/lib/query/get-query-client", () => ({
	getQueryClient: () => ({ clear: mockClear }),
}));

import { HeaderDropdown } from "./header-dropdown";

describe("HeaderDropdown logout cache", () => {
	beforeEach(() => vi.clearAllMocks());

	it("clears the query cache when the user signs out from the menu", async () => {
		render(
			<HeaderDropdown
				user={
					{
						id: "u-1",
						email: "a@b.co",
						role: "PATIENT",
						imageUrl: null,
					} as never
				}
			/>,
		);
		await userEvent.click(screen.getByTestId("logout-btn"));
		expect(mockLogout).toHaveBeenCalled();
		expect(mockClear).toHaveBeenCalledTimes(1);
	});
});
