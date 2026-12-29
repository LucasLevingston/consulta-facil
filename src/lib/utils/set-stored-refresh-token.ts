export function setStoredRefreshToken(token: string | null): void {
	if (typeof window === "undefined") return;

	if (token) {
		localStorage.setItem("refreshToken", token);
		return;
	}

	localStorage.removeItem("refreshToken");
}
