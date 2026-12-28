import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/auth", () => ({ useUserStore: vi.fn() }));

import { useUserStore } from "@/features/auth";
import { PatientPlanNotice } from "./patient-plan-notice";

const as = (role: string) =>
	vi.mocked(useUserStore).mockReturnValue({ user: { role } } as never);

describe("PatientPlanNotice", () => {
	it("tells a patient no plan is needed", () => {
		as("PATIENT");
		render(<PatientPlanNotice />);
		expect(screen.getByRole("status")).toHaveTextContent(
			"não precisa de um plano",
		);
	});

	it("shows nothing to a professional", () => {
		as("PROFESSIONAL");
		render(<PatientPlanNotice />);
		expect(screen.queryByRole("status")).toBeNull();
	});
});
