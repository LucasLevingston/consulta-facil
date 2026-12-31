"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { usersRepository } from "@/features/users";

export function useAllUsers(page = 0, size = 20, role?: string, q?: string) {
	return useSuspenseQuery({
		queryKey: ["users", page, size, role, q],
		queryFn: () => usersRepository.getAll(page, size, role, q),
	});
}
