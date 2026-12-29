import { describe, expect, it } from "vitest";
import { LICENSE_HINTS } from "./license-hints";
import { PROFESSIONAL_TYPE_LABELS } from "./professional-types";

describe("LICENSE_HINTS", () => {
	it("tem um exemplo para cada profissão", () => {
		expect(Object.keys(LICENSE_HINTS).sort()).toEqual(
			Object.keys(PROFESSIONAL_TYPE_LABELS).sort(),
		);
	});
});
