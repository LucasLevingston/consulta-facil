import type { ApiPage } from "@/lib/schemas/professional/api-page.schema";

/**
 * Lê todas as páginas de uma listagem paginada da API e devolve o conteúdo
 * concatenado. A primeira página informa `totalPages`; as demais são buscadas em paralelo.
 */
export async function fetchAllPages<T>(
	fetchPage: (page: number) => Promise<ApiPage<T>>,
): Promise<T[]> {
	const first = await fetchPage(0);
	const remaining = Math.max(0, (first.totalPages ?? 1) - 1);
	const rest = await Promise.all(
		Array.from({ length: remaining }, (_, i) => fetchPage(i + 1)),
	);
	return [first, ...rest].flatMap((page) => page.content ?? []);
}
