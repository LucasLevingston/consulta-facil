import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/dynamic", () => ({
	default: (
		_load: unknown,
		_options: unknown,
	): (({
		value,
	}: {
		value: string;
		size: number;
		level: string;
	}) => JSX.Element) => {
		return ({ value }: { value: string; size: number; level: string }) => (
			<div data-testid="qrcode-svg">{value}</div>
		);
	},
}));

vi.mock("@/components/appointments/hooks", () => ({
	useCheckInToken: vi.fn(),
}));

import { useCheckInToken } from "@/components/appointments/hooks";
import { QrCodeDialog } from "./QrCodeDialog";

describe("QrCodeDialog", () => {
	it("renders loading state when fetching token", () => {
		const mockUseCheckInToken = useCheckInToken as unknown as ReturnType<
			typeof vi.fn
		>;
		mockUseCheckInToken.mockReturnValue({
			data: undefined,
			isLoading: true,
		});

		render(<QrCodeDialog appointmentId="apt-123" />);
		expect(screen.getByText("Gerando código...")).toBeInTheDocument();
	});

	it("renders error state when token fetch fails", () => {
		const mockUseCheckInToken = useCheckInToken as unknown as ReturnType<
			typeof vi.fn
		>;
		mockUseCheckInToken.mockReturnValue({
			data: undefined,
			isLoading: false,
		});

		render(<QrCodeDialog appointmentId="apt-123" />);
		expect(screen.getByText("Erro ao gerar código.")).toBeInTheDocument();
	});

	it("renders QR code when token is available", () => {
		const mockUseCheckInToken = useCheckInToken as unknown as ReturnType<
			typeof vi.fn
		>;
		mockUseCheckInToken.mockReturnValue({
			data: { token: "qr-token-123" },
			isLoading: false,
		});

		render(<QrCodeDialog appointmentId="apt-123" />);
		expect(screen.getByTestId("qrcode-svg")).toBeInTheDocument();
		expect(screen.getByText("qr-token-123")).toBeInTheDocument();
	});

	it("renders validity information text", () => {
		const mockUseCheckInToken = useCheckInToken as unknown as ReturnType<
			typeof vi.fn
		>;
		mockUseCheckInToken.mockReturnValue({
			data: { token: "qr-token-123" },
			isLoading: false,
		});

		render(<QrCodeDialog appointmentId="apt-123" />);
		expect(
			screen.getByText(/Válido por 1 hora. Apresente à recepção ao chegar./),
		).toBeInTheDocument();
	});

	it("calls useCheckInToken with correct appointmentId", () => {
		const mockUseCheckInToken = useCheckInToken as unknown as ReturnType<
			typeof vi.fn
		>;
		mockUseCheckInToken.mockReturnValue({
			data: { token: "qr-token-123" },
			isLoading: false,
		});

		render(<QrCodeDialog appointmentId="apt-456" />);
		expect(mockUseCheckInToken).toHaveBeenCalledWith("apt-456");
	});
});
