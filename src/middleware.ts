import { type NextRequest, NextResponse } from "next/server";
import {
	authRoutes,
	DEFAULT_LOGIN_REDIRECT,
	loginRoute,
	publicRoutePrefixes,
	publicRoutes,
} from "./constants/routes";

// Flows that must finish even when the browser already holds a session.
const sessionFlowRoutes = [
	"/auth/reset-password",
	"/auth/magic-link/verify",
	"/auth/google-callback",
];

export function middleware(request: NextRequest) {
	const { nextUrl, cookies } = request;
	const pathname = nextUrl.pathname;

	const token = cookies.get("token")?.value;
	const isLoggedIn = !!token;

	const isAuthRoute = pathname.startsWith(authRoutes);
	const isPublicRoute =
		publicRoutes.includes(pathname) ||
		publicRoutePrefixes.some((prefix) => pathname.startsWith(prefix));

	// Onboarding lives under /auth but is meant for the freshly signed-in user.
	const isOnboarding = pathname === "/auth/complete-profile";
	const isSessionFlow = sessionFlowRoutes.some(
		(route) => pathname === route || pathname.startsWith(`${route}/`),
	);

	if (isAuthRoute && isLoggedIn && !isOnboarding && !isSessionFlow) {
		return NextResponse.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl));
	}

	// /auth has no page of its own; send visitors to the login screen.
	if (pathname === authRoutes) {
		return NextResponse.redirect(new URL(loginRoute, nextUrl));
	}

	if (!isLoggedIn && !isPublicRoute && !isAuthRoute) {
		const loginUrl = new URL(loginRoute, nextUrl);
		loginUrl.searchParams.set("redirect", pathname);
		return NextResponse.redirect(loginUrl);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
