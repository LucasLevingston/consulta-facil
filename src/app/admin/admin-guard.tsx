"use client";

import { useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import { useEffect } from "react";
import { useUserStore } from "@/store/useUserStore";

export function AdminGuard({ children }: PropsWithChildren) {
	const { user, isLoading } = useUserStore();
	const router = useRouter();

	useEffect(() => {
		if (!isLoading && user && user.role !== "ADMIN") {
			router.replace("/dashboard");
		}
		if (!isLoading && !user) {
			router.replace("/auth/login");
		}
	}, [user, isLoading, router]);

	if (isLoading) return null;
	if (!user || user.role !== "ADMIN") return null;

	return <>{children}</>;
}
