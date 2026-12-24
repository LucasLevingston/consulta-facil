import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock(
	"@/components/services/services-card/use-get-professional-services",
	() => ({
		useGetProfessionalServices: vi.fn(),
	}),
);

vi.mock("./ConsultationOnlyServicesSection", () => ({
	ConsultationOnlyServicesSection: ({
		services,
	}: {
		services: Array<{ id: string }>;
	}) => (
		<div data-testid="consultation-only-services">
			{services.length} services
		</div>
	),
}));

vi.mock("@/utils/format-brl", () => ({
	formatBRL: (value: number) => `R$ ${value}`,
}));

import { useGetProfessionalServices } from "@/components/services/services-card/use-get-professional-services";
import { ServiceSelector } from "./ServiceSelector";

const mockUseGetProfessionalServices = vi.mocked(useGetProfessionalServices);

describe("ServiceSelector", () => {
	it("renders loading state", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [],
			isLoading: true,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText(/carregando serviços/i)).toBeInTheDocument();
	});

	it("renders consultation option", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Consulta")).toBeInTheDocument();
	});

	it("displays consultation price in BRL format", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={150}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText(/r\$ 150/i)).toBeInTheDocument();
	});

	it("displays alternative text when price is undefined", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={undefined}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText(/valor a combinar/i)).toBeInTheDocument();
	});

	it("renders direct services as buttons", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [
				{
					id: "service1",
					name: "Consulta com Exame",
					description: "Consulta completa com exame físico",
					price: 200,
					durationMinutes: 30,
					requiresConsultation: false,
					active: true,
				},
			],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Consulta com Exame")).toBeInTheDocument();
		expect(
			screen.getByText(/consulta completa com exame físico/i),
		).toBeInTheDocument();
	});

	it("displays service description when present", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [
				{
					id: "service1",
					name: "Service Name",
					description: "Service Description",
					price: 200,
					durationMinutes: 30,
					requiresConsultation: false,
					active: true,
				},
			],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Service Description")).toBeInTheDocument();
	});

	it("displays service price and duration", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [
				{
					id: "service1",
					name: "Service",
					price: 250,
					durationMinutes: 45,
					requiresConsultation: false,
					active: true,
				},
			],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText(/r\$ 250.*45 min/i)).toBeInTheDocument();
	});

	it("calls onChange when consultation is clicked", async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		mockUseGetProfessionalServices.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value="service1"
				onChange={onChange}
			/>,
		);
		const consultationBtn = screen.getByRole("button", { name: /consulta/i });
		await user.click(consultationBtn);
		expect(onChange).toHaveBeenCalledWith(null);
	});

	it("highlights selected consultation", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		const consultationBtn = screen.getByRole("button", { name: /consulta/i });
		expect(consultationBtn).toHaveClass("border-primary", "bg-primary/5");
	});

	it("renders consultation only services section", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [
				{
					id: "service1",
					name: "Service",
					requiresConsultation: true,
					active: true,
					price: 100,
					durationMinutes: 30,
				},
			],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(
			screen.getByTestId("consultation-only-services"),
		).toBeInTheDocument();
	});

	it("filters inactive services", () => {
		mockUseGetProfessionalServices.mockReturnValue({
			data: [
				{
					id: "service1",
					name: "Active Service",
					requiresConsultation: false,
					active: true,
					price: 100,
					durationMinutes: 30,
				},
				{
					id: "service2",
					name: "Inactive Service",
					requiresConsultation: false,
					active: false,
					price: 100,
					durationMinutes: 30,
				},
			],
			isLoading: false,
		} as never);
		render(
			<ServiceSelector
				professionalId="123"
				consultationPrice={100}
				value={null}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("Active Service")).toBeInTheDocument();
		expect(screen.queryByText("Inactive Service")).not.toBeInTheDocument();
	});
});
