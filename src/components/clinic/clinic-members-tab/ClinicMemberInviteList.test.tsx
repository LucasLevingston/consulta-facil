import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ClinicMemberInviteList } from "./ClinicMemberInviteList";

function makeProfessional(overrides = {}) {
	return {
		id: "1",
		name: "Dr. Carlos",
		specialty: "CARDIOLOGY",
		imageUrl: null,
		...overrides,
	} as any;
}

describe("ClinicMemberInviteList", () => {
	it("renders empty message when no professionals", () => {
		render(
			<ClinicMemberInviteList
				professionals={[]}
				isPending={false}
				onAdd={vi.fn()}
			/>,
		);
		expect(
			screen.getByText("Nenhum profissional disponível encontrado."),
		).toBeInTheDocument();
	});

	it("renders professional names", () => {
		render(
			<ClinicMemberInviteList
				professionals={[makeProfessional()]}
				isPending={false}
				onAdd={vi.fn()}
			/>,
		);
		expect(screen.getByText("Dr. Carlos")).toBeInTheDocument();
	});

	it("calls onAdd with professional id when clicked", async () => {
		const onAdd = vi.fn();
		render(
			<ClinicMemberInviteList
				professionals={[makeProfessional({ id: "abc" })]}
				isPending={false}
				onAdd={onAdd}
			/>,
		);
		await userEvent.click(screen.getByRole("button", { name: /Dr\. Carlos/i }));
		expect(onAdd).toHaveBeenCalledWith("abc");
	});

	it("disables buttons when isPending", () => {
		render(
			<ClinicMemberInviteList
				professionals={[makeProfessional()]}
				isPending={true}
				onAdd={vi.fn()}
			/>,
		);
		expect(screen.getByRole("button")).toBeDisabled();
	});
});
