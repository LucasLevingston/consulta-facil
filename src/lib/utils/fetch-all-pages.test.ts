import { describe, expect, it, vi } from "vitest";
import type { ApiPage } from "@/lib/schemas/professional/api-page.schema";
import { fetchAllPages } from "./fetch-all-pages";

function makePage(content: string[], totalPages: number): ApiPage<string> {
	return {
		content,
		totalElements: 0,
		totalPages,
		size: content.length,
		number: 0,
	};
}

describe("fetchAllPages", () => {
	it("busca todas as páginas e concatena o conteúdo", async () => {
		const pages = [
			makePage(["a", "b"], 3),
			makePage(["c", "d"], 3),
			makePage(["e"], 3),
		];
		const fetchPage = vi.fn(async (page: number) => pages[page]);

		const result = await fetchAllPages(fetchPage);

		expect(result).toEqual(["a", "b", "c", "d", "e"]);
		expect(fetchPage).toHaveBeenCalledTimes(3);
		expect(fetchPage.mock.calls.map(([p]) => p)).toEqual([0, 1, 2]);
	});

	it("faz uma única chamada quando há só uma página", async () => {
		const fetchPage = vi.fn(async () => makePage(["x"], 1));

		await expect(fetchAllPages(fetchPage)).resolves.toEqual(["x"]);
		expect(fetchPage).toHaveBeenCalledTimes(1);
	});

	it("retorna lista vazia quando a API não tem registros", async () => {
		const fetchPage = vi.fn(async () => makePage([], 0));

		await expect(fetchAllPages(fetchPage)).resolves.toEqual([]);
		expect(fetchPage).toHaveBeenCalledTimes(1);
	});
});
