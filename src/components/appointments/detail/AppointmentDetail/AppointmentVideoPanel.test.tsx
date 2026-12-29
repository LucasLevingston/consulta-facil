import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/video-room", () => ({
	VideoRoom: () => <div data-testid="video-room" />,
}));

import { AppointmentVideoPanel } from "./AppointmentVideoPanel";

const props = { failed: false, isProfessional: false, onEnd: vi.fn() };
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

	it("avisa quando a sala vem sem endereço", () => {
		render(
			<AppointmentVideoPanel {...props} room={{ ...room, roomUrl: "" }} />,
		);
		expect(screen.getByRole("status")).toHaveTextContent("indisponível");
	});

	it("avisa quando a consulta à sala falha", () => {
		render(<AppointmentVideoPanel {...props} room={undefined} failed />);
		expect(screen.getByRole("status")).toHaveTextContent("indisponível");
	});
});
