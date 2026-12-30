"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { messagingRepository } from "@/features/messaging";
import { conversationKeys } from "../hooks";

/** Pages come newest first; each page after 0 holds older messages. */
export function useConversationHistory(id: string | null) {
	return useInfiniteQuery({
		queryKey: conversationKeys.history(id ?? ""),
		queryFn: ({ pageParam }) =>
			messagingRepository.getHistory(id as string, pageParam),
		initialPageParam: 0,
		getNextPageParam: (last) =>
			last.number + 1 < last.totalPages ? last.number + 1 : undefined,
		enabled: !!id,
	});
}
