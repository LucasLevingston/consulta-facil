"use client";

import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { Suspense, useSyncExternalStore } from "react";
import { ErrorBoundary } from "@/components/custom/error-boundary/error-boundary";
import { LoadingPage } from "@/components/custom/loading/loading-page";
import { PageLayout } from "@/components/custom/page-layout";
import { publicRoutePrefixes } from "@/constants/routes";
import { cn } from "@/lib/utils/cn";
import type { SuspenseBoundaryProps } from "./suspense-boundary.types";

const subscribe = () => () => {};

export function SuspenseBoundary({
	children,
	className,
}: SuspenseBoundaryProps) {
	// The session token only exists in the browser. Outside the public catalogue, running the
	// suspense queries during SSR gets a 401 and React error #419, so wait for hydration.
	const hydrated = useSyncExternalStore(
		subscribe,
		() => true,
		() => false,
	);
	const pathname = usePathname() ?? "";
	const canRender =
		hydrated ||
		publicRoutePrefixes.some((prefix) => pathname.startsWith(prefix));
	return (
		<QueryErrorResetBoundary>
			{({ reset }) => (
				<ErrorBoundary onReset={reset}>
					<Suspense fallback={<LoadingPage />}>
						{canRender ? (
							<PageLayout className={cn(className)}>{children}</PageLayout>
						) : (
							<LoadingPage />
						)}
					</Suspense>
				</ErrorBoundary>
			)}
		</QueryErrorResetBoundary>
	);
}
