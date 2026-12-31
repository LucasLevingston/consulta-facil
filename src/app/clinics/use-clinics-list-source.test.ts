import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-clinics", () => ({ useClinics: vi.fn() }));
vi.mock("./use-clinics-nearby", () => ({ useClinicsNearby: vi.fn() }));

import { useClinics } from "./use-clinics";
import { useClinicsListSource } from "./use-clinics-list-source";
import { useClinicsNearby } from "./use-clinics-nearby";

const all = [{ id: "c-1" }] as never;
const near = [{ id: "c-2" }] as never;
const noLocation = { userLocation: null, radiusKm: 50 } as never;
const withLocation = {
	userLocation: { lat: -7.0, lng: -37.2 },
	radiusKm: 50,
} as never;

describe("useClinicsListSource", () => {
	beforeEach(() => {
		vi.mocked(useClinics).mockReturnValue({ data: all } as never);
		vi.mocked(useClinicsNearby).mockReturnValue({
			data: undefined,
			isLoading: false,
			isError: false,
			error: null,
		} as never);
	});

	it("passes null coordinates when the location is unknown", () => {
		const { result } = renderHook(() => useClinicsListSource(noLocation));
		expect(useClinicsNearby).toHaveBeenCalledWith(null, null, 50);
		expect(result.current.baseList).toBe(all);
	});

	it("uses nearby clinics when a real location is set", () => {
		vi.mocked(useClinicsNearby).mockReturnValue({
			data: near,
			isLoading: false,
			isError: false,
			error: null,
		} as never);
		const { result } = renderHook(() => useClinicsListSource(withLocation));
		expect(useClinicsNearby).toHaveBeenCalledWith(-7.0, -37.2, 50);
		expect(result.current.baseList).toBe(near);
	});

	it("degrades to an empty list and reports the error when nearby fails", () => {
		const boom = new Error("404");
		vi.mocked(useClinicsNearby).mockReturnValue({
			data: undefined,
			isLoading: false,
			isError: true,
			error: boom,
		} as never);
		const { result } = renderHook(() => useClinicsListSource(withLocation));
		expect(result.current.baseList).toEqual([]);
		expect(result.current.error).toBe(boom);
	});
});
