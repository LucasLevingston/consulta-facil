import { fireEvent, render, screen } from "@testing-library/react";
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

vi.mock("@/components/ui/dropdown-menu", () => ({
	DropdownMenuContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DropdownMenuGroup: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DropdownMenuItem: ({
		children,
		onClick,
		"data-testid": testId,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		"data-testid"?: string;
	}) => (
		// biome-ignore lint/a11y/noStaticElementInteractions: mock stub
		// biome-ignore lint/a11y/useKeyWithClickEvents: mock stub
		<div onClick={onClick} data-testid={testId}>
			{children}
		</div>
	),
	DropdownMenuLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DropdownMenuSeparator: () => <hr />,
}));

vi.mock("@/components/ui/avatar", () => ({
	Avatar: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	AvatarImage: ({ alt }: { alt: string }) => <span>{alt}</span>,
	AvatarFallback: ({ children }: { children: React.ReactNode }) => (
		<span>{children}</span>
	),
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: () => <hr />,
}));

import { SidebarUserDropdown } from "./SidebarUserDropdown";

describe("SidebarUserDropdown", () => {
	const defaultProps = {
		displayName: "João Silva",
		initials: "JS",
		imageUrl: "https://example.com/avatar.jpg",
		email: "joao@example.com",
		isProfessional: false,
		onLogout: vi.fn(),
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("shows displayName", () => {
		render(<SidebarUserDropdown {...defaultProps} />);
		const displayNames = screen.getAllByText("João Silva");
		expect(displayNames.length).toBeGreaterThan(0);
	});

	it("shows initials", () => {
		render(<SidebarUserDropdown {...defaultProps} />);
		expect(screen.getByText("JS")).toBeInTheDocument();
	});

	it("shows email", () => {
		render(<SidebarUserDropdown {...defaultProps} />);
		expect(screen.getByText("joao@example.com")).toBeInTheDocument();
	});

	it("shows 'Assinatura Pro' link when isProfessional=true", () => {
		render(<SidebarUserDropdown {...defaultProps} isProfessional={true} />);
		const link = screen.getByText("Assinatura Pro").closest("a");
		expect(link).toHaveAttribute("href", "/settings/billing");
	});

	it("calls onLogout when 'Sair da conta' is clicked", () => {
		const mockLogout = vi.fn();
		render(<SidebarUserDropdown {...defaultProps} onLogout={mockLogout} />);

		const logoutBtn = screen.getByTestId("logout-btn");
		fireEvent.click(logoutBtn);

		expect(mockLogout).toHaveBeenCalled();
	});
});
