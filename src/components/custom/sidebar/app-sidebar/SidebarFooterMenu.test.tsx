import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SidebarFooterMenu } from "./SidebarFooterMenu";

vi.mock("@/components/ui/sidebar", () => ({
	SidebarFooter: ({ children }: any) => <div>{children}</div>,
	SidebarMenu: ({ children }: any) => <ul>{children}</ul>,
	SidebarMenuButton: ({ children }: any) => (
		<button type="button">{children}</button>
	),
	SidebarMenuItem: ({ children }: any) => <li>{children}</li>,
}));
vi.mock("@/components/ui/dropdown-menu", () => ({
	DropdownMenu: ({ children }: any) => <div>{children}</div>,
	DropdownMenuTrigger: ({ children }: any) => <div>{children}</div>,
}));
vi.mock("./SidebarUserDropdown", () => ({
	SidebarUserDropdown: () => <div data-testid="user-dropdown" />,
}));

const baseProps = {
	displayName: "Dr. João",
	initials: "DJ",
	imageUrl: null,
	email: "joao@test.com",
	isAdmin: false,
	isProfessional: false,
	isReceptionist: false,
	onLogout: vi.fn(),
};

describe("SidebarFooterMenu", () => {
	it("renders display name", () => {
		render(<SidebarFooterMenu {...baseProps} />);
		expect(screen.getByText("Dr. João")).toBeInTheDocument();
	});

	it("renders Paciente role label for default user", () => {
		render(<SidebarFooterMenu {...baseProps} />);
		expect(screen.getByText("Paciente")).toBeInTheDocument();
	});

	it("renders Administrador for admin", () => {
		render(<SidebarFooterMenu {...baseProps} isAdmin={true} />);
		expect(screen.getByText("Administrador")).toBeInTheDocument();
	});

	it("renders Profissional for professional", () => {
		render(<SidebarFooterMenu {...baseProps} isProfessional={true} />);
		expect(screen.getByText("Profissional")).toBeInTheDocument();
	});

	it("renders initials in avatar fallback", () => {
		render(<SidebarFooterMenu {...baseProps} />);
		expect(screen.getByText("DJ")).toBeInTheDocument();
	});
});
