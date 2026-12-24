import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/billing/feature.api", () => ({
	featureApi: {
		listAll: vi.fn(),
		create: vi.fn(),
		update: vi.fn(),
		delete: vi.fn(),
	},
}));

vi.mock("@/lib/api/billing/system-fee.api", () => ({
	systemFeeApi: {
		listAll: vi.fn(),
		update: vi.fn(),
	},
}));

import { featureApi } from "@/lib/api/billing/feature.api";
import { systemFeeApi } from "@/lib/api/billing/system-fee.api";
import { billingContentRepository } from "./billing-content.repository";

const mockFeatureListAll = vi.mocked(featureApi.listAll);
const mockFeatureCreate = vi.mocked(featureApi.create);
const mockFeatureUpdate = vi.mocked(featureApi.update);
const mockFeatureDelete = vi.mocked(featureApi.delete);
const mockSystemFeeListAll = vi.mocked(systemFeeApi.listAll);
const mockSystemFeeUpdate = vi.mocked(systemFeeApi.update);

const mockFeature = {
	id: "feat-1",
	name: "Premium Feature",
	price: 29.99,
	active: true,
};

const mockSystemFee = {
	id: "fee-1",
	percentage: 10,
	fixedAmount: 0.5,
};

describe("billingContentRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("listFeatures", () => {
		it("should fetch all features", async () => {
			mockFeatureListAll.mockResolvedValueOnce([mockFeature]);
			const result = await billingContentRepository.listFeatures();
			expect(mockFeatureListAll).toHaveBeenCalled();
			expect(result).toEqual([mockFeature]);
		});

		it("should return empty array when no features exist", async () => {
			mockFeatureListAll.mockResolvedValueOnce([]);
			const result = await billingContentRepository.listFeatures();
			expect(result).toEqual([]);
		});

		it("should handle API errors", async () => {
			mockFeatureListAll.mockRejectedValueOnce(
				new Error("Failed to fetch features"),
			);
			await expect(billingContentRepository.listFeatures()).rejects.toThrow(
				"Failed to fetch features",
			);
		});

		it("should return multiple features", async () => {
			const features = [
				{ ...mockFeature, id: "feat-1", name: "Feature 1" },
				{ ...mockFeature, id: "feat-2", name: "Feature 2" },
				{ ...mockFeature, id: "feat-3", name: "Feature 3" },
			];
			mockFeatureListAll.mockResolvedValueOnce(features);
			const result = await billingContentRepository.listFeatures();
			expect(result).toHaveLength(3);
		});
	});

	describe("createFeature", () => {
		it("should create a feature with provided data", async () => {
			const createData = { name: "New Feature", price: 19.99 };
			mockFeatureCreate.mockResolvedValueOnce(mockFeature);
			const result = await billingContentRepository.createFeature(
				createData as never,
			);
			expect(mockFeatureCreate).toHaveBeenCalledWith(createData);
			expect(result).toEqual(mockFeature);
		});

		it("should return created feature with id", async () => {
			const createData = { name: "Test Feature", price: 9.99 };
			mockFeatureCreate.mockResolvedValueOnce({
				...mockFeature,
				id: "feat-new",
			});
			const result = await billingContentRepository.createFeature(
				createData as never,
			);
			expect(result.id).toBe("feat-new");
		});

		it("should handle creation errors", async () => {
			const createData = { name: "Invalid", price: -10 };
			mockFeatureCreate.mockRejectedValueOnce(
				new Error("Invalid feature data"),
			);
			await expect(
				billingContentRepository.createFeature(createData as never),
			).rejects.toThrow("Invalid feature data");
		});
	});

	describe("updateFeature", () => {
		it("should update feature with id and data", async () => {
			const updateData = { price: 39.99 };
			mockFeatureUpdate.mockResolvedValueOnce({
				...mockFeature,
				price: 39.99,
			});
			const result = await billingContentRepository.updateFeature(
				"feat-1",
				updateData as never,
			);
			expect(mockFeatureUpdate).toHaveBeenCalledWith("feat-1", updateData);
			expect(result.price).toBe(39.99);
		});

		it("should return updated feature", async () => {
			const updateData = { name: "Updated Name" };
			mockFeatureUpdate.mockResolvedValueOnce({
				...mockFeature,
				name: "Updated Name",
			});
			const result = await billingContentRepository.updateFeature(
				"feat-1",
				updateData as never,
			);
			expect(result.name).toBe("Updated Name");
		});

		it("should handle update errors", async () => {
			mockFeatureUpdate.mockRejectedValueOnce(new Error("Feature not found"));
			await expect(
				billingContentRepository.updateFeature("invalid-id", {} as never),
			).rejects.toThrow("Feature not found");
		});
	});

	describe("deleteFeature", () => {
		it("should delete feature by id", async () => {
			mockFeatureDelete.mockResolvedValueOnce(undefined);
			await billingContentRepository.deleteFeature("feat-1");
			expect(mockFeatureDelete).toHaveBeenCalledWith("feat-1");
		});

		it("should handle deletion errors", async () => {
			mockFeatureDelete.mockRejectedValueOnce(
				new Error("Cannot delete feature"),
			);
			await expect(
				billingContentRepository.deleteFeature("feat-1"),
			).rejects.toThrow("Cannot delete feature");
		});
	});

	describe("listSystemFees", () => {
		it("should fetch all system fees", async () => {
			mockSystemFeeListAll.mockResolvedValueOnce([mockSystemFee]);
			const result = await billingContentRepository.listSystemFees();
			expect(mockSystemFeeListAll).toHaveBeenCalled();
			expect(result).toEqual([mockSystemFee]);
		});

		it("should return empty array when no fees exist", async () => {
			mockSystemFeeListAll.mockResolvedValueOnce([]);
			const result = await billingContentRepository.listSystemFees();
			expect(result).toEqual([]);
		});

		it("should handle API errors", async () => {
			mockSystemFeeListAll.mockRejectedValueOnce(
				new Error("Failed to fetch fees"),
			);
			await expect(billingContentRepository.listSystemFees()).rejects.toThrow(
				"Failed to fetch fees",
			);
		});
	});

	describe("updateSystemFee", () => {
		it("should update system fee with id and data", async () => {
			const updateData = { percentage: 15 };
			mockSystemFeeUpdate.mockResolvedValueOnce({
				...mockSystemFee,
				percentage: 15,
			});
			const result = await billingContentRepository.updateSystemFee(
				"fee-1",
				updateData as never,
			);
			expect(mockSystemFeeUpdate).toHaveBeenCalledWith("fee-1", updateData);
			expect(result.percentage).toBe(15);
		});

		it("should return updated system fee", async () => {
			const updateData = { fixedAmount: 1.0 };
			mockSystemFeeUpdate.mockResolvedValueOnce({
				...mockSystemFee,
				fixedAmount: 1.0,
			});
			const result = await billingContentRepository.updateSystemFee(
				"fee-1",
				updateData as never,
			);
			expect(result.fixedAmount).toBe(1.0);
		});

		it("should handle update errors", async () => {
			mockSystemFeeUpdate.mockRejectedValueOnce(
				new Error("System fee not found"),
			);
			await expect(
				billingContentRepository.updateSystemFee("invalid-id", {} as never),
			).rejects.toThrow("System fee not found");
		});
	});
});
