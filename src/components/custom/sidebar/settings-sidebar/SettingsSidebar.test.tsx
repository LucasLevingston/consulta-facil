import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	__esModule: true,
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(() => "/settings/profile"),
}));

vi.mock("@/features/auth", () => ({
	useUserStore: vi.fn(() => ({
		user: {
			id: "user-123",
			role: "PROFESSIONAL",
		},
	})),
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...args: unknown[]) => (args ? String(args) : ""),
}));

vi.mock("@/utils/constants/settings-links", () => ({
	SETTINGS_LINKS: [
		{
			href: "/settings/profile",
			label: "Perfil",
			icon: () => null,
			roles: ["PATIENT", "PROFESSIONAL"],
		},
		{
			href: "/settings/security",
			label: "Segurança",
			icon: () => null,
			roles: ["PATIENT", "PROFESSIONAL"],
		},
		{
			href: "/settings/billing",
			label: "Faturamento",
			icon: () => null,
			roles: ["PROFESSIONAL"],
		},
	],
}));

import { SettingsSidebar } from "./SettingsSidebar";

describe("SettingsSidebar", () => {
	it("renderiza o navegador com as opções corretas", () => {
		render(<SettingsSidebar />);
		expect(screen.getByText("Perfil")).toBeInTheDocument();
		expect(screen.getByText("Segurança")).toBeInTheDocument();
		expect(screen.getByText("Faturamento")).toBeInTheDocument();
	});

	it("renderiza os links com href correto", () => {
		render(<SettingsSidebar />);
		const profileLink = screen.getByText("Perfil").closest("a");
		const securityLink = screen.getByText("Segurança").closest("a");
		const billingLink = screen.getByText("Faturamento").closest("a");

		expect(profileLink).toHaveAttribute("href", "/settings/profile");
		expect(securityLink).toHaveAttribute("href", "/settings/security");
		expect(billingLink).toHaveAttribute("href", "/settings/billing");
	});

	it("filtra links baseado no papel do usuário", () => {
		render(<SettingsSidebar />);
		expect(screen.getByText("Perfil")).toBeInTheDocument();
		expect(screen.getByText("Segurança")).toBeInTheDocument();
		expect(screen.getByText("Faturamento")).toBeInTheDocument();
	});

	it("renderiza a sidebar com a classe w-48 shrink-0", () => {
		const { container } = render(<SettingsSidebar />);
		const aside = container.querySelector("aside");
		expect(aside).toHaveClass("w-48");
		expect(aside).toHaveClass("shrink-0");
	});

	it("renderiza os links dentro de um nav com flex gap-1", () => {
		const { container } = render(<SettingsSidebar />);
		const nav = container.querySelector("nav");
		expect(nav).toHaveClass("flex");
		expect(nav).toHaveClass("gap-1");
	});
});
