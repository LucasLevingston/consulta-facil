import { describe, expect, it } from "vitest";
import type { ApiPage } from "./api-page.schema";

describe("ApiPage type", () => {
	it("accepts valid page response", () => {
		const page: ApiPage<{ id: string; name: string }> = {
			content: [
				{ id: "1", name: "Item 1" },
				{ id: "2", name: "Item 2" },
			],
			totalElements: 100,
			totalPages: 10,
			size: 10,
			number: 0,
			first: true,
			last: false,
		};
		expect(page.content).toHaveLength(2);
		expect(page.totalElements).toBe(100);
	});

	it("accepts empty content array", () => {
		const page: ApiPage<{ id: string }> = {
			content: [],
			totalElements: 0,
			totalPages: 0,
			size: 10,
			number: 0,
		};
		expect(page.content).toHaveLength(0);
		expect(page.totalElements).toBe(0);
	});

	it("accepts optional first and last flags", () => {
		const page: ApiPage<string> = {
			content: ["item1", "item2"],
			totalElements: 2,
			totalPages: 1,
			size: 10,
			number: 0,
		};
		expect(page.first).toBeUndefined();
		expect(page.last).toBeUndefined();
	});

	it("accepts pagination on middle page", () => {
		const page: ApiPage<{ id: number }> = {
			content: [{ id: 1 }, { id: 2 }],
			totalElements: 100,
			totalPages: 10,
			size: 10,
			number: 5,
			first: false,
			last: false,
		};
		expect(page.number).toBe(5);
		expect(page.first).toBe(false);
		expect(page.last).toBe(false);
	});

	it("accepts last page indicator", () => {
		const page: ApiPage<{ id: string }> = {
			content: [{ id: "1" }],
			totalElements: 11,
			totalPages: 2,
			size: 10,
			number: 1,
			first: false,
			last: true,
		};
		expect(page.last).toBe(true);
		expect(page.number).toBe(1);
	});

	it("handles single item page", () => {
		const page: ApiPage<{ title: string }> = {
			content: [{ title: "Only Item" }],
			totalElements: 1,
			totalPages: 1,
			size: 10,
			number: 0,
			first: true,
			last: true,
		};
		expect(page.content).toHaveLength(1);
		expect(page.first).toBe(true);
		expect(page.last).toBe(true);
	});

	it("accepts complex object types in content", () => {
		interface User {
			id: string;
			name: string;
			email: string;
			age: number;
		}
		const page: ApiPage<User> = {
			content: [
				{ id: "1", name: "John", email: "john@example.com", age: 30 },
				{ id: "2", name: "Jane", email: "jane@example.com", age: 28 },
			],
			totalElements: 50,
			totalPages: 5,
			size: 10,
			number: 0,
			first: true,
			last: false,
		};
		expect(page.content[0].email).toBe("john@example.com");
		expect(page.content[1].age).toBe(28);
	});

	it("preserves content order", () => {
		const page: ApiPage<{ priority: number }> = {
			content: [{ priority: 3 }, { priority: 1 }, { priority: 2 }],
			totalElements: 3,
			totalPages: 1,
			size: 10,
			number: 0,
		};
		expect(page.content[0].priority).toBe(3);
		expect(page.content[1].priority).toBe(1);
		expect(page.content[2].priority).toBe(2);
	});

	it("accepts large page numbers", () => {
		const page: ApiPage<string> = {
			content: ["data"],
			totalElements: 1000000,
			totalPages: 100000,
			size: 10,
			number: 99999,
		};
		expect(page.number).toBe(99999);
		expect(page.totalPages).toBe(100000);
	});
});
