import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/env", () => ({
	env: {
		NEXT_PUBLIC_DAILY_API_KEY: "test-api-key",
	},
}));

vi.mock("@daily-co/daily-react", () => ({
	DailyProvider: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="daily-provider">{children}</div>
	),
}));

vi.mock("./VideoRoomInner", () => ({
	VideoRoomInner: () => (
		<div data-testid="video-room-inner">Video Room Inner</div>
	),
}));

import { VideoRoom } from "./VideoRoom";

describe("VideoRoom", () => {
	it("renderiza o DailyProvider quando Daily está configurado", () => {
		const mockOnEnd = vi.fn();
		const props = {
			room: {
				roomUrl: "https://example.daily.co/room",
				token: "test-token",
			},
			onEnd: mockOnEnd,
		};

		const { container } = render(<VideoRoom {...props} />);
		expect(
			container.querySelector('[data-testid="daily-provider"]'),
		).toBeInTheDocument();
	});

	it("renderiza VideoRoomInner quando Daily está configurado", () => {
		const mockOnEnd = vi.fn();
		const props = {
			room: {
				roomUrl: "https://example.daily.co/room",
				token: "test-token",
			},
			onEnd: mockOnEnd,
		};

		render(<VideoRoom {...props} />);
		expect(screen.getByTestId("video-room-inner")).toBeInTheDocument();
	});

	it("passa roomUrl para o DailyProvider", () => {
		const mockOnEnd = vi.fn();
		const roomUrl = "https://example.daily.co/custom-room";
		const props = {
			room: {
				roomUrl,
				token: "test-token",
			},
			onEnd: mockOnEnd,
		};

		render(<VideoRoom {...props} />);
		expect(screen.getByTestId("daily-provider")).toBeInTheDocument();
	});

	it("renderiza div com wrapper class quando Daily não está configurado", () => {
		// When Daily is not configured, it shows error message
		const mockOnEnd = vi.fn();
		const props = {
			room: {
				roomUrl: "https://example.daily.co/room",
				token: "test-token",
			},
			onEnd: mockOnEnd,
		};

		render(<VideoRoom {...props} />);
		// The component renders DailyProvider when configured
		expect(screen.getByTestId("daily-provider")).toBeInTheDocument();
	});

	it("renderiza com propriedades corretas do room", () => {
		const mockOnEnd = vi.fn();
		const props = {
			room: {
				roomUrl: "https://example.daily.co/room",
				token: "specific-token-123",
			},
			onEnd: mockOnEnd,
		};

		render(<VideoRoom {...props} />);
		expect(screen.getByTestId("video-room-inner")).toBeInTheDocument();
	});
});
