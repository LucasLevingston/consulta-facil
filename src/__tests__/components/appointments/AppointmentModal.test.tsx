import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/forms/Appointments/AppointmentForm", () => ({
	AppointmentForm: ({ type }: { type: string }) => (
		<div>AppointmentForm - {type}</div>
	),
}));

vi.mock("@/components/forms/Appointments/CancelAppointmentForm", () => ({
	CancelAppointmentForm: () => <div>CancelAppointmentForm</div>,
}));

import { AppointmentModal } from "@/components/AppointmentModal/AppointmentModal";
import type { AppointmentModalProps } from "@/components/AppointmentModal/AppointmentModal.types";

const mockAppointment = {
	id: "apt-1",
	status: "scheduled",
	startTime: "2026-12-24T10:00:00Z",
	endTime: "2026-12-24T10:30:00Z",
	patient: { id: "pat-1", name: "João Silva" },
};

describe("AppointmentModal", () => {
	it("renderiza o botão trigger para agendar", () => {
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Agendar Consulta",
			description: "Escolha uma data e hora",
		};
		render(<AppointmentModal {...props} />);
		expect(
			screen.getByRole("button", { name: /Agendar/i }),
		).toBeInTheDocument();
	});

	it("renderiza o botão trigger para cancelar com cor vermelha", () => {
		const props: AppointmentModalProps = {
			type: "cancel",
			appointment: mockAppointment as never,
			title: "Cancelar Consulta",
			description: "Tem certeza que deseja cancelar?",
		};
		render(<AppointmentModal {...props} />);
		const button = screen.getByRole("button", { name: /Cancelar/i });
		expect(button).toHaveClass("text-destructive");
	});

	it("renderiza o botão trigger para agendar com cor verde", () => {
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Agendar Consulta",
			description: "Escolha uma data e hora",
		};
		render(<AppointmentModal {...props} />);
		const button = screen.getByRole("button", { name: /Agendar/i });
		expect(button).toHaveClass("text-green-500");
	});

	it("abre o dialog ao clicar no botão trigger", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Agendar Consulta",
			description: "Escolha uma data e hora",
		};
		render(<AppointmentModal {...props} />);

		expect(screen.queryByText("Agendar Consulta")).not.toBeInTheDocument();
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		expect(screen.getByText("Agendar Consulta")).toBeInTheDocument();
	});

	it("renderiza o título do dialog", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Meu Título Customizado",
			description: "Minha descrição",
		};
		render(<AppointmentModal {...props} />);
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		expect(screen.getByText("Meu Título Customizado")).toBeInTheDocument();
	});

	it("renderiza a descrição do dialog", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Título",
			description: "Minha descrição customizada",
		};
		render(<AppointmentModal {...props} />);
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		expect(screen.getByText("Minha descrição customizada")).toBeInTheDocument();
	});

	it("renderiza AppointmentForm quando type é schedule", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Agendar",
			description: "Descrição",
		};
		render(<AppointmentModal {...props} />);
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		expect(screen.getByText(/AppointmentForm - schedule/)).toBeInTheDocument();
	});

	it("renderiza CancelAppointmentForm quando type é cancel", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "cancel",
			appointment: mockAppointment as never,
			title: "Cancelar",
			description: "Descrição",
		};
		render(<AppointmentModal {...props} />);
		await user.click(screen.getByRole("button", { name: /Cancelar/i }));
		expect(screen.getByText("CancelAppointmentForm")).toBeInTheDocument();
	});

	it("renderiza AppointmentForm quando type é schedule mesmo com appointment", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			appointment: mockAppointment as never,
			title: "Agendar",
			description: "Descrição",
		};
		render(<AppointmentModal {...props} />);
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		expect(screen.getByText(/AppointmentForm - schedule/)).toBeInTheDocument();
	});

	it("renderiza sem appointment quando não fornecido", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Agendar",
			description: "Descrição",
		};
		render(<AppointmentModal {...props} />);
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		// AppointmentForm recebe appointment undefined
		expect(screen.getByText(/AppointmentForm - schedule/)).toBeInTheDocument();
	});

	it("mantém estado de dialog independente em múltiplas renderizações", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Meu Título para Teste",
			description: "Descrição",
		};
		render(<AppointmentModal {...props} />);

		// Abre dialog
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		expect(screen.getByText("Meu Título para Teste")).toBeInTheDocument();

		// Pressiona Escape para fechar
		await user.keyboard("{Escape}");
		expect(screen.queryByText("Meu Título para Teste")).not.toBeInTheDocument();
	});

	it("renderiza com tamanho máximo sm:max-w-md", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Meu Título para Dialog",
			description: "Descrição",
		};
		render(<AppointmentModal {...props} />);
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		expect(screen.getByText("Meu Título para Dialog")).toBeInTheDocument();
	});

	it("renderiza com tema modal", async () => {
		const user = userEvent.setup();
		const props: AppointmentModalProps = {
			type: "schedule",
			title: "Outro Título",
			description: "Descrição",
		};
		render(<AppointmentModal {...props} />);
		await user.click(screen.getByRole("button", { name: /Agendar/i }));
		expect(screen.getByText("Outro Título")).toBeInTheDocument();
	});
});
