import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockRegister = vi.fn();
const mockUser = { user: { role: "RECEPTIONIST" } as { role: string } };

vi.mock("@/features/auth", () => ({
	useUserStore: () => mockUser,
}));
vi.mock("./use-register-walk-in", () => ({
	useRegisterWalkIn: () => ({ mutateAsync: mockRegister, isPending: false }),
}));
vi.mock("./use-own-professional", () => ({
	useOwnProfessional: () => ({ data: { id: "pro-own", name: "Dra. Própria" } }),
}));
vi.mock("./use-professional-search", () => ({
	useProfessionalSearch: () => ({
		data: [{ id: "pro-1", name: "Dra. Fictícia", specialty: "Clínica" }],
	}),
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

import { WalkInForm } from "./WalkInForm";

function renderForm(ui: ReactNode = <WalkInForm />) {
	return render(ui);
}

describe("WalkInForm", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUser.user = { role: "RECEPTIONIST" };
		mockRegister.mockResolvedValue({
			id: "a-1",
			patientName: "Paciente Fictício",
		});
	});

	it("não envia sem nome, CPF e profissional", async () => {
		renderForm();
		await userEvent.click(
			screen.getByRole("button", { name: "Registrar atendimento" }),
		);
		expect(mockRegister).not.toHaveBeenCalled();
		expect(
			screen.getByRole("button", { name: "Registrar atendimento" }),
		).toBeDisabled();
	});

	it("marca identityVerified como falso por padrão", () => {
		renderForm();
		expect(
			screen.getByRole("checkbox", { name: /Conferi o documento/ }),
		).not.toBeChecked();
	});

	it("envia o atendimento com CPF só em dígitos e a identidade conferida", async () => {
		renderForm();
		await userEvent.type(
			screen.getByLabelText(/Nome do paciente/),
			"Paciente Fictício",
		);
		await userEvent.type(screen.getByLabelText(/CPF/), "529.982.247-25");
		await userEvent.selectOptions(
			screen.getByRole("combobox", { name: "Profissional" }),
			"pro-1",
		);
		await userEvent.selectOptions(screen.getByLabelText(/Pagamento/), "FREE");
		await userEvent.click(
			screen.getByRole("checkbox", { name: /Conferi o documento/ }),
		);
		await userEvent.click(
			screen.getByRole("button", { name: "Registrar atendimento" }),
		);

		await waitFor(() => expect(mockRegister).toHaveBeenCalledTimes(1));
		const payload = mockRegister.mock.calls[0][0];
		expect(payload).toMatchObject({
			patientName: "Paciente Fictício",
			patientCpf: "52998224725",
			identityVerified: true,
			professionalId: "pro-1",
			paymentStatus: "FREE",
		});
		expect(payload.paymentAmount).toBeUndefined();
	});

	it("limpa o profissional escolhido ao trocar a busca, e não envia com a seleção invisível", async () => {
		renderForm();
		await userEvent.selectOptions(
			screen.getByRole("combobox", { name: "Profissional" }),
			"pro-1",
		);
		expect(
			screen.getByRole("button", { name: "Registrar atendimento" }),
		).toBeEnabled();

		await userEvent.type(
			screen.getByLabelText("Buscar profissional pelo nome"),
			"x",
		);

		expect(screen.getByRole("combobox", { name: "Profissional" })).toHaveValue(
			"",
		);
		expect(
			screen.getByRole("button", { name: "Registrar atendimento" }),
		).toBeDisabled();
	});

	it("usa o próprio perfil quando o usuário é profissional", async () => {
		mockUser.user = { role: "PROFESSIONAL" };
		renderForm();
		expect(screen.getByText("Dra. Própria")).toBeInTheDocument();
		expect(
			screen.queryByRole("combobox", { name: "Profissional" }),
		).not.toBeInTheDocument();
	});
});
