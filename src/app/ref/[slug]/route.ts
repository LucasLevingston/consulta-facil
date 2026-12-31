import { type NextRequest, NextResponse } from "next/server";

// Referral links (/ref/{code}) only forward the code to registration. The API
// validates it on POST /referrals/register, which needs an authenticated user,
// so there is no public lookup here.
export async function GET(
	request: NextRequest,
	{ params }: { params: Promise<{ slug: string }> },
) {
	const { slug } = await params;
	const url = new URL("/auth/register", request.url);
	url.searchParams.set("ref", slug);
	return NextResponse.redirect(url);
}
