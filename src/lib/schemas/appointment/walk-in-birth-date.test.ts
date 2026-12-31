import { describe, expect, it } from "vitest";
import { isAcceptableBirthDate } from "./walk-in-birth-date";

describe("isAcceptableBirthDate", () => {
	it("aceita vazio, que significa não informado", () => {
		expect(isAcceptableBirthDate("")).toBe(true);
	});

	it("aceita uma data real no passado", () => {
		expect(isAcceptableBirthDate("1990-05-20")).toBe(true);
	});

	it("recusa formato diferente de aaaa-mm-dd", () => {
		expect(isAcceptableBirthDate("20/05/1990")).toBe(false);
		expect(isAcceptableBirthDate("1990-5-20")).toBe(false);
	});

	it("recusa dia que não existe no mês", () => {
		expect(isAcceptableBirthDate("1990-02-30")).toBe(false);
	});

	it("recusa data futura", () => {
		expect(isAcceptableBirthDate("2999-01-01")).toBe(false);
	});
});
