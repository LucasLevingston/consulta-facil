import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProfessionalHeroCard } from "./ProfessionalHeroCard";

vi.mock("./ProfessionalHeroRating", () => ({
	ProfessionalHeroRating: () => <div data-testid="hero-rating" />,
}));

function makeProfessional(overrides = {}) {
	return {
		name: "Dr. Carlos",
		specialty: "CARDIOLOGY",
		imageUrl: null,
		status: "ACTIVE",
		rating: null,
		consultationCount: 0,
		...overrides,
	} as any;
}

const messaging = { available: false, pending: false, onSend: vi.fn() };

describe("ProfessionalHeroCard", () => {
	it("renders professional name", () => {
		render(
			<ProfessionalHeroCard
				professional={makeProfessional()}
				initials="DC"
				messaging={messaging}
				onSchedule={vi.fn()}
			/>,
		);
		expect(screen.getByText("Dr. Carlos")).toBeInTheDocument();
	});

	it("renders Verificado badge for ACTIVE status", () => {
		render(
			<ProfessionalHeroCard
				professional={makeProfessional({ status: "ACTIVE" })}
				initials="DC"
				messaging={messaging}
				onSchedule={vi.fn()}
			/>,
		);
		expect(screen.getByText("Verificado")).toBeInTheDocument();
	});

	it("renders Agendar consulta button", () => {
		render(
			<ProfessionalHeroCard
				professional={makeProfessional()}
				initials="DC"
				messaging={messaging}
				onSchedule={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Agendar consulta/ }),
		).toBeInTheDocument();
	});

	it("calls onSchedule when Agendar clicked", async () => {
		const onSchedule = vi.fn();
		render(
			<ProfessionalHeroCard
				professional={makeProfessional()}
				initials="DC"
				messaging={messaging}
				onSchedule={onSchedule}
			/>,
		);
		await userEvent.click(
			screen.getByRole("button", { name: /Agendar consulta/ }),
		);
		expect(onSchedule).toHaveBeenCalledOnce();
	});

	it("shows Enviar mensagem when messaging available", () => {
		render(
			<ProfessionalHeroCard
				professional={makeProfessional()}
				initials="DC"
				messaging={{ available: true, pending: false, onSend: vi.fn() }}
				onSchedule={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /Enviar mensagem/ }),
		).toBeInTheDocument();
	});
});
