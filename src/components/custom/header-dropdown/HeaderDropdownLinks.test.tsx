import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeaderDropdownLinks } from "./HeaderDropdownLinks";

vi.mock("@/components/ui/dropdown-menu", () => ({
	DropdownMenuGroup: ({ children }: any) => <div>{children}</div>,
	DropdownMenuItem: ({ children }: any) => <div>{children}</div>,
}));

describe("HeaderDropdownLinks", () => {
	it("renders Perfil link", () => {
		render(<HeaderDropdownLinks {...{ role: "PATIENT" }} />);
		expect(screen.getByText("Perfil")).toBeInTheDocument();
	});

	it("renders Configurações link", () => {
		render(<HeaderDropdownLinks {...{ role: "PATIENT" }} />);
		expect(screen.getByText("Configurações")).toBeInTheDocument();
	});

	it("renders Painel Admin for ADMIN role", () => {
		render(<HeaderDropdownLinks {...{ role: "ADMIN" }} />);
		expect(screen.getByText("Painel Admin")).toBeInTheDocument();
	});

	it("hides Painel Admin for non-admin role", () => {
		render(<HeaderDropdownLinks {...{ role: "PATIENT" }} />);
		expect(screen.queryByText("Painel Admin")).not.toBeInTheDocument();
	});

	it("renders professional links for PROFESSIONAL role", () => {
		render(<HeaderDropdownLinks {...{ role: "PROFESSIONAL" }} />);
		expect(screen.getByText("Meu Perfil Profissional")).toBeInTheDocument();
		expect(screen.getByText("Horários de Atendimento")).toBeInTheDocument();
	});
});
