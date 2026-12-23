import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClinicFreemiumInfo } from "./ClinicFreemiumInfo";

describe("ClinicFreemiumInfo", () => {
	it("renders free professionals info", () => {
		const { container } = render(<ClinicFreemiumInfo />);
		expect(container.textContent).toMatch(/profissionais grátis/i);
	});

	it("renders free consults info", () => {
		const { container } = render(<ClinicFreemiumInfo />);
		expect(container.textContent).toMatch(/consultas por profissional/i);
	});

	it("renders extra professional pricing info", () => {
		const { container } = render(<ClinicFreemiumInfo />);
		expect(container.textContent).toMatch(/\+20% por profissional extra/i);
	});
});
