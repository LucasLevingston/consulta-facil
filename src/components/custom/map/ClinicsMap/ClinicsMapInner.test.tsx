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

import ClinicsMapInner from "./ClinicsMapInner";

describe("ClinicsMapInner", () => {
	const baseClinic = {
		id: "clinic-1",
		name: "Clínica Saúde",
		city: "São Paulo",
		state: "SP",
		latitude: -23.5505,
		longitude: -46.6333,
		address: "Rua das Flores, 100",
		members: [],
		imageUrl: null,
		description: "Clínica especializada",
	};

	it("renders map container with default center when no clinics with location", () => {
		const clinicsNoLocation = [
			{
				...baseClinic,
				latitude: null,
				longitude: null,
			},
		];
		const { getByTestId } = render(
			<ClinicsMapInner clinics={clinicsNoLocation as never} />,
		);
		const mapContainer = getByTestId("map-container");
		expect(mapContainer).toHaveAttribute("data-center", "[-15.8,-47.9]");
	});

	it("renders map container with custom center", () => {
		const customCenter: [number, number] = [-10, -50];
		const { getByTestId } = render(
			<ClinicsMapInner clinics={[]} center={customCenter} />,
		);
		const mapContainer = getByTestId("map-container");
		expect(mapContainer).toHaveAttribute("data-center", "[-10,-50]");
	});

	it("renders map container with custom zoom level", () => {
		const { getByTestId } = render(<ClinicsMapInner clinics={[]} zoom={10} />);
		const mapContainer = getByTestId("map-container");
		expect(mapContainer).toHaveAttribute("data-zoom", "10");
	});

	it("renders tile layer with OpenStreetMap attribution", () => {
		const { getByTestId } = render(<ClinicsMapInner clinics={[]} />);
		const tileLayer = getByTestId("tile-layer");
		expect(tileLayer).toHaveAttribute("data-attribution");
		expect(tileLayer.getAttribute("data-attribution")).toContain(
			"OpenStreetMap",
		);
	});

	it("renders markers for clinics with location", () => {
		const clinics = [
			baseClinic,
			{ ...baseClinic, id: "clinic-2", latitude: -23.4, longitude: -46.5 },
		];
		const { getAllByTestId } = render(
			<ClinicsMapInner clinics={clinics as never} />,
		);
		const markers = getAllByTestId("marker");
		expect(markers).toHaveLength(2);
	});

	it("filters out clinics without location data", () => {
		const clinics = [
			baseClinic,
			{
				...baseClinic,
				id: "clinic-2",
				latitude: null,
				longitude: null,
			},
		];
		const { getAllByTestId } = render(
			<ClinicsMapInner clinics={clinics as never} />,
		);
		const markers = getAllByTestId("marker");
		expect(markers).toHaveLength(1);
	});

	it("renders popup with clinic information", () => {
		const { getByTestId, getByText } = render(
			<ClinicsMapInner clinics={[baseClinic as never]} />,
		);
		const popup = getByTestId("popup");
		expect(popup).toBeInTheDocument();
		expect(getByText("Clínica Saúde")).toBeInTheDocument();
	});

	it("renders clinic city and state in popup", () => {
		const { getByText } = render(
			<ClinicsMapInner clinics={[baseClinic as never]} />,
		);
		expect(getByText(/São Paulo.*SP/)).toBeInTheDocument();
	});

	it("renders clinic address in popup when provided", () => {
		const { getByText } = render(
			<ClinicsMapInner clinics={[baseClinic as never]} />,
		);
		expect(getByText("Rua das Flores, 100")).toBeInTheDocument();
	});

	it("renders member count in popup when members exist", () => {
		const clinicWithMembers = {
			...baseClinic,
			members: [
				{ professionalProfileId: "p-1", specialty: "Cardiologia" },
				{ professionalProfileId: "p-2", specialty: "Ortopedia" },
			],
		};
		const { getByText } = render(
			<ClinicsMapInner clinics={[clinicWithMembers as never]} />,
		);
		expect(getByText(/profissional/)).toBeInTheDocument();
	});

	it("renders member count in popup for single member", () => {
		const clinicWithMember = {
			...baseClinic,
			members: [{ professionalProfileId: "p-1", specialty: "Cardiologia" }],
		};
		const { getByText } = render(
			<ClinicsMapInner clinics={[clinicWithMember as never]} />,
		);
		expect(getByText(/profissional/)).toBeInTheDocument();
	});

	it("sets map center to first clinic with location", () => {
		const clinics = [
			{
				...baseClinic,
				id: "clinic-1",
				latitude: -23.5505,
				longitude: -46.6333,
			},
			{ ...baseClinic, id: "clinic-2", latitude: -23.4, longitude: -46.5 },
		];
		const { getByTestId } = render(
			<ClinicsMapInner clinics={clinics as never} />,
		);
		const mapContainer = getByTestId("map-container");
		expect(mapContainer).toHaveAttribute("data-center", "[-23.5505,-46.6333]");
	});

	it("renders empty map when no clinics provided", () => {
		const { getByTestId, queryAllByTestId } = render(
			<ClinicsMapInner clinics={[]} />,
		);
		expect(getByTestId("map-container")).toBeInTheDocument();
		expect(queryAllByTestId("marker")).toHaveLength(0);
	});
});
