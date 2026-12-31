import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("js-cookie", () => ({ default: { set: vi.fn(), remove: vi.fn() } }));

import { getQueryClient } from "@/lib/query/get-query-client";
import { useLogout } from "./use-logout";

describe("useLogout query cache", () => {
	it("clears the React Query cache so the next user never sees this user's data", () => {
		const clear = vi.spyOn(getQueryClient(), "clear");
		const { result } = renderHook(() => useLogout());
		act(() => {
			result.current();
		});
		expect(clear).toHaveBeenCalled();
	});
});
