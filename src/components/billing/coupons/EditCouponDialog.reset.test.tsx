import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { CouponResponse } from "@/features/billing";
import { EditCouponDialog } from "./EditCouponDialog";

vi.mock("./use-admin-update-coupon", () => ({
	useAdminUpdateCoupon: () => ({ mutate: vi.fn(), isPending: false }),
}));

const coupon = {
	id: "cp1",
	code: "DESCONTO20",
	description: "Cupom antigo",
	status: "ACTIVE",
	maxUses: 10,
	expiresAt: null,
} as unknown as CouponResponse;

describe("EditCouponDialog reopened after closing with unsaved edits", () => {
	it("restores the saved coupon values when reopened", async () => {
		render(<EditCouponDialog coupon={coupon} />);
		await userEvent.click(screen.getByRole("button", { name: "Editar" }));
		const description = screen.getByLabelText("Descrição");
		await userEvent.clear(description);
		await userEvent.type(description, "Texto nao salvo");
		await userEvent.keyboard("{Escape}");
		await userEvent.click(screen.getByRole("button", { name: "Editar" }));
		expect(screen.getByLabelText("Descrição")).toHaveValue("Cupom antigo");
	});
});
