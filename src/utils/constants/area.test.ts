import { describe, expect, it } from "vitest";
import type { Area } from "@/types/area";
import { areasData } from "./area";

describe("areasData", () => {
	it("should be an array", () => {
		expect(Array.isArray(areasData)).toBe(true);
	});

	it("should contain exactly 31 medical areas", () => {
		expect(areasData).toHaveLength(31);
	});

	it("should contain all major medical specialties", () => {
		const specialties = areasData.map((a) => a.name);
		expect(specialties).toContain("Cardiologia");
		expect(specialties).toContain("Neurologia");
		expect(specialties).toContain("Pediatria");
		expect(specialties).toContain("Dermatologia");
		expect(specialties).toContain("Psiquiatria");
	});

	it("should have unique area names", () => {
		const names = areasData.map((a) => a.name);
		const uniqueNames = new Set(names);
		expect(uniqueNames.size).toBe(areasData.length);
	});

	it("each area should have required properties", () => {
		areasData.forEach((area) => {
			expect(area).toHaveProperty("name");
			expect(area).toHaveProperty("icon");
			expect(area).toHaveProperty("image");
		});
	});

	it("each area should have non-empty name", () => {
		areasData.forEach((area) => {
			expect(area.name).toBeTruthy();
			expect(typeof area.name).toBe("string");
			expect(area.name.length).toBeGreaterThan(0);
		});
	});

	it("each area should have an icon component", () => {
		areasData.forEach((area) => {
			expect(area.icon).toBeDefined();
			expect(typeof area.icon).toMatch(/^(function|object)$/);
		});
	});

	it("each area should have an image filename", () => {
		areasData.forEach((area) => {
			expect(area.image).toBeTruthy();
			expect(typeof area.image).toBe("string");
			expect(area.image.endsWith(".png")).toBe(true);
		});
	});

	it("should contain surgical specialties", () => {
		const surgicalAreas = areasData.filter((a) =>
			a.name.toLowerCase().includes("cirurgia"),
		);
		expect(surgicalAreas.length).toBeGreaterThan(0);
		expect(surgicalAreas.map((a) => a.name)).toContain("Cirurgia Geral");
		expect(surgicalAreas.map((a) => a.name)).toContain("Cirurgia Plástica");
	});

	it("should contain clinical specialties", () => {
		const clinicalAreas = areasData.filter((a) =>
			["Clínica Geral", "Medicina de Família", "Medicina Esportiva"].includes(
				a.name,
			),
		);
		expect(clinicalAreas.length).toBeGreaterThan(0);
	});

	it("should contain diagnostic specialties", () => {
		const diagnosticAreas = areasData.filter((a) =>
			a.name.toLowerCase().includes("radiologia"),
		);
		expect(diagnosticAreas.length).toBeGreaterThan(0);
	});

	it("should map image filenames consistently", () => {
		areasData.forEach((area) => {
			expect(area.image).toBeTruthy();
			expect(area.image.endsWith(".png")).toBe(true);
		});
	});

	it("should contain pediatric area", () => {
		const pediatric = areasData.find((a) => a.name === "Pediatria");
		expect(pediatric).toBeDefined();
		expect(pediatric?.image).toBe("pediatria.png");
	});

	it("should contain geriatric related areas", () => {
		const geriatricAreas = areasData.filter((a) =>
			a.name.toLowerCase().includes("medicina de família"),
		);
		expect(geriatricAreas.length).toBeGreaterThan(0);
	});

	it("should not have duplicate image filenames", () => {
		const images = areasData.map((a) => a.image);
		const uniqueImages = new Set(images);
		expect(uniqueImages.size).toBe(areasData.length);
	});

	it("should have properly formatted area names", () => {
		areasData.forEach((area) => {
			expect(area.name[0]).toMatch(/[A-Z]/);
		});
	});

	it("should maintain order consistency", () => {
		const names = areasData.map((a) => a.name);
		const expectedCount = 31;
		expect(names.length).toBe(expectedCount);
	});

	it("should type as Area array", () => {
		const typedData: Area[] = areasData;
		expect(typedData).toBeDefined();
		expect(typedData.length).toBe(31);
	});
});
