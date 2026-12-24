import { useDaily } from "@daily-co/daily-react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { VideoControls } from "./VideoControls";

vi.mock("@daily-co/daily-react", () => ({
	useDaily: vi.fn(),
}));

vi.mock("lucide-react", () => ({
	Mic: () => <span data-testid="mic-icon">🎤</span>,
	MicOff: () => <span data-testid="mic-off-icon">🔇</span>,
	Phone: () => <span data-testid="phone-icon">☎</span>,
	Video: () => <span data-testid="video-icon">📹</span>,
	VideoOff: () => <span data-testid="video-off-icon">🚫</span>,
}));

vi.mock("@/components/custom/custom-button", () => ({
	CustomButton: ({
		children,
		className: _className,
		onClick,
		size: _size,
		variant: _variant,
	}: {
		children: React.ReactNode;
		className?: string;
		onClick?: () => void;
		size?: string;
		variant?: string;
	}) => (
		<button type="button" onClick={onClick}>
			{children}
		</button>
	),
}));

describe("VideoControls", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders microphone control button", () => {
		vi.mocked(useDaily).mockReturnValue({
			setLocalAudio: vi.fn(),
		} as unknown as ReturnType<typeof useDaily>);

		render(<VideoControls onEnd={vi.fn()} />);
		expect(
			screen.getByRole("button", { name: /Silenciar/ }),
		).toBeInTheDocument();
	});

	it("renders camera control button", () => {
		vi.mocked(useDaily).mockReturnValue({
			setLocalAudio: vi.fn(),
			setLocalVideo: vi.fn(),
		} as unknown as ReturnType<typeof useDaily>);

		render(<VideoControls onEnd={vi.fn()} />);
		expect(
			screen.getByRole("button", { name: /Desligar câmera/ }),
		).toBeInTheDocument();
	});

	it("renders end call button", () => {
		vi.mocked(useDaily).mockReturnValue({
			setLocalAudio: vi.fn(),
		} as unknown as ReturnType<typeof useDaily>);

		render(<VideoControls onEnd={vi.fn()} />);
		expect(
			screen.getByRole("button", { name: /Encerrar consulta/ }),
		).toBeInTheDocument();
	});

	it("calls onEnd when end call button is clicked", async () => {
		const mockOnEnd = vi.fn();
		vi.mocked(useDaily).mockReturnValue({
			setLocalAudio: vi.fn(),
			setLocalVideo: vi.fn(),
		} as unknown as ReturnType<typeof useDaily>);

		render(<VideoControls onEnd={mockOnEnd} />);
		const endButton = screen.getByRole("button", { name: /Encerrar consulta/ });
		await userEvent.click(endButton);
		expect(mockOnEnd).toHaveBeenCalled();
	});

	it("toggles microphone when mic button is clicked", async () => {
		const mockSetLocalAudio = vi.fn();
		vi.mocked(useDaily).mockReturnValue({
			setLocalAudio: mockSetLocalAudio,
			setLocalVideo: vi.fn(),
		} as unknown as ReturnType<typeof useDaily>);

		render(<VideoControls onEnd={vi.fn()} />);
		const micButton = screen.getByRole("button", { name: /Silenciar/ });
		await userEvent.click(micButton);
		expect(mockSetLocalAudio).toHaveBeenCalled();
	});

	it("toggles camera when camera button is clicked", async () => {
		const mockSetLocalVideo = vi.fn();
		vi.mocked(useDaily).mockReturnValue({
			setLocalAudio: vi.fn(),
			setLocalVideo: mockSetLocalVideo,
		} as unknown as ReturnType<typeof useDaily>);

		render(<VideoControls onEnd={vi.fn()} />);
		const camButton = screen.getByRole("button", { name: /Desligar câmera/ });
		await userEvent.click(camButton);
		expect(mockSetLocalVideo).toHaveBeenCalled();
	});
});
