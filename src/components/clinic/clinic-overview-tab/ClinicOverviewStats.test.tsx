import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClinicOverviewStats } from "./ClinicOverviewStats";

describe("ClinicOverviewStats", () => {
	it("renders member count", () => {
		render(
			<ClinicOverviewStats
				memberCount={5}
				specialtyCount={3}
				ownerName="Dr. João"
			/>,
		);
		expect(screen.getByText("5")).toBeInTheDocument();
	});

	it("renders specialty count", () => {
		render(
			<ClinicOverviewStats
				memberCount={5}
				specialtyCount={3}
				ownerName="Dr. João"
			/>,
		);
		expect(screen.getByText("3")).toBeInTheDocument();
	});

	it("renders owner name", () => {
		render(
			<ClinicOverviewStats
				memberCount={1}
				specialtyCount={1}
				ownerName="Dr. Maria"
			/>,
		);
		expect(screen.getByText("Dr. Maria")).toBeInTheDocument();
	});

	it("renders — when owner name is null", () => {
		render(
			<ClinicOverviewStats
				memberCount={0}
				specialtyCount={0}
				ownerName={null}
			/>,
		);
		expect(screen.getByText("—")).toBeInTheDocument();
	});

	it("uses singular form for 1 professional", () => {
		render(
			<ClinicOverviewStats
				memberCount={1}
				specialtyCount={1}
				ownerName={null}
			/>,
		);
		expect(screen.getByText(/profissional cadastrado$/)).toBeInTheDocument();
	});
});
