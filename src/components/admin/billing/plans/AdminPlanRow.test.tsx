import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AdminPlanRow } from "./AdminPlanRow";

const basePlan = {
	id: "1",
	name: "Plano Básico",
	slug: "basico",
	tier: "BASIC",
	billingPeriod: "MONTHLY",
	price: 9900,
	maxAppointments: 10,
	status: "ACTIVE",
};

describe("AdminPlanRow", () => {
	it("renders plan name and slug", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={basePlan as never}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);
		expect(screen.getByText("Plano Básico")).toBeInTheDocument();
		expect(screen.getByText("basico")).toBeInTheDocument();
	});

	it("renders Mensal for MONTHLY billing period", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={basePlan as never}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);
		expect(screen.getByText("Mensal")).toBeInTheDocument();
	});

	it("renders Ilimitado when maxAppointments is null", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={{ ...basePlan, maxAppointments: null } as never}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);
		expect(screen.getByText("Ilimitado")).toBeInTheDocument();
	});

	it("renders Desativar button for ACTIVE plan", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={basePlan as never}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);
		expect(
			screen.getByRole("button", { name: /Desativar/i }),
		).toBeInTheDocument();
	});

	it("hides Desativar button for INACTIVE plan", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={{ ...basePlan, status: "INACTIVE" } as never}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);
		expect(
			screen.queryByRole("button", { name: /Desativar/i }),
		).not.toBeInTheDocument();
	});

	it("calls onDeactivate when button is clicked", async () => {
		const onDeactivate = vi.fn();
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={basePlan as never}
						isDeactivating={false}
						onDeactivate={onDeactivate}
					/>
				</tbody>
			</table>,
		);
		await userEvent.click(
			screen.getByRole("button", { name: /Desativar/i }),
		);
		expect(onDeactivate).toHaveBeenCalledWith(basePlan);
	});

	it("disables button when isDeactivating is true", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={basePlan as never}
						isDeactivating={true}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);
		expect(screen.getByRole("button", { name: /Desativar/i })).toBeDisabled();
	});
});
