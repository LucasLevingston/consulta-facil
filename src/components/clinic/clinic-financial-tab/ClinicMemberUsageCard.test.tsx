import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ClinicMemberRow", () => ({
	ClinicMemberRow: ({
		member,
	}: {
		member: { professionalProfileId: string };
	}) => <div data-testid="member-row" data-id={member.professionalProfileId} />,
}));

import { ClinicMemberUsageCard } from "./ClinicMemberUsageCard";

type MemberStat = {
	member: { professionalProfileId: string };
	completed: number;
	freeUsed: number;
	paidCount: number;
};

function makeMemberStat(overrides: Partial<MemberStat> = {}): MemberStat {
	return {
		member: { professionalProfileId: "prof-1" },
		completed: 0,
		freeUsed: 0,
		paidCount: 0,
		...overrides,
	};
}

describe("ClinicMemberUsageCard", () => {
	it("renders 'Uso por profissional' title", () => {
		render(
			<ClinicMemberUsageCard
				memberStats={[]}
				membersCount={0}
				totalFreeQuota={0}
				totalPaid={0}
				extraProfessionals={0}
			/>,
		);

		expect(screen.getByText("Uso por profissional")).toBeInTheDocument();
	});

	it("renders correct number of ClinicMemberRow components", () => {
		const memberStats = [
			makeMemberStat({ member: { professionalProfileId: "prof-1" } }),
			makeMemberStat({ member: { professionalProfileId: "prof-2" } }),
		];

		render(
			<ClinicMemberUsageCard
				memberStats={memberStats}
				membersCount={2}
				totalFreeQuota={40}
				totalPaid={0}
				extraProfessionals={0}
			/>,
		);

		const rows = screen.getAllByTestId("member-row");
		expect(rows).toHaveLength(2);
	});

	it("shows membersCount in summary text", () => {
		const { container } = render(
			<ClinicMemberUsageCard
				memberStats={[]}
				membersCount={2}
				totalFreeQuota={40}
				totalPaid={0}
				extraProfessionals={0}
			/>,
		);

		expect(container.textContent).toContain("2 profissionalis");
		expect(container.textContent).toContain("na clínica");
	});

	it("shows totalPaid with correct plural form", () => {
		render(
			<ClinicMemberUsageCard
				memberStats={[]}
				membersCount={1}
				totalFreeQuota={20}
				totalPaid={1}
				extraProfessionals={0}
			/>,
		);

		expect(
			screen.getByText(/1 consulta além da cota gratuita/),
		).toBeInTheDocument();
	});

	it("shows extraProfessionals line when > 0", () => {
		render(
			<ClinicMemberUsageCard
				memberStats={[]}
				membersCount={1}
				totalFreeQuota={20}
				totalPaid={0}
				extraProfessionals={1}
			/>,
		);

		expect(screen.getByText(/1 profissional extra/)).toBeInTheDocument();
	});
});
