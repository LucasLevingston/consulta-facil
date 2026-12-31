import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/video-room", () => ({
	VideoRoom: () => <div data-testid="video-room" />,
}));

import { AppointmentVideoPanel } from "./AppointmentVideoPanel";

const props = {
	failed: false,
	retrying: false,
	onRetry: vi.fn(),
	isProfessional: false,
	onEnd: vi.fn(),
};
const room = {
	roomUrl: "https://demo.daily.co/a-1",
	token: "t",
	expiresAt: "2026-12-28T12:00:00Z",
};

describe("AppointmentVideoPanel", () => {
	it("avisa que está conectando enquanto não há sala", () => {
		render(<AppointmentVideoPanel {...props} room={undefined} />);
		expect(screen.getByRole("status")).toHaveTextContent("Conectando");
	});

	it("abre a sala quando há endereço", () => {
		render(<AppointmentVideoPanel {...props} room={room} />);
		expect(screen.getByTestId("video-room")).toBeInTheDocument();
	});

	it("não abre a sala quando não há endereço", () => {
		render(
			<AppointmentVideoPanel {...props} room={{ ...room, roomUrl: "" }} />,
		);
		expect(screen.queryByTestId("video-room")).not.toBeInTheDocument();
	});

	it("avisa a falha e oferece tentar de novo", () => {
		const onRetry = vi.fn();
		render(
			<AppointmentVideoPanel
				{...props}
				room={undefined}
				failed
				onRetry={onRetry}
			/>,
		);
		expect(screen.getByRole("status")).toHaveTextContent("indisponível");
		fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
		expect(onRetry).toHaveBeenCalledTimes(1);
	});

	it("mostra que está conectando enquanto tenta de novo", () => {
		render(
			<AppointmentVideoPanel {...props} room={undefined} failed retrying />,
		);
		expect(screen.getByRole("status")).toHaveTextContent("Conectando");
		expect(
			screen.queryByRole("button", { name: "Tentar novamente" }),
		).not.toBeInTheDocument();
	});
});
