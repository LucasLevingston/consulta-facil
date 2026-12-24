import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("leaflet", () => ({
	default: {
		icon: vi.fn(() => ({
			iconUrl: "mock-icon-url",
			iconSize: [25, 41],
		})),
	},
}));

vi.mock("react-leaflet", () => ({
	MapContainer: ({
		children,
		center,
		zoom,
	}: {
		children: React.ReactNode;
		center: [number, number];
		zoom: number;
	}) => (
		<div
			data-testid="map-container"
			data-center={JSON.stringify(center)}
			data-zoom={zoom}
		>
			{children}
		</div>
	),
	TileLayer: ({ attribution }: { attribution: string }) => (
		<div data-testid="tile-layer" data-attribution={attribution} />
	),
	Marker: ({
		position,
		icon: _icon,
		children,
	}: {
		position: [number, number];
		icon: unknown;
		children: React.ReactNode;
	}) => (
		<div data-testid="marker" data-position={JSON.stringify(position)}>
			{children}
		</div>
	),
	Popup: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="popup">{children}</div>
	),
}));

vi.mock("@/utils/constants/profession-specialties", () => ({
	SPECIALTY_LABELS: {
		CARDIOLOGY: "Cardiologia",
		ORTHOPEDIC: "Ortopedia",
		NEUROLOGY: "Neurologia",
	},
}));

import ProfessionalsMapInner from "./ProfessionalsMapInner";
import type { ProfessionalsMapInnerProps } from "./ProfessionalsMapInner.types";

describe("ProfessionalsMapInner", () => {
	const baseProfessional = {
		id: "prof-1",
		name: "Dr. João Silva",
		specialty: "CARDIOLOGY",
		city: "São Paulo",
		state: "SP",
		latitude: -23.5505,
		longitude: -46.6333,
		clinicName: "Clínica Saúde",
	};

	it("renders map container with default center when no professionals with location", () => {
		const profsNoLocation = [
			{
				...baseProfessional,
				latitude: null,
				longitude: null,
			},
		];
		const { getByTestId } = render(
			<ProfessionalsMapInner professionals={profsNoLocation as never} />,
		);
		const mapContainer = getByTestId("map-container");
		expect(mapContainer).toHaveAttribute("data-center", "[-15.8,-47.9]");
	});

	it("renders map container with custom center", () => {
		const customCenter: [number, number] = [-10, -50];
		const { getByTestId } = render(
			<ProfessionalsMapInner professionals={[]} center={customCenter} />,
		);
		const mapContainer = getByTestId("map-container");
		expect(mapContainer).toHaveAttribute("data-center", "[-10,-50]");
	});

	it("renders map container with custom zoom level", () => {
		const { getByTestId } = render(
			<ProfessionalsMapInner professionals={[]} zoom={10} />,
		);
		const mapContainer = getByTestId("map-container");
		expect(mapContainer).toHaveAttribute("data-zoom", "10");
	});

	it("renders tile layer with OpenStreetMap attribution", () => {
		const { getByTestId } = render(
			<ProfessionalsMapInner professionals={[]} />,
		);
		const tileLayer = getByTestId("tile-layer");
		expect(tileLayer).toHaveAttribute("data-attribution");
		expect(tileLayer.getAttribute("data-attribution")).toContain(
			"OpenStreetMap",
		);
	});

	it("renders markers for professionals with location", () => {
		const professionals = [
			baseProfessional,
			{
				...baseProfessional,
				id: "prof-2",
				latitude: -23.4,
				longitude: -46.5,
			},
		];
		const { getAllByTestId } = render(
			<ProfessionalsMapInner professionals={professionals as never} />,
		);
		const markers = getAllByTestId("marker");
		expect(markers).toHaveLength(2);
	});

	it("filters out professionals without location data", () => {
		const professionals = [
			baseProfessional,
			{
				...baseProfessional,
				id: "prof-2",
				latitude: null,
				longitude: null,
			},
		];
		const { getAllByTestId } = render(
			<ProfessionalsMapInner professionals={professionals as never} />,
		);
		const markers = getAllByTestId("marker");
		expect(markers).toHaveLength(1);
	});

	it("renders popup with professional information", () => {
		const { getByTestId, getByText } = render(
			<ProfessionalsMapInner professionals={[baseProfessional as never]} />,
		);
		const popup = getByTestId("popup");
		expect(popup).toBeInTheDocument();
		expect(getByText("Dr. João Silva")).toBeInTheDocument();
	});

	it("renders specialty label from constants when available", () => {
		const { getByText } = render(
			<ProfessionalsMapInner professionals={[baseProfessional as never]} />,
		);
		expect(getByText("Cardiologia")).toBeInTheDocument();
	});

	it("renders raw specialty when label not available", () => {
		const profUnknownSpecialty = {
			...baseProfessional,
			specialty: "UNKNOWN_SPEC",
		};
		const { getByText } = render(
			<ProfessionalsMapInner professionals={[profUnknownSpecialty as never]} />,
		);
		expect(getByText("UNKNOWN_SPEC")).toBeInTheDocument();
	});

	it("renders clinic name in popup when provided", () => {
		const { getByText } = render(
			<ProfessionalsMapInner professionals={[baseProfessional as never]} />,
		);
		expect(getByText("Clínica Saúde")).toBeInTheDocument();
	});

	it("renders professional city and state in popup", () => {
		const { getByText } = render(
			<ProfessionalsMapInner professionals={[baseProfessional as never]} />,
		);
		expect(getByText(/São Paulo.*SP/)).toBeInTheDocument();
	});

	it("renders city without state when state is null", () => {
		const profNoState = {
			...baseProfessional,
			state: null,
		};
		const { getByText } = render(
			<ProfessionalsMapInner professionals={[profNoState as never]} />,
		);
		expect(getByText("São Paulo")).toBeInTheDocument();
	});

	it("sets map center to first professional with location", () => {
		const professionals = [
			{
				...baseProfessional,
				id: "prof-1",
				latitude: -23.5505,
				longitude: -46.6333,
			},
			{
				...baseProfessional,
				id: "prof-2",
				latitude: -23.4,
				longitude: -46.5,
			},
		];
		const { getByTestId } = render(
			<ProfessionalsMapInner professionals={professionals as never} />,
		);
		const mapContainer = getByTestId("map-container");
		expect(mapContainer).toHaveAttribute("data-center", "[-23.5505,-46.6333]");
	});

	it("renders empty map when no professionals provided", () => {
		const { getByTestId, queryAllByTestId } = render(
			<ProfessionalsMapInner professionals={[]} />,
		);
		expect(getByTestId("map-container")).toBeInTheDocument();
		expect(queryAllByTestId("marker")).toHaveLength(0);
	});

	it("handles undefined latitude and longitude gracefully", () => {
		const profUndefinedCoords = {
			...baseProfessional,
			latitude: undefined,
			longitude: undefined,
		};
		const { queryAllByTestId } = render(
			<ProfessionalsMapInner professionals={[profUndefinedCoords as never]} />,
		);
		expect(queryAllByTestId("marker")).toHaveLength(0);
	});
});
