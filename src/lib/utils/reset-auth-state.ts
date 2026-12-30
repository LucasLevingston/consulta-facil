import { useAuthStore } from "@/store/auth.store";
import { useUserStore } from "@/store/useUserStore";

/** Drops the in-memory session, so screens stop treating a rejected token as signed in. */
export function resetAuthState(): void {
	useAuthStore.setState({ token: null, isAuthenticated: false });
	useUserStore.setState({ user: null, token: null });
}
