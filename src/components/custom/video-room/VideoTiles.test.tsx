import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@daily-co/daily-react", () => ({
	useLocalSessionId: vi.fn(),
	useParticipantIds: vi.fn(),
	DailyAudio: () => <span data-testid="daily-audio" />,
	DailyVideo: ({ sessionId }: { sessionId: string }) => (
		<video data-session={sessionId}>
			<track kind="captions" />
		</video>
	),
}));

import { useLocalSessionId, useParticipantIds } from "@daily-co/daily-react";
import { VideoTiles } from "./VideoTiles";

const mockUseLocalSessionId = vi.mocked(useLocalSessionId);
const mockUseParticipantIds = vi.mocked(useParticipantIds);

describe("VideoTiles", () => {
	it("renders waiting message when no remote participants", () => {
		mockUseLocalSessionId.mockReturnValue("local-id");
		mockUseParticipantIds.mockReturnValue([]);

		render(<VideoTiles />);
		expect(
			screen.getByText("Aguardando o outro participante entrar..."),
		).toBeInTheDocument();
	});

	it("renders video tile for local participant", () => {
		mockUseLocalSessionId.mockReturnValue("local-id");
		mockUseParticipantIds.mockReturnValue([]);

		const { container } = render(<VideoTiles />);
		const videos = container.querySelectorAll("video");
		expect(videos.length).toBeGreaterThanOrEqual(1);
	});

	it("renders video tiles for local and remote participants", () => {
		mockUseLocalSessionId.mockReturnValue("local-id");
		mockUseParticipantIds.mockReturnValue(["remote-id-1", "remote-id-2"]);

		const { container } = render(<VideoTiles />);
		const tiles = container.querySelectorAll(
			".relative.rounded-lg.overflow-hidden",
		);
		expect(tiles.length).toBeGreaterThanOrEqual(2);
	});

	it("displays 'Você' label for local participant", () => {
		mockUseLocalSessionId.mockReturnValue("local-id");
		mockUseParticipantIds.mockReturnValue(["remote-id"]);

		render(<VideoTiles />);
		expect(screen.getByText("Você")).toBeInTheDocument();
	});

	it("renders video element for local participant", () => {
		mockUseLocalSessionId.mockReturnValue("local-id");
		mockUseParticipantIds.mockReturnValue([]);

		const { container } = render(<VideoTiles />);
		const videos = container.querySelectorAll("video");
		expect(videos.length).toBeGreaterThan(0);
	});

	it("renders grid layout container", () => {
		mockUseLocalSessionId.mockReturnValue("local-id");
		mockUseParticipantIds.mockReturnValue(["remote-id"]);

		const { container } = render(<VideoTiles />);
		const grid = container.querySelector(".flex-1.grid.gap-2");
		expect(grid).toBeInTheDocument();
	});

	it("liga cada vídeo ao participante e toca o áudio remoto", () => {
		mockUseLocalSessionId.mockReturnValue("local-id");
		mockUseParticipantIds.mockReturnValue(["remote-id"]);

		const { container } = render(<VideoTiles />);
		expect(
			container.querySelector('video[data-session="remote-id"]'),
		).toBeInTheDocument();
		expect(screen.getByTestId("daily-audio")).toBeInTheDocument();
	});
});
