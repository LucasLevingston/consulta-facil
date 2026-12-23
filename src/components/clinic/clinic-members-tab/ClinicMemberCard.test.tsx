import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ClinicMemberCard } from "./ClinicMemberCard";

function makeMember(overrides = {}) {
	return {
		professionalName: "Dr. Paulo",
		specialty: "CARDIOLOGY",
		imageUrl: null,
		role: "MEMBER",
		...overrides,
	} as any;
}

describe("ClinicMemberCard", () => {
	it("renders professional name", () => {
		render(
			<ClinicMemberCard
				member={makeMember()}
				isManager={false}
				isCurrentUser={false}
				isRemoving={false}
				onRemove={vi.fn()}
			/>,
		);
		expect(screen.getByText("Dr. Paulo")).toBeInTheDocument();
	});

	it("renders Proprietário badge for OWNER role", () => {
		render(
			<ClinicMemberCard
				member={makeMember({ role: "OWNER" })}
				isManager={true}
				isCurrentUser={false}
				isRemoving={false}
				onRemove={vi.fn()}
			/>,
		);
		expect(screen.getByText("Proprietário")).toBeInTheDocument();
	});

	it("hides remove button when not manager", () => {
		render(
			<ClinicMemberCard
				member={makeMember()}
				isManager={false}
				isCurrentUser={false}
				isRemoving={false}
				onRemove={vi.fn()}
			/>,
		);
		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});

	it("shows remove button when manager and not owner or current user", () => {
		render(
			<ClinicMemberCard
				member={makeMember()}
				isManager={true}
				isCurrentUser={false}
				isRemoving={false}
				onRemove={vi.fn()}
			/>,
		);
		expect(screen.getByRole("button")).toBeInTheDocument();
	});

	it("calls onRemove when remove button clicked", async () => {
		const onRemove = vi.fn();
		render(
			<ClinicMemberCard
				member={makeMember()}
				isManager={true}
				isCurrentUser={false}
				isRemoving={false}
				onRemove={onRemove}
			/>,
		);
		await userEvent.click(screen.getByRole("button"));
		expect(onRemove).toHaveBeenCalledOnce();
	});
});
