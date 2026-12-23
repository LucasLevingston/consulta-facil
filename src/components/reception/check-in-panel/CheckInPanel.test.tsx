import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CheckInPanel } from "./CheckInPanel";

vi.mock("@/components/appointments/hooks", () => ({
	useCheckInByQr: () => ({ mutateAsync: vi.fn(), isPending: false }),
}));

describe("CheckInPanel", () => {
	it("renders heading", () => {
		render(<CheckInPanel />);
		expect(screen.getByText("Check-in por QR Code")).toBeInTheDocument();
	});

	it("renders token input", () => {
		render(<CheckInPanel />);
		expect(
			screen.getByPlaceholderText("Token do QR Code..."),
		).toBeInTheDocument();
	});

	it("check-in button disabled when input is empty", () => {
		render(<CheckInPanel />);
		expect(screen.getByRole("button", { name: "Check-in" })).toBeDisabled();
	});

	it("check-in button enabled when input has text", async () => {
		render(<CheckInPanel />);
		await userEvent.type(
			screen.getByPlaceholderText("Token do QR Code..."),
			"abc123",
		);
		expect(screen.getByRole("button", { name: "Check-in" })).toBeEnabled();
	});
});
