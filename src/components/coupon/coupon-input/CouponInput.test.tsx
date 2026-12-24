import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockMutate = vi.hoisted(() => vi.fn());
const mockUseValidateCoupon = vi.hoisted(() => vi.fn());

vi.mock("./use-validate-coupon", () => ({
	useValidateCoupon: mockUseValidateCoupon,
}));

import { CouponInput } from "./CouponInput";

describe("CouponInput", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseValidateCoupon.mockReturnValue({
			mutate: mockMutate,
			isPending: false,
			data: null,
		});
	});

	it("renders input with placeholder 'Codigo do cupom'", () => {
		render(<CouponInput amount={10000} userId="user-123" />);
		expect(screen.getByPlaceholderText("Codigo do cupom")).toBeInTheDocument();
	});

	it("renders 'Validar' button", () => {
		render(<CouponInput amount={10000} userId="user-123" />);
		expect(screen.getByRole("button", { name: "Validar" })).toBeInTheDocument();
	});

	it("disables 'Validar' button when input is empty", () => {
		render(<CouponInput amount={10000} userId="user-123" />);
		const button = screen.getByRole("button", { name: "Validar" });
		expect(button).toBeDisabled();
	});

	it("calls validate.mutate when button clicked with code entered", async () => {
		const user = userEvent.setup();
		render(<CouponInput amount={10000} userId="user-123" />);

		const input = screen.getByPlaceholderText("Codigo do cupom");
		await user.type(input, "CODIGO123");

		const button = screen.getByRole("button", { name: "Validar" });
		await user.click(button);

		expect(mockMutate).toHaveBeenCalledWith(
			{ code: "CODIGO123", userId: "user-123", amount: 10000 },
			expect.objectContaining({ onSuccess: expect.any(Function) }),
		);
	});

	it("shows discount text when validate.data has valid result", () => {
		mockUseValidateCoupon.mockReturnValue({
			mutate: mockMutate,
			isPending: false,
			data: {
				valid: true,
				discountAmount: 1000,
				finalAmount: 9000,
				message: "",
			},
		});

		render(<CouponInput amount={10000} userId="user-123" />);
		expect(screen.getByText(/Desconto:.*Total:/)).toBeInTheDocument();
		const discountText = screen.getByText(/Desconto:.*Total:/);
		expect(discountText).toHaveClass("text-green-600");
	});
});
