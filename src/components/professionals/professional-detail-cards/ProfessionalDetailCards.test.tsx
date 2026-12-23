import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProfessionalDetailCards } from "./ProfessionalDetailCards";

vi.mock("./ProfessionalContactCard", () => ({
	ProfessionalContactCard: () => <div data-testid="contact-card" />,
}));

function makeProfessional(overrides = {}) {
	return {
		specialty: "CARDIOLOGY",
		instagramUrl: null,
		linkedinUrl: null,
		websiteUrl: null,
		...overrides,
	} as any;
}

describe("ProfessionalDetailCards", () => {
	it("renders contact card", () => {
		render(<ProfessionalDetailCards professional={makeProfessional()} />);
		expect(screen.getByTestId("contact-card")).toBeInTheDocument();
	});

	it("renders specialty badge", () => {
		render(<ProfessionalDetailCards professional={makeProfessional()} />);
		expect(screen.getByText(/Cardiolog/i)).toBeInTheDocument();
	});

	it("renders specialty not informed when null", () => {
		render(
			<ProfessionalDetailCards
				professional={makeProfessional({ specialty: null })}
			/>,
		);
		expect(
			screen.getByText("Especialidade não informada."),
		).toBeInTheDocument();
	});

	it("renders social links section when links present", () => {
		render(
			<ProfessionalDetailCards
				professional={makeProfessional({
					instagramUrl: "https://instagram.com/dr",
				})}
			/>,
		);
		expect(screen.getByText("Redes sociais")).toBeInTheDocument();
		expect(screen.getByText("Instagram")).toBeInTheDocument();
	});

	it("hides social links section when no links", () => {
		render(<ProfessionalDetailCards professional={makeProfessional()} />);
		expect(screen.queryByText("Redes sociais")).not.toBeInTheDocument();
	});
});
