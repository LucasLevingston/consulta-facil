import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./NotificationInviteActions", () => ({
	NotificationInviteActions: () => null,
}));

vi.mock("@/utils/constants/notification-icon", () => ({
	NOTIFICATION_ICON: {
		GENERAL: {
			icon: () => null,
			color: "text-blue-600",
			bg: "bg-blue-100",
		},
		APPOINTMENT_INVITE: {
			icon: () => null,
			color: "text-primary",
			bg: "bg-primary/10",
		},
	},
}));

import type { NotificationItemProps } from "./NotificationBell.types";
import { NotificationItem } from "./NotificationItem";

describe("NotificationItem", () => {
	it("renders notification title", () => {
		const notification: NotificationItemProps["notification"] = {
			id: "n-1",
			type: "GENERAL",
			status: "PENDING",
			title: "Nova mensagem",
			message: "Você recebeu uma nova mensagem",
			createdAt: new Date().toISOString(),
		};
		render(<NotificationItem notification={notification} />);
		expect(screen.getByText("Nova mensagem")).toBeInTheDocument();
	});

	it("renders notification message", () => {
		const notification: NotificationItemProps["notification"] = {
			id: "n-1",
			type: "GENERAL",
			status: "PENDING",
			title: "Nova mensagem",
			message: "Você recebeu uma nova mensagem",
			createdAt: new Date().toISOString(),
		};
		render(<NotificationItem notification={notification} />);
		expect(
			screen.getByText("Você recebeu uma nova mensagem"),
		).toBeInTheDocument();
	});

	it("renders timeAgo 'agora' for very recent createdAt", () => {
		const notification: NotificationItemProps["notification"] = {
			id: "n-1",
			type: "GENERAL",
			status: "PENDING",
			title: "Nova mensagem",
			message: "Você recebeu uma nova mensagem",
			createdAt: new Date().toISOString(),
		};
		render(<NotificationItem notification={notification} />);
		expect(screen.getByText("agora")).toBeInTheDocument();
	});

	it("shows dot indicator when status is PENDING", () => {
		const notification: NotificationItemProps["notification"] = {
			id: "n-1",
			type: "GENERAL",
			status: "PENDING",
			title: "Nova mensagem",
			message: "Você recebeu uma nova mensagem",
			createdAt: new Date().toISOString(),
		};
		const { container } = render(
			<NotificationItem notification={notification} />,
		);
		const dotIndicator = container.querySelector(
			".h-2.w-2.shrink-0.rounded-full.bg-primary",
		);
		expect(dotIndicator).toBeInTheDocument();
	});

	it("does not show dot when status is READ", () => {
		const notification: NotificationItemProps["notification"] = {
			id: "n-1",
			type: "GENERAL",
			status: "READ",
			title: "Nova mensagem",
			message: "Você recebeu uma nova mensagem",
			createdAt: new Date().toISOString(),
		};
		const { container } = render(
			<NotificationItem notification={notification} />,
		);
		const dotIndicator = container.querySelector(
			".h-2.w-2.shrink-0.rounded-full.bg-primary",
		);
		expect(dotIndicator).not.toBeInTheDocument();
	});
});
