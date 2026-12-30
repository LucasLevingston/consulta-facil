import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";

const flags = vi.hoisted(() => ({ ai: true, video: true }));
vi.mock("@/config/features", () => ({
	getFeatureFlags: () => ({ ...flags, whatsapp: false, monitoring: false }),
}));

import { AppointmentScheduleCardVideoEntry } from "./AppointmentScheduleCardVideoEntry";

function renderEntry(meetLink: string) {
	const props = {
		appointment: { id: "a-1", status: "CANCELLED", meetLink },
		isOnline: true,
		isPatient: false,
		isProfessional: true,
		generatingLink: false,
		creatingRoom: false,
		onVideoStart: vi.fn(),
		onGenerateMeetLink: vi.fn(),
		onStartVideoRoom: vi.fn(),
	} as unknown as ComponentProps<typeof AppointmentScheduleCardVideoEntry>;

	render(<AppointmentScheduleCardVideoEntry {...props} />);
}

describe("AppointmentScheduleCardVideoEntry", () => {
	it("não abre em outra aba uma sala da plataforma", () => {
		renderEntry("https://demo.daily.co/a-1");
		expect(screen.queryByRole("link")).not.toBeInTheDocument();
		expect(screen.queryByText("Gerar link Meet")).not.toBeInTheDocument();
	});

	it.each(["https://meet.google.com/abc", "texto solto"])(
		"mantém o link externo %s",
		(link) => {
			renderEntry(link);
			expect(screen.getByRole("link")).toHaveAttribute("href", link);
		},
	);
});
