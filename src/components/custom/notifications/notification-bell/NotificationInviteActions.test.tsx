import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-accept-invite", () => ({
	useAcceptInvite: vi.fn(),
}));
vi.mock("./use-decline-invite", () => ({
	useDeclineInvite: vi.fn(),
}));
vi.mock("sonner", () => ({
	toast: { success: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

import { NotificationInviteActions } from "./NotificationInviteActions";
import { useAcceptInvite } from "./use-accept-invite";
import { useDeclineInvite } from "./use-decline-invite";

const mockAccept = vi.mocked(useAcceptInvite);
const mockDecline = vi.mocked(useDeclineInvite);

describe("NotificationInviteActions", () => {
	beforeEach(() => {
		mockAccept.mockReturnValue({ mutate: vi.fn(), isPending: false } as never);
		mockDecline.mockReturnValue({ mutate: vi.fn(), isPending: false } as never);
	});

	it("não renderiza nada quando o tipo não é um convite", () => {
		const { container } = render(
			<NotificationInviteActions
				notificationId="n-1"
				type="GENERAL"
				status="PENDING"
			/>,
		);
		expect(container.firstChild).toBeNull();
	});

	it("renderiza Aceitar e Recusar para um RECEPTIONIST_INVITE pendente", () => {
		render(
			<NotificationInviteActions
				notificationId="n-1"
				type="RECEPTIONIST_INVITE"
				status="PENDING"
			/>,
		);
		expect(screen.getByText("Aceitar")).toBeInTheDocument();
		expect(screen.getByText("Recusar")).toBeInTheDocument();
	});

	it("não renderiza ações para um tipo de notificação que não é convite", () => {
		const { container } = render(
			<NotificationInviteActions
				notificationId="n-1"
				type="NEW_MESSAGE"
				status="PENDING"
			/>,
		);
		expect(container.firstChild).toBeNull();
	});

	it("renderiza os botões Aceitar e Recusar quando pendente", () => {
		render(
			<NotificationInviteActions
				notificationId="n-1"
				type="CLINIC_INVITE"
				status="PENDING"
			/>,
		);
		expect(screen.getByText("Aceitar")).toBeInTheDocument();
		expect(screen.getByText("Recusar")).toBeInTheDocument();
	});

	it("chama accept.mutate com o id da notificação ao clicar em Aceitar", async () => {
		const mutate = vi.fn();
		mockAccept.mockReturnValue({ mutate, isPending: false } as never);
		render(
			<NotificationInviteActions
				notificationId="n-1"
				type="CLINIC_INVITE"
				status="PENDING"
			/>,
		);
		await userEvent.click(screen.getByText("Aceitar"));
		expect(mutate).toHaveBeenCalledWith("n-1", expect.any(Object));
	});

	it("chama decline.mutate com o id da notificação ao clicar em Recusar", async () => {
		const mutate = vi.fn();
		mockDecline.mockReturnValue({ mutate, isPending: false } as never);
		render(
			<NotificationInviteActions
				notificationId="n-1"
				type="CLINIC_INVITE"
				status="PENDING"
			/>,
		);
		await userEvent.click(screen.getByText("Recusar"));
		expect(mutate).toHaveBeenCalledWith("n-1", expect.any(Object));
	});

	it("desabilita os botões enquanto accept ou decline estão pendentes", () => {
		mockAccept.mockReturnValue({ mutate: vi.fn(), isPending: true } as never);
		render(
			<NotificationInviteActions
				notificationId="n-1"
				type="CLINIC_INVITE"
				status="PENDING"
			/>,
		);
		expect(screen.getByText("Aceitar").closest("button")).toBeDisabled();
		expect(screen.getByText("Recusar").closest("button")).toBeDisabled();
	});

	it("exibe 'Convite aceito' quando o status é ACCEPTED", () => {
		render(
			<NotificationInviteActions
				notificationId="n-1"
				type="CLINIC_INVITE"
				status="ACCEPTED"
			/>,
		);
		expect(screen.getByText("Convite aceito")).toBeInTheDocument();
	});

	it("exibe 'Convite recusado' quando o status é DECLINED", () => {
		render(
			<NotificationInviteActions
				notificationId="n-1"
				type="CLINIC_INVITE"
				status="DECLINED"
			/>,
		);
		expect(screen.getByText("Convite recusado")).toBeInTheDocument();
	});
});
