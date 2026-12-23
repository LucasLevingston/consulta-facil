import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClinicOverviewTab } from "./ClinicOverviewTab";

const baseClinic = {
	id: "1",
	name: "Clínica Saúde",
	ownerName: "Dr. João",
	description: null,
	members: [],
} as never;

describe("ClinicOverviewTab", () => {
	it("renders with zero members", () => {
		render(<ClinicOverviewTab clinic={baseClinic} />);
		expect(screen.getByText("Profissionais")).toBeInTheDocument();
	});

	it("counts members correctly", () => {
		const clinic = {
			...baseClinic,
			members: [
				{ id: "1", specialty: "CARDIOLOGY" },
				{ id: "2", specialty: "DERMATOLOGY" },
				{ id: "3", specialty: "CARDIOLOGY" },
			],
		} as never;
		render(<ClinicOverviewTab clinic={clinic} />);
		expect(screen.getByText("3")).toBeInTheDocument();
	});

	it("counts unique specialties", () => {
		const clinic = {
			...baseClinic,
			members: [
				{ id: "1", specialty: "CARDIOLOGY" },
				{ id: "2", specialty: "DERMATOLOGY" },
				{ id: "3", specialty: "CARDIOLOGY" },
			],
		} as never;
		render(<ClinicOverviewTab clinic={clinic} />);
		expect(screen.getByText("2")).toBeInTheDocument();
	});
});
