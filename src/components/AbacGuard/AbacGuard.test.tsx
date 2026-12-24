import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockCan = vi.hoisted(() => vi.fn());
const mockUsePermission = vi.hoisted(() => vi.fn());

vi.mock("@/components/auth/hooks", () => ({
	usePermission: mockUsePermission,
}));

import { AbacGuard } from "./AbacGuard";

describe("AbacGuard", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renderiza children quando permissão é concedida", () => {
		mockCan.mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can: mockCan });

		render(
			<AbacGuard permission="read_profile">
				<div>Conteúdo Protegido</div>
			</AbacGuard>,
		);

		expect(screen.getByText("Conteúdo Protegido")).toBeInTheDocument();
	});

	it("não renderiza children quando permissão é negada", () => {
		mockCan.mockReturnValue(false);
		mockUsePermission.mockReturnValue({ can: mockCan });

		render(
			<AbacGuard permission="read_profile">
				<div>Conteúdo Protegido</div>
			</AbacGuard>,
		);

		expect(screen.queryByText("Conteúdo Protegido")).not.toBeInTheDocument();
	});

	it("renderiza fallback quando permissão é negada e fallback é fornecido", () => {
		mockCan.mockReturnValue(false);
		mockUsePermission.mockReturnValue({ can: mockCan });

		render(
			<AbacGuard permission="read_profile" fallback={<div>Acesso Negado</div>}>
				<div>Conteúdo Protegido</div>
			</AbacGuard>,
		);

		expect(screen.getByText("Acesso Negado")).toBeInTheDocument();
		expect(screen.queryByText("Conteúdo Protegido")).not.toBeInTheDocument();
	});

	it("renderiza null quando permissão é negada e sem fallback", () => {
		mockCan.mockReturnValue(false);
		mockUsePermission.mockReturnValue({ can: mockCan });

		const { container } = render(
			<AbacGuard permission="read_profile">
				<div>Conteúdo Protegido</div>
			</AbacGuard>,
		);

		expect(container.firstChild).toBeNull();
	});

	it("passa attrs para função can quando fornecido", () => {
		mockCan.mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can: mockCan });

		const attrs = { userId: "123", role: "admin" };

		render(
			<AbacGuard permission="edit_profile" attrs={attrs}>
				<div>Editar Perfil</div>
			</AbacGuard>,
		);

		expect(mockCan).toHaveBeenCalledWith("edit_profile", attrs);
	});

	it("chama can com undefined para attrs quando não fornecido", () => {
		mockCan.mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can: mockCan });

		render(
			<AbacGuard permission="read_profile">
				<div>Conteúdo</div>
			</AbacGuard>,
		);

		expect(mockCan).toHaveBeenCalledWith("read_profile", undefined);
	});

	it("renderiza múltiplos elementos filhos quando permissão é concedida", () => {
		mockCan.mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can: mockCan });

		render(
			<AbacGuard permission="read_data">
				<div>Elemento 1</div>
				<div>Elemento 2</div>
			</AbacGuard>,
		);

		expect(screen.getByText("Elemento 1")).toBeInTheDocument();
		expect(screen.getByText("Elemento 2")).toBeInTheDocument();
	});

	it("renderiza children com diferentes tipos de permissões", () => {
		mockCan.mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can: mockCan });

		render(
			<AbacGuard permission="admin_access">
				<button type="button">Admin Button</button>
			</AbacGuard>,
		);

		expect(
			screen.getByRole("button", { name: /Admin Button/i }),
		).toBeInTheDocument();
	});
});
