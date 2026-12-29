import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/pricing/PublicPlanCards", () => ({
	PublicPlanCards: () => <div />,
}));

import { TrialPage } from "./trial-page";

describe("TrialPage promises", () => {
	afterEach(() => vi.unstubAllEnvs());

	it("não promete vídeo, IA ou SMS sem o serviço configurado", () => {
		render(<TrialPage />);
		expect(document.body.textContent).not.toMatch(
			/Telemedicina|vídeo|com IA|SMS|Suporte prioritário/,
		);
		expect(document.body.textContent).toContain("14 dias");
	});

	it("anuncia vídeo e IA quando configurados", () => {
		vi.stubEnv("NEXT_PUBLIC_DAILY_ENABLED", "true");
		vi.stubEnv("NEXT_PUBLIC_AI_ENABLED", "true");
		render(<TrialPage />);
		expect(document.body.textContent).toContain("Telemedicina");
		expect(document.body.textContent).toContain("Anamnese com IA");
	});
});
