import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("./use-notifications", () => ({
	useNotifications: vi.fn(),
}));
vi.mock("./use-unread-count", () => ({
	useUnreadCount: vi.fn(),
}));
vi.mock("./use-mark-all-as-read", () => ({
	useMarkAllAsRead: vi.fn(),
}));
vi.mock("./use-accept-invite", () => ({
	useAcceptInvite: vi.fn(),
}));
vi.mock("./use-decline-invite", () => ({
	useDeclineInvite: vi.fn(),
}));
vi.mock("sonner", () => ({
	toast: { success: vi.fn(), info: vi.fn(), error: vi.fn() },
}));

import { NotificationBell } from "./NotificationBell";
import { useAcceptInvite } from "./use-accept-invite";
import { useDeclineInvite } from "./use-decline-invite";
import { useMarkAllAsRead } from "./use-mark-all-as-read";
import { useNotifications } from "./use-notifications";
import { useUnreadCount } from "./use-unread-count";

function setup({ count = 0, notifications = [] } = {}) {
	vi.mocked(useUnreadCount).mockReturnValue({ data: count } as never);
	vi.mocked(useNotifications).mockReturnValue({ data: notifications } as never);
	vi.mocked(useMarkAllAsRead).mockReturnValue({ mutate: vi.fn() } as never);
	vi.mocked(useAcceptInvite).mockReturnValue({
		mutate: vi.fn(),
		isPending: false,
	} as never);
	vi.mocked(useDeclineInvite).mockReturnValue({
		mutate: vi.fn(),
		isPending: false,
	} as never);
}

describe("NotificationBell display", () => {
	it("renders bell button", () => {
		setup();
		render(<NotificationBell />);
		expect(screen.getByRole("button")).toBeInTheDocument();
	});

	it("hides badge when unreadCount = 0", () => {
		setup({ count: 0 });
		render(<NotificationBell />);
		expect(screen.queryByText("0")).not.toBeInTheDocument();
	});

	it("shows count badge when unreadCount > 0", async () => {
		setup({ count: 3 });
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(screen.getAllByText("3").length).toBeGreaterThan(0);
	});

	it("shows 9+ when unreadCount > 9", async () => {
		setup({ count: 15 });
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(screen.getByText("9+")).toBeInTheDocument();
	});

	it("opens popover on click", async () => {
		setup({ count: 0 });
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(screen.getByText("Notificações")).toBeInTheDocument();
	});
});

describe("NotificationBell interaction", () => {
	it("shows 'Nenhuma notificação' when empty", async () => {
		setup({ count: 0, notifications: [] });
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(screen.getByText("Tudo em dia!")).toBeInTheDocument();
	});

	it("shows 'Marcar todas como lidas' when there is a readable unread notification", async () => {
		const notifications = [
			{
				id: "n-1",
				title: "Consulta confirmada",
				message: "Sua consulta foi confirmada.",
				type: "APPOINTMENT_CONFIRMED",
				status: "PENDING",
				createdAt: new Date().toISOString(),
			},
		];
		setup({ count: 1, notifications });
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(screen.getByText("Marcar todas como lidas")).toBeInTheDocument();
	});

	it("hides 'Marcar todas como lidas' when only pending invites are unread", async () => {
		const notifications = [
			{
				id: "n-2",
				title: "Convite de clínica",
				message: "Você foi convidado.",
				type: "CLINIC_INVITE",
				status: "PENDING",
				createdAt: new Date().toISOString(),
			},
		];
		setup({ count: 1, notifications });
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(
			screen.queryByText("Marcar todas como lidas"),
		).not.toBeInTheDocument();
		expect(screen.getByText("Aceitar")).toBeInTheDocument();
	});

	it("renders notification items", async () => {
		const notifications = [
			{
				id: "n-1",
				title: "Consulta confirmada",
				message: "Sua consulta foi confirmada.",
				type: "APPOINTMENT_CONFIRMED",
				status: "PENDING",
				createdAt: new Date().toISOString(),
			},
		];
		setup({ count: 1, notifications });
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(screen.getByText("Consulta confirmada")).toBeInTheDocument();
	});

	it("renders clinic invite with accept/decline buttons", async () => {
		const notifications = [
			{
				id: "n-2",
				title: "Convite de clínica",
				message: "Você foi convidado.",
				type: "CLINIC_INVITE",
				status: "PENDING",
				createdAt: new Date().toISOString(),
			},
		];
		setup({ count: 1, notifications });
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(screen.getByText("Aceitar")).toBeInTheDocument();
		expect(screen.getByText("Recusar")).toBeInTheDocument();
	});
});

describe("NotificationBell erro de carregamento", () => {
	it("mostra erro de carregamento em vez de 'Tudo em dia!' quando a API falha", async () => {
		setup({ count: 0, notifications: [] });
		vi.mocked(useNotifications).mockReturnValue({
			data: undefined,
			isError: true,
		} as never);
		render(<NotificationBell />);
		await userEvent.click(screen.getByRole("button"));
		expect(
			screen.getByText("Não foi possível carregar as notificações."),
		).toBeInTheDocument();
		expect(screen.queryByText("Tudo em dia!")).not.toBeInTheDocument();
	});
});
