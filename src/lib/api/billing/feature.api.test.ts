import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/api", () => ({
	api: {
		get: vi.fn(),
		post: vi.fn(),
		patch: vi.fn(),
		delete: vi.fn(),
	},
}));

import { api } from "@/config/api";
import { featureApi } from "./feature.api";

describe("featureApi", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("listAll calls api get", async () => {
		const mockFeatures = [
			{ id: "feat-001", name: "Feature 1", enabled: true },
			{ id: "feat-002", name: "Feature 2", enabled: false },
		];
		vi.mocked(api.get).mockResolvedValue({ data: mockFeatures } as never);

		const result = await featureApi.listAll();

		expect(api.get).toHaveBeenCalledWith("/admin/billing/features");
		expect(api.get).toHaveBeenCalledTimes(1);
		expect(result).toEqual(mockFeatures);
	});

	it("listAll returns empty array", async () => {
		vi.mocked(api.get).mockResolvedValue({ data: [] } as never);

		const result = await featureApi.listAll();

		expect(result).toEqual([]);
		expect(result).toHaveLength(0);
	});

	it("getById calls api get with feature id", async () => {
		const mockFeature = {
			id: "feat-001",
			name: "Premium Feature",
			enabled: true,
			description: "A premium feature",
		};
		vi.mocked(api.get).mockResolvedValue({ data: mockFeature } as never);

		const result = await featureApi.getById("feat-001");

		expect(api.get).toHaveBeenCalledWith("/admin/billing/features/feat-001");
		expect(result).toEqual(mockFeature);
	});

	it("create calls api post with data", async () => {
		const createData = {
			name: "New Feature",
			enabled: true,
			description: "A new feature",
		};
		const mockResponse = {
			id: "feat-new",
			...createData,
		};
		vi.mocked(api.post).mockResolvedValue({ data: mockResponse } as never);

		const result = await featureApi.create(createData as never);

		expect(api.post).toHaveBeenCalledWith(
			"/admin/billing/features",
			createData,
		);
		expect(result).toEqual(mockResponse);
	});

	it("update calls api patch with id and data", async () => {
		const updateData = {
			name: "Updated Feature",
			enabled: false,
		};
		const mockResponse = {
			id: "feat-001",
			...updateData,
		};
		vi.mocked(api.patch).mockResolvedValue({ data: mockResponse } as never);

		const result = await featureApi.update("feat-001", updateData as never);

		expect(api.patch).toHaveBeenCalledWith(
			"/admin/billing/features/feat-001",
			updateData,
		);
		expect(result).toEqual(mockResponse);
	});

	it("delete calls api delete with feature id", async () => {
		vi.mocked(api.delete).mockResolvedValue(undefined as never);

		await featureApi.delete("feat-001");

		expect(api.delete).toHaveBeenCalledWith("/admin/billing/features/feat-001");
	});

	it("all methods can be called independently", async () => {
		vi.mocked(api.get).mockResolvedValue({ data: [] } as never);
		vi.mocked(api.post).mockResolvedValue({ data: {} } as never);
		vi.mocked(api.patch).mockResolvedValue({ data: {} } as never);
		vi.mocked(api.delete).mockResolvedValue(undefined as never);

		await featureApi.listAll();
		await featureApi.getById("feat-001");
		await featureApi.create({} as never);
		await featureApi.update("feat-001", {} as never);
		await featureApi.delete("feat-001");

		expect(api.get).toHaveBeenCalledTimes(2);
		expect(api.post).toHaveBeenCalledTimes(1);
		expect(api.patch).toHaveBeenCalledTimes(1);
		expect(api.delete).toHaveBeenCalledTimes(1);
	});

	it("listAll propagates api errors", async () => {
		const error = new Error("API Error");
		vi.mocked(api.get).mockRejectedValue(error);

		await expect(featureApi.listAll()).rejects.toThrow("API Error");
	});

	it("create propagates api errors", async () => {
		const error = new Error("Creation failed");
		vi.mocked(api.post).mockRejectedValue(error);

		await expect(featureApi.create({} as never)).rejects.toThrow(
			"Creation failed",
		);
	});

	it("update propagates api errors", async () => {
		const error = new Error("Update failed");
		vi.mocked(api.patch).mockRejectedValue(error);

		await expect(featureApi.update("feat-001", {} as never)).rejects.toThrow(
			"Update failed",
		);
	});

	it("delete propagates api errors", async () => {
		const error = new Error("Deletion failed");
		vi.mocked(api.delete).mockRejectedValue(error);

		await expect(featureApi.delete("feat-001")).rejects.toThrow(
			"Deletion failed",
		);
	});
});
