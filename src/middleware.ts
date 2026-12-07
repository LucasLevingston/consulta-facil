import { type NextRequest, NextResponse } from "next/server";
import {
	authRoutes,
	DEFAULT_LOGIN_REDIRECT,
	publicRoutePrefixes,
	publicRoutes,
} from "./constants/routes";

export function middleware(request: NextRequest) {
	const { nextUrl, cookies } = request;
	const pathname = nextUrl.pathname;

	const token = cookies.get("token")?.value;
	const isLoggedIn = !!token;

	const isAuthRoute = pathname.startsWith(authRoutes);
	const isPublicRoute =
		publicRoutes.includes(pathname) ||
		publicRoutePrefixes.some((prefix) => pathname.startsWith(prefix));

	if (isAuthRoute && isLoggedIn) {
		return NextResponse.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl));
	}

	if (!isLoggedIn && !isPublicRoute && !isAuthRoute) {
		const loginUrl = new URL("/auth/login", nextUrl);
		loginUrl.searchParams.set("redirect", pathname);
		return NextResponse.redirect(loginUrl);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
