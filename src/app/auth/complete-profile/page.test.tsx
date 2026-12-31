import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockPush = vi.hoisted(() => vi.fn());
const mockAuth = vi.hoisted(() => ({ isAuthenticated: true }));
const mockUser = vi.hoisted(() => ({
	user: null as null | {
		id: string;
		email: string;
		name?: string;
		cpf?: string;
	},
	isLoading: false,
}));

vi.mock("next/navigation", () => ({
	useRouter: () => ({ push: mockPush }),
}));

vi.mock("@/features/auth", () => ({
	useAuthStore: () => mockAuth,
	useUserStore: () => mockUser,
}));

vi.mock("@/components/custom/loading", () => ({
	Loading: () => <div data-testid="loading">Carregando</div>,
}));

vi.mock("@/components/logo", () => ({
	Logo: () => <div data-testid="logo" />,
}));

const mockFormProps = vi.hoisted(() => vi.fn());
vi.mock("@/components/forms/PatientDetails/PatientDetailsForm", () => ({
	default: (props: unknown) => {
		mockFormProps(props);
		return <div data-testid="patient-form" />;
	},
}));

import CompleteProfilePage from "./page";

describe("CompleteProfilePage", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockAuth.isAuthenticated = true;
		mockUser.user = null;
		mockUser.isLoading = false;
	});

	it("manda para o login quando não está autenticado", async () => {
		mockAuth.isAuthenticated = false;
		mockUser.user = { id: "u-1", email: "a@b.co" };

		render(<CompleteProfilePage />);

		await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/auth/login"));
		expect(screen.queryByTestId("patient-form")).not.toBeInTheDocument();
	});

	it("mostra carregamento enquanto o usuário ainda não chegou", () => {
		mockUser.isLoading = true;
		render(<CompleteProfilePage />);

		expect(screen.getByTestId("loading")).toBeInTheDocument();
		expect(screen.queryByTestId("patient-form")).not.toBeInTheDocument();
	});

	it("não redireciona um usuário autenticado", () => {
		mockUser.user = { id: "u-1", email: "a@b.co" };

		render(<CompleteProfilePage />);

		expect(mockPush).not.toHaveBeenCalled();
	});

	it("entrega id, e-mail e dados vazios ao formulário quando o perfil não tem nome nem CPF", () => {
		mockUser.user = { id: "u-9", email: "lucas@exemplo.test" };

		render(<CompleteProfilePage />);

		expect(screen.getByText("Complete seu cadastro")).toBeInTheDocument();
		expect(mockFormProps).toHaveBeenCalledWith(
			expect.objectContaining({
				userId: "u-9",
				userEmail: "lucas@exemplo.test",
				type: "create",
				defaultData: { name: "", cpf: "" },
			}),
		);
	});

	it("preenche nome e CPF já conhecidos do usuário", () => {
		mockUser.user = {
			id: "u-2",
			email: "x@y.test",
			name: "Ana",
			cpf: "123.456.789-00",
		};

		render(<CompleteProfilePage />);

		expect(mockFormProps).toHaveBeenCalledWith(
			expect.objectContaining({
				defaultData: { name: "Ana", cpf: "123.456.789-00" },
			}),
		);
	});
});
