import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AdminPlanRow } from "./AdminPlanRow";

const mockPlan = {
	id: "1",
	name: "Professional",
	slug: "professional",
	tier: "PRO",
	billingPeriod: "MONTHLY" as const,
	price: 29900,
	maxAppointments: 100,
	status: "ACTIVE" as const,
};

describe("AdminPlanRow", () => {
	it("renders plan information", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={mockPlan}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		expect(screen.getByText("Professional")).toBeInTheDocument();
		expect(screen.getByText("professional")).toBeInTheDocument();
		expect(screen.getByText("PRO")).toBeInTheDocument();
	});

	it("displays formatted price", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={mockPlan}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		expect(screen.getByText(/R\$ 29\.900/)).toBeInTheDocument();
	});

	it("displays max appointments", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={mockPlan}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		expect(screen.getByText("100")).toBeInTheDocument();
	});

	it("displays unlimited when maxAppointments is null", () => {
		const unlimitedPlan = {
			...mockPlan,
			maxAppointments: null,
		};

		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={unlimitedPlan}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		expect(screen.getByText("Ilimitado")).toBeInTheDocument();
	});

	it("displays active status badge", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={mockPlan}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		expect(screen.getByText("Ativo")).toBeInTheDocument();
	});

	it("displays inactive status badge when status is not ACTIVE", () => {
		const inactivePlan = {
			...mockPlan,
			status: "INACTIVE" as const,
		};

		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={inactivePlan}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		expect(screen.getByText("Inativo")).toBeInTheDocument();
	});

	it("shows deactivate button when plan is active", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={mockPlan}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		expect(
			screen.getByRole("button", { name: /Desativar/ }),
		).toBeInTheDocument();
	});

	it("hides deactivate button when plan is inactive", () => {
		const inactivePlan = {
			...mockPlan,
			status: "INACTIVE" as const,
		};

		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={inactivePlan}
						isDeactivating={false}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		expect(
			screen.queryByRole("button", { name: /Desativar/ }),
		).not.toBeInTheDocument();
	});

	it("calls onDeactivate when deactivate button is clicked", async () => {
		const onDeactivate = vi.fn();
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={mockPlan}
						isDeactivating={false}
						onDeactivate={onDeactivate}
					/>
				</tbody>
			</table>,
		);

		const deactivateButton = screen.getByRole("button", { name: /Desativar/ });
		await userEvent.click(deactivateButton);

		expect(onDeactivate).toHaveBeenCalledWith(mockPlan);
	});

	it("disables deactivate button when isDeactivating is true", () => {
		render(
			<table>
				<tbody>
					<AdminPlanRow
						plan={mockPlan}
						isDeactivating={true}
						onDeactivate={vi.fn()}
					/>
				</tbody>
			</table>,
		);

		const deactivateButton = screen.getByRole("button", { name: /Desativar/ });
		expect(deactivateButton).toBeDisabled();
	});
});
