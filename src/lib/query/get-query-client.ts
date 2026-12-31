import type { QueryClient } from "@tanstack/react-query";
import { createQueryClient } from "./create-query-client";

// One client per browser tab, so logout can clear the same cache the providers read.
// The server gets a fresh client per call, so no data is shared between requests.
let browserClient: QueryClient | undefined;

export function getQueryClient(): QueryClient {
	if (typeof window === "undefined") return createQueryClient();
	browserClient ??= createQueryClient();
	return browserClient;
}
