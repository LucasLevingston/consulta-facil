import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	MapPin: () => null,
}));

vi.mock("next/dynamic", () => ({
	__esModule: true,
	default: (
		_loader: unknown,
		{
			loading,
		}: {
			loading: () => React.ReactNode;
		},
	) => {
		const LoadingComponent = loading;
		return LoadingComponent;
	},
}));

import { LocationPicker } from "./LocationPicker";
import type { LocationPickerProps } from "./LocationPicker.types";

describe("LocationPicker", () => {
	it("renderiza o texto de instrução", () => {
		const props: LocationPickerProps = {
			lat: null,
			lng: null,
			onLocationSelect: vi.fn(),
		};

		render(<LocationPicker {...props} />);
		expect(
			screen.getByText("Clique no mapa para definir a localização da clínica"),
		).toBeInTheDocument();
	});

	it("renderiza mensagem de carregamento do mapa", () => {
		const props: LocationPickerProps = {
			lat: null,
			lng: null,
			onLocationSelect: vi.fn(),
		};

		render(<LocationPicker {...props} />);
		expect(screen.getByText("Carregando mapa...")).toBeInTheDocument();
	});

	it("renderiza as coordenadas quando lat e lng são definidos", () => {
		const props: LocationPickerProps = {
			lat: -23.55052,
			lng: -46.633309,
			onLocationSelect: vi.fn(),
		};

		render(<LocationPicker {...props} />);
		expect(
			screen.getByText(/Coordenadas: -23\.550520, -46\.633309/),
		).toBeInTheDocument();
	});

	it("não renderiza coordenadas quando lat é null", () => {
		const props: LocationPickerProps = {
			lat: null,
			lng: -46.633309,
			onLocationSelect: vi.fn(),
		};

		render(<LocationPicker {...props} />);
		expect(screen.queryByText(/Coordenadas:/)).not.toBeInTheDocument();
	});

	it("renderiza com className customizado", () => {
		const customClass = "my-custom-class";
		const props: LocationPickerProps = {
			lat: -23.55052,
			lng: -46.633309,
			onLocationSelect: vi.fn(),
			className: customClass,
		};

		const { container } = render(<LocationPicker {...props} />);
		const element = container.firstChild as HTMLElement;
		expect(element.className).toContain(customClass);
	});
});
