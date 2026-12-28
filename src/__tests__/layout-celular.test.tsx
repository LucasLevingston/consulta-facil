import { readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatCard } from "@/components/custom/dashboard/stat-card";

// jsdom does not lay out, so these pin the classes checked in a 360px browser.
const source = (path: string) => readFileSync(path, "utf8");

describe("layout em 360px", () => {
	it("o cartão do painel empilha ícone e texto", () => {
		const { container } = render(
			<StatCard icon={null} count={0} label="Confirmadas" colorClass="" />,
		);
		expect(container.querySelector(".flex-col.sm\\:flex-row")).not.toBeNull();
	});

	it.each([
		["src/components/forms/auth/registerForm.tsx", "grid-cols-1"],
		[
			"src/components/forms/PatientDetails/PatientPersonalTopColumns.tsx",
			"flex-col",
		],
		["src/app/dashboard/exams/exams-view.tsx", "overflow-x-auto"],
		["src/components/custom/bottom-nav/bottom-nav.tsx", "max-w-full truncate"],
	])("%s usa %s", (path, className) => {
		expect(source(path)).toContain(className);
	});

	it("o botão do teste grátis não passa da tela", () => {
		expect(source("src/app/trial/trial-page.tsx")).not.toMatch(/"gap-2 px-10 /);
	});
});
