import type { Faro } from "@grafana/faro-web-sdk";
import { afterEach, describe, expect, it } from "vitest";

describe("faroState (faro-instance)", () => {
	afterEach(async () => {
		const { faroState } = await import("./faro-instance");
		faroState.instance = null;
	});

	it("começa com instance null e é um objeto mutável", async () => {
		const { faroState } = await import("./faro-instance");
		expect(faroState).toEqual({ instance: null });

		faroState.instance = { fake: true } as unknown as Faro;
		expect(faroState.instance).toEqual({ fake: true });
	});
});
