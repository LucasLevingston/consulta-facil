import { describe, expect, it } from "vitest";
import { parseDateOnly } from "./parse-date-only";

describe("parseDateOnly", () => {
	it("lê yyyy-MM-dd como o dia local, sem voltar um dia em fusos a oeste de UTC", () => {
		const d = parseDateOnly("1990-05-10");
		expect(d.getFullYear()).toBe(1990);
		expect(d.getMonth()).toBe(4);
		expect(d.getDate()).toBe(10);
	});

	it("mantém o dia 1º de janeiro no ano certo", () => {
		const d = parseDateOnly("2000-01-01");
		expect(d.getFullYear()).toBe(2000);
		expect(d.getDate()).toBe(1);
	});

	it("aceita valor com horário, usando a parte da data", () => {
		const d = parseDateOnly("2001-03-15T00:00:00Z");
		expect(d.getDate()).toBe(15);
		expect(d.getMonth()).toBe(2);
	});
});
