export function getStoredRefreshToken(): string | null {
	if (typeof window === "undefined") return null;
	return localStorage.getItem("refreshToken");
}
