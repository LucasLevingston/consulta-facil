import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@daily-co/daily-react", () => ({
	useDaily: vi.fn(),
}));

vi.mock("./VideoControls", () => ({
	VideoControls: ({ onEnd }: unknown) => (
		<button
			type="button"
			data-testid="video-controls"
			onClick={onEnd as () => void}
		>
			Controls
		</button>
	),
}));

vi.mock("./VideoTiles", () => ({
	VideoTiles: () => <div data-testid="video-tiles">Video Tiles</div>,
}));

import { useDaily } from "@daily-co/daily-react";
import { VideoRoomInner } from "./VideoRoomInner";

const mockUseDaily = vi.mocked(useDaily);

describe("VideoRoomInner", () => {
	it("renders video tiles and controls", () => {
		const mockDaily = { join: vi.fn().mockResolvedValue({}), destroy: vi.fn() };
		mockUseDaily.mockReturnValue(mockDaily as never);

		const { getByTestId } = render(<VideoRoomInner onEnd={() => {}} />);
		expect(getByTestId("video-tiles")).toBeInTheDocument();
		expect(getByTestId("video-controls")).toBeInTheDocument();
	});

	it("destroys the call object on unmount", () => {
		const mockDestroy = vi.fn();
		const mockDaily = {
			join: vi.fn().mockResolvedValue({}),
			destroy: mockDestroy,
		};
		mockUseDaily.mockReturnValue(mockDaily as never);

		const { unmount } = render(<VideoRoomInner onEnd={() => {}} />);
		unmount();
		expect(mockDestroy).toHaveBeenCalled();
	});

	it("renders container with proper styling classes", () => {
		const mockDaily = { join: vi.fn().mockResolvedValue({}), destroy: vi.fn() };
		mockUseDaily.mockReturnValue(mockDaily as never);

		const { container } = render(<VideoRoomInner onEnd={() => {}} />);
		const wrapper = container.firstChild;
		expect(wrapper).toHaveClass(
			"flex",
			"flex-col",
			"rounded-xl",
			"overflow-hidden",
			"border",
		);
	});

	it("passes onEnd callback to VideoControls", () => {
		const mockDaily = { join: vi.fn().mockResolvedValue({}), destroy: vi.fn() };
		mockUseDaily.mockReturnValue(mockDaily as never);
		const onEnd = vi.fn();

		const { getByTestId } = render(<VideoRoomInner onEnd={onEnd} />);
		const controls = getByTestId("video-controls");
		controls.click();
		expect(onEnd).toHaveBeenCalled();
	});

	it("safely handles undefined daily object", () => {
		mockUseDaily.mockReturnValue(undefined as never);

		const { getByTestId } = render(<VideoRoomInner onEnd={() => {}} />);
		expect(getByTestId("video-tiles")).toBeInTheDocument();
		expect(getByTestId("video-controls")).toBeInTheDocument();
	});

	it("entra na chamada ao montar", () => {
		const join = vi.fn().mockResolvedValue({});
		mockUseDaily.mockReturnValue({ join, destroy: vi.fn() } as never);

		render(<VideoRoomInner onEnd={() => {}} />);
		expect(join).toHaveBeenCalled();
	});
});
