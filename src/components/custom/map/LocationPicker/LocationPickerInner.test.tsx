import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import LocationPickerInner from "./LocationPickerInner";

vi.mock("leaflet/dist/leaflet.css", () => ({}));

vi.mock("leaflet", () => ({
	default: {
		icon: vi.fn((config) => ({
			...config,
			_imagePath: "",
		})),
	},
	icon: vi.fn((config) => ({
		...config,
		_imagePath: "",
	})),
}));

vi.mock("react-leaflet", () => ({
	MapContainer: ({ children, center, zoom }: unknown) => (
		<div
			data-testid="map-container"
			data-center={JSON.stringify(center)}
			data-zoom={zoom}
		>
			{children}
		</div>
	),
	TileLayer: ({ attribution: _attribution, url: _url }: unknown) => (
		<div data-testid="tile-layer" />
	),
	Marker: ({ position }: { position: number[] }) => (
		<div data-testid="marker" data-position={JSON.stringify(position)} />
	),
}));

vi.mock("./ClickHandler", () => ({
	ClickHandler: ({ onLocationSelect: _onLocationSelect }: unknown) => (
		<div data-testid="click-handler" />
	),
}));

describe("LocationPickerInner", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders map container", () => {
		render(
			<LocationPickerInner
				lat={-23.5505}
				lng={-46.6333}
				onLocationSelect={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("map-container")).toBeInTheDocument();
	});

	it("renders tile layer", () => {
		render(
			<LocationPickerInner
				lat={-23.5505}
				lng={-46.6333}
				onLocationSelect={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("tile-layer")).toBeInTheDocument();
	});

	it("renders click handler component", () => {
		render(
			<LocationPickerInner
				lat={-23.5505}
				lng={-46.6333}
				onLocationSelect={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("click-handler")).toBeInTheDocument();
	});

	it("renders marker when coordinates are provided", () => {
		render(
			<LocationPickerInner
				lat={-23.5505}
				lng={-46.6333}
				onLocationSelect={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("marker")).toBeInTheDocument();
		expect(screen.getByTestId("marker")).toHaveAttribute(
			"data-position",
			JSON.stringify([-23.5505, -46.6333]),
		);
	});

	it("does not render marker when coordinates are null", () => {
		render(
			<LocationPickerInner lat={null} lng={null} onLocationSelect={vi.fn()} />,
		);
		expect(screen.queryByTestId("marker")).not.toBeInTheDocument();
	});

	it("uses provided center when coordinates are given", () => {
		render(
			<LocationPickerInner
				lat={-23.5505}
				lng={-46.6333}
				onLocationSelect={vi.fn()}
			/>,
		);
		const mapContainer = screen.getByTestId("map-container");
		expect(mapContainer).toHaveAttribute(
			"data-center",
			JSON.stringify([-23.5505, -46.6333]),
		);
	});

	it("uses default center when coordinates are null", () => {
		render(
			<LocationPickerInner lat={null} lng={null} onLocationSelect={vi.fn()} />,
		);
		const mapContainer = screen.getByTestId("map-container");
		expect(mapContainer).toHaveAttribute(
			"data-center",
			JSON.stringify([-15.8, -47.9]),
		);
	});
});
