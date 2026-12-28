"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { publicRoutePrefixes } from "@/constants/routes";

/**
 * The session token only exists in the browser. Outside the public catalogue, running the
 * suspense queries during SSR gets a 401 and React error #419, so wait for hydration.
 */
export function useCanRender(): boolean {
	const hydrated = useSyncExternalStore(
		() => () => {},
		() => true,
		() => false,
	);
	const pathname = usePathname() ?? "";
	return (
		hydrated ||
		publicRoutePrefixes.some((prefix) => pathname.startsWith(prefix))
	);
}
