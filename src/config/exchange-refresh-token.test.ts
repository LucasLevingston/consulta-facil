import axios from "axios";
import Cookies from "js-cookie";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MS_PER_DAY } from "@/constants/auth-session";
import { exchangeRefreshToken } from "./exchange-refresh-token";

describe("cookies da sessão renovada", () => {
	beforeEach(() => {
		localStorage.clear();
		localStorage.setItem("refreshToken", "rt-1");
	});

	afterEach(() => {
		vi.restoreAllMocks();
		localStorage.clear();
	});

	it("grava o token com validade e SameSite=Lax", async () => {
		vi.spyOn(axios, "post").mockResolvedValue({
			data: { token: "new", refreshToken: "rt-2", expiresIn: 3 * MS_PER_DAY },
		});
		const set = vi.spyOn(Cookies, "set");

		await exchangeRefreshToken();

		for (const name of ["token", "auth_token"]) {
			expect(set).toHaveBeenCalledWith(
				name,
				"new",
				expect.objectContaining({ expires: 3, sameSite: "Lax" }),
			);
		}
	});

	it("não marca Secure em http", async () => {
		vi.spyOn(axios, "post").mockResolvedValue({
			data: { token: "new", refreshToken: "rt-2", expiresIn: MS_PER_DAY },
		});
		const set = vi.spyOn(Cookies, "set");

		await exchangeRefreshToken();

		expect(set).toHaveBeenCalledWith(
			"token",
			"new",
			expect.objectContaining({ secure: false }),
		);
	});
});
