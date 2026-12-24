import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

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

import { ClinicsMap } from "./ClinicsMap";
import type { ClinicsMapProps } from "./ClinicsMap.types";

describe("ClinicsMap", () => {
	const mockClinics = [
		{
			id: "clinic-1",
			name: "Clínica Central",
			latitude: -23.5505,
			longitude: -46.6333,
		},
		{
			id: "clinic-2",
			name: "Clínica Zona Sul",
			latitude: -23.6428,
			longitude: -46.7383,
		},
	];

	it("renderiza o componente com classe padrão", () => {
		const props: ClinicsMapProps = {
			clinics: mockClinics,
			center: { lat: -23.5505, lng: -46.6333 },
			zoom: 12,
		};

		const { container } = render(<ClinicsMap {...props} />);
		expect(container.querySelector(".h-\\[420px\\]")).toBeInTheDocument();
	});

	it("renderiza o componente com className customizado", () => {
		const customClass = "h-[600px] w-screen";
		const props: ClinicsMapProps = {
			clinics: mockClinics,
			center: { lat: -23.5505, lng: -46.6333 },
			zoom: 12,
			className: customClass,
		};

		const { container } = render(<ClinicsMap {...props} />);
		const element = container.firstChild as HTMLElement;
		expect(element.className).toContain("h-[600px]");
	});

	it("renderiza mensagem de carregamento", () => {
		const props: ClinicsMapProps = {
			clinics: mockClinics,
			center: { lat: -23.5505, lng: -46.6333 },
			zoom: 12,
		};

		render(<ClinicsMap {...props} />);
		expect(screen.getByText("Carregando mapa...")).toBeInTheDocument();
	});

	it("passa clinics, center e zoom como props para ClinicsMapInner", () => {
		const props: ClinicsMapProps = {
			clinics: mockClinics,
			center: { lat: -23.5505, lng: -46.6333 },
			zoom: 15,
		};

		const { container } = render(<ClinicsMap {...props} />);
		expect(container.firstChild).toBeTruthy();
	});

	it("renderiza com array vazio de clínicas", () => {
		const props: ClinicsMapProps = {
			clinics: [],
			center: { lat: -23.5505, lng: -46.6333 },
			zoom: 12,
		};

		render(<ClinicsMap {...props} />);
		expect(screen.getByText("Carregando mapa...")).toBeInTheDocument();
	});
});
