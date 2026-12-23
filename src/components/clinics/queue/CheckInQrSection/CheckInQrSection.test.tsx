import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

vi.mock("qrcode.react", () => ({
	QRCodeSVG: ({ value }: { value: string }) => (
		<div data-testid="qr-code" data-value={value} />
	),
}));

import { CheckInQrSection } from "./CheckInQrSection";

describe("CheckInQrSection", () => {
	it("renders QR code label", () => {
		render(<CheckInQrSection clinicId="clinic-1" />);
		expect(
			screen.getByText(/QR Code para check-in dos pacientes/i),
		).toBeInTheDocument();
	});

	it("renders QR code element", () => {
		render(<CheckInQrSection clinicId="clinic-1" />);
		expect(screen.getByTestId("qr-code")).toBeInTheDocument();
	});

	it("renders instructions text", () => {
		render(<CheckInQrSection clinicId="clinic-1" />);
		expect(screen.getByText(/Pacientes escaneiam/i)).toBeInTheDocument();
	});
});
