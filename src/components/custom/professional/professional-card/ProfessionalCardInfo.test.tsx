import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProfessionalCardInfo } from "./ProfessionalCardInfo";

const baseProfessional = {
	id: "d-1",
	name: "Dr. Test",
	rating: 4.5,
	consultationCount: 10,
	phone: "+55 11 99999-9999",
	email: "doc@test.com",
	licenseNumber: "CRM-12345",
	specialty: "CARDIOLOGY",
	imageUrl: null,
};

describe("ProfessionalCardInfo", () => {
	it("renders rating when provided", () => {
		render(<ProfessionalCardInfo professional={baseProfessional as never} />);
		expect(screen.getByText("4,5")).toBeInTheDocument();
	});

	it("renders consultation count", () => {
		render(<ProfessionalCardInfo professional={baseProfessional as never} />);
		expect(screen.getByText(/10 consulta/)).toBeInTheDocument();
	});

	it("does not render rating row when rating is null", () => {
		const doc = { ...baseProfessional, rating: null };
		render(<ProfessionalCardInfo professional={doc as never} />);
		expect(screen.queryByText("4.5")).not.toBeInTheDocument();
	});

	it("does not render phone or e-mail, even when the data is present", () => {
		render(<ProfessionalCardInfo professional={baseProfessional as never} />);
		expect(screen.queryByText("+55 11 99999-9999")).not.toBeInTheDocument();
		expect(screen.queryByText("doc@test.com")).not.toBeInTheDocument();
	});

	it("renders license number with prefix", () => {
		render(<ProfessionalCardInfo professional={baseProfessional as never} />);
		expect(screen.getByText("Registro: CRM-12345")).toBeInTheDocument();
	});

	it("does not render license when absent", () => {
		const doc = { ...baseProfessional, licenseNumber: null };
		render(<ProfessionalCardInfo professional={doc as never} />);
		expect(screen.queryByText(/Registro:/)).not.toBeInTheDocument();
	});
});
