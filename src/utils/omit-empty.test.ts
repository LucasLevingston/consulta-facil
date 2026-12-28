import { describe, expect, it } from "vitest";
import { omitEmpty } from "./omit-empty";

describe("omitEmpty", () => {
	it("drops null, undefined and blank strings, keeps false and zero", () => {
		expect(
			omitEmpty({ a: "", b: "  ", c: null, d: undefined, e: false, f: 0 }),
		).toEqual({ e: false, f: 0 });
	});
});
