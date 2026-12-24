import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/professionals/professionals.api", () => ({
	professionalsListingApi: {
		getAll: vi.fn(),
		getById: vi.fn(),
		searchBySpecialty: vi.fn(),
		getNearby: vi.fn(),
		getRatings: vi.fn(),
	},
}));

import { professionalsListingApi } from "@/lib/api/professionals/professionals.api";
import { professionalsListingRepository } from "./professionals-listing.repository";

describe("professionalsListingRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("getAll calls api with default parameters", async () => {
		const mockPage = {
			content: [],
			totalElements: 0,
			totalPages: 0,
			size: 12,
			number: 0,
		};
		vi.mocked(professionalsListingApi.getAll).mockResolvedValue(
			mockPage as never,
		);

		const result = await professionalsListingRepository.getAll();

		expect(professionalsListingApi.getAll).toHaveBeenCalledWith(
			0,
			12,
			undefined,
			undefined,
			undefined,
			undefined,
		);
		expect(result).toEqual(mockPage);
	});

	it("getAll calls api with custom page and size", async () => {
		const mockPage = {
			content: [],
			totalElements: 0,
			totalPages: 0,
			size: 20,
			number: 1,
		};
		vi.mocked(professionalsListingApi.getAll).mockResolvedValue(
			mockPage as never,
		);

		const result = await professionalsListingRepository.getAll(1, 20);

		expect(professionalsListingApi.getAll).toHaveBeenCalledWith(
			1,
			20,
			undefined,
			undefined,
			undefined,
			undefined,
		);
		expect(result.size).toBe(20);
	});

	it("getAll with filters", async () => {
		vi.mocked(professionalsListingApi.getAll).mockResolvedValue({
			content: [],
			totalElements: 0,
			totalPages: 0,
			size: 12,
			number: 0,
		} as never);

		await professionalsListingRepository.getAll(
			0,
			12,
			"DENTIST",
			"GENERAL",
			"João",
			"Limpeza",
		);

		expect(professionalsListingApi.getAll).toHaveBeenCalledWith(
			0,
			12,
			"DENTIST",
			"GENERAL",
			"João",
			"Limpeza",
		);
	});

	it("getById calls api with professional id", async () => {
		const mockProfessional = {
			id: "prof-001",
			name: "Dr. Silva",
			specialties: ["CARDIOLOGY"],
		};
		vi.mocked(professionalsListingApi.getById).mockResolvedValue(
			mockProfessional as never,
		);

		const result = await professionalsListingRepository.getById("prof-001");

		expect(professionalsListingApi.getById).toHaveBeenCalledWith("prof-001");
		expect(result).toEqual(mockProfessional);
	});

	it("searchBySpecialty with default pagination", async () => {
		const mockPage = {
			content: [],
			totalElements: 0,
			totalPages: 0,
			size: 20,
			number: 0,
		};
		vi.mocked(professionalsListingApi.searchBySpecialty).mockResolvedValue(
			mockPage as never,
		);

		const result =
			await professionalsListingRepository.searchBySpecialty("CARDIOLOGY");

		expect(professionalsListingApi.searchBySpecialty).toHaveBeenCalledWith(
			"CARDIOLOGY",
			0,
			20,
		);
		expect(result).toEqual(mockPage);
	});

	it("searchBySpecialty with custom pagination", async () => {
		const mockPage = {
			content: [],
			totalElements: 0,
			totalPages: 0,
			size: 50,
			number: 2,
		};
		vi.mocked(professionalsListingApi.searchBySpecialty).mockResolvedValue(
			mockPage as never,
		);

		const _result = await professionalsListingRepository.searchBySpecialty(
			"NEUROLOGY",
			2,
			50,
		);

		expect(professionalsListingApi.searchBySpecialty).toHaveBeenCalledWith(
			"NEUROLOGY",
			2,
			50,
		);
	});

	it("getNearby calls api with coordinates", async () => {
		const mockProfessionals = [
			{ id: "prof-001", name: "Dr. Near" },
			{ id: "prof-002", name: "Dr. Close" },
		];
		vi.mocked(professionalsListingApi.getNearby).mockResolvedValue(
			mockProfessionals as never,
		);

		const result = await professionalsListingRepository.getNearby(
			-23.5505,
			-46.6333,
		);

		expect(professionalsListingApi.getNearby).toHaveBeenCalledWith(
			-23.5505,
			-46.6333,
			50,
			undefined,
			undefined,
		);
		expect(result).toEqual(mockProfessionals);
	});

	it("getNearby with custom radius and filters", async () => {
		vi.mocked(professionalsListingApi.getNearby).mockResolvedValue([] as never);

		await professionalsListingRepository.getNearby(
			-23.5505,
			-46.6333,
			100,
			"CARDIOLOGY",
			"DOCTOR",
		);

		expect(professionalsListingApi.getNearby).toHaveBeenCalledWith(
			-23.5505,
			-46.6333,
			100,
			"CARDIOLOGY",
			"DOCTOR",
		);
	});

	it("getRatings calls api with professional id", async () => {
		const mockRatings = {
			averageRating: 4.5,
			totalReviews: 100,
			ratingDistribution: { 5: 80, 4: 15, 3: 3, 2: 1, 1: 1 },
		};
		vi.mocked(professionalsListingApi.getRatings).mockResolvedValue(
			mockRatings as never,
		);

		const result = await professionalsListingRepository.getRatings("prof-001");

		expect(professionalsListingApi.getRatings).toHaveBeenCalledWith("prof-001");
		expect(result).toEqual(mockRatings);
	});

	it("propagates api errors", async () => {
		const error = new Error("API Error");
		vi.mocked(professionalsListingApi.getAll).mockRejectedValue(error);

		await expect(professionalsListingRepository.getAll()).rejects.toThrow(
			"API Error",
		);
	});

	it("all methods can be called independently", async () => {
		vi.mocked(professionalsListingApi.getAll).mockResolvedValue({
			content: [],
			totalElements: 0,
			totalPages: 0,
			size: 12,
			number: 0,
		} as never);
		vi.mocked(professionalsListingApi.getById).mockResolvedValue({} as never);
		vi.mocked(professionalsListingApi.getRatings).mockResolvedValue(
			{} as never,
		);

		await professionalsListingRepository.getAll();
		await professionalsListingRepository.getById("prof-001");
		await professionalsListingRepository.getRatings("prof-001");

		expect(professionalsListingApi.getAll).toHaveBeenCalledTimes(1);
		expect(professionalsListingApi.getById).toHaveBeenCalledTimes(1);
		expect(professionalsListingApi.getRatings).toHaveBeenCalledTimes(1);
	});

	it("getNearby returns empty array", async () => {
		vi.mocked(professionalsListingApi.getNearby).mockResolvedValue([] as never);

		const result = await professionalsListingRepository.getNearby(0, 0, 1);

		expect(result).toEqual([]);
	});
});
