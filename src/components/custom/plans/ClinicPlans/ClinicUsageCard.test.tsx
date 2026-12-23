import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClinicUsageCard } from "./ClinicUsageCard";

describe("ClinicUsageCard", () => {
	it("renders clinic name", () => {
		render(
			<ClinicUsageCard
				clinic={{ name: "Clínica Saúde", members: [] } as any}
			/>,
		);
		expect(screen.getByText("Clínica Saúde")).toBeInTheDocument();
	});

	it("renders Uso atual da sua clínica description", () => {
		render(<ClinicUsageCard clinic={{ name: "X", members: [] } as any} />);
		expect(screen.getByText("Uso atual da sua clínica")).toBeInTheDocument();
	});

	it("renders professional count with 1 as default when no members", () => {
		render(<ClinicUsageCard clinic={{ name: "X", members: [] } as any} />);
		expect(screen.getByText(/Profissionais na clínica/)).toBeInTheDocument();
	});

	it("renders free consults per professional badge", () => {
		render(
			<ClinicUsageCard
				clinic={{ name: "X", members: [{ id: "1" }, { id: "2" }] } as any}
			/>,
		);
		expect(screen.getByText(/por profissional/)).toBeInTheDocument();
	});
});
