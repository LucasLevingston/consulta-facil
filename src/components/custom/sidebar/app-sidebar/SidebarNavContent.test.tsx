import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SidebarNavContent } from "./SidebarNavContent";

vi.mock("@/components/ui/sidebar", () => ({
	SidebarContent: ({ children }: any) => <div>{children}</div>,
	SidebarGroup: ({ children }: any) => <div>{children}</div>,
	SidebarGroupLabel: ({ children }: any) => <span>{children}</span>,
	SidebarMenu: ({ children }: any) => <ul>{children}</ul>,
	SidebarMenuButton: ({ children }: any) => <li>{children}</li>,
	SidebarMenuItem: ({ children }: any) => <li>{children}</li>,
	SidebarSeparator: () => <hr />,
}));

const HomeIcon = () => <svg data-testid="home-icon" />;
const SettingsIcon = () => <svg data-testid="settings-icon" />;

function makeNavigation() {
	return [
		{
			label: "Principal",
			items: [
				{ title: "Início", url: "/dashboard", icon: HomeIcon },
				{ title: "Configurações", url: "/settings", icon: SettingsIcon },
			],
		},
	];
}

describe("SidebarNavContent", () => {
	it("renders group label", () => {
		render(
			<SidebarNavContent
				navigation={makeNavigation()}
				isActive={() => false}
			/>,
		);
		expect(screen.getByText("Principal")).toBeInTheDocument();
	});

	it("renders item titles", () => {
		render(
			<SidebarNavContent
				navigation={makeNavigation()}
				isActive={() => false}
			/>,
		);
		expect(screen.getByText("Início")).toBeInTheDocument();
		expect(screen.getByText("Configurações")).toBeInTheDocument();
	});

	it("renders item links with correct href", () => {
		render(
			<SidebarNavContent
				navigation={makeNavigation()}
				isActive={() => false}
			/>,
		);
		expect(screen.getByRole("link", { name: /Início/ })).toHaveAttribute(
			"href",
			"/dashboard",
		);
	});

	it("renders multiple groups", () => {
		const nav = [
			...makeNavigation(),
			{
				label: "Outros",
				items: [{ title: "Ajuda", url: "/help", icon: HomeIcon }],
			},
		];
		render(<SidebarNavContent navigation={nav} isActive={() => false} />);
		expect(screen.getByText("Principal")).toBeInTheDocument();
		expect(screen.getByText("Outros")).toBeInTheDocument();
	});
});
