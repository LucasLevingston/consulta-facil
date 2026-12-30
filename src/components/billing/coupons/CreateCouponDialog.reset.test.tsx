import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CreateCouponDialog } from "./CreateCouponDialog";

vi.mock("./use-admin-create-coupon", () => ({
	useAdminCreateCoupon: () => ({ mutate: vi.fn(), isPending: false }),
}));

describe("CreateCouponDialog reopened after cancel", () => {
	it("starts a new coupon with an empty code after closing with typed text", async () => {
		render(<CreateCouponDialog />);
		await userEvent.click(screen.getByRole("button", { name: /Novo Cupom/ }));
		await userEvent.type(screen.getByLabelText("Código"), "TESTE");
		await userEvent.keyboard("{Escape}");
		await userEvent.click(screen.getByRole("button", { name: /Novo Cupom/ }));
		expect(screen.getByLabelText("Código")).toHaveValue("");
	});
});
