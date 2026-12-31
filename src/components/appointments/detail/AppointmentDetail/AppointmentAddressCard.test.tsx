import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentAddressCard } from "./AppointmentAddressCard";

const address = {
	address: "Rua das Flores",
	streetNumber: "100",
	neighborhood: "Centro",
	city: "Patos",
	state: "PB",
};

function renderCard(overrides: Partial<AppointmentResponse>) {
	const appointment = {
		id: "apt-1",
		modality: "IN_PERSON",
		status: "CONFIRMED",
		professionalAddress: address,
		...overrides,
	} as AppointmentResponse;
	return render(<AppointmentAddressCard appointment={appointment} />);
}

describe("AppointmentAddressCard", () => {
	it("shows the full address for a confirmed in-person appointment", () => {
		renderCard({});

		expect(screen.getByText("Endereço do atendimento")).toBeInTheDocument();
		expect(screen.getByText("Rua das Flores, 100")).toBeInTheDocument();
		expect(screen.getByText("Patos - PB")).toBeInTheDocument();
	});

	it("renders nothing for an online appointment", () => {
		const { container } = renderCard({ modality: "ONLINE" });

		expect(container).toBeEmptyDOMElement();
	});

	it("renders nothing for a canceled appointment", () => {
		const { container } = renderCard({ status: "CANCELED" });

		expect(container).toBeEmptyDOMElement();
	});

	it("renders nothing when the API did not send an address", () => {
		const { container } = renderCard({ professionalAddress: null });

		expect(container).toBeEmptyDOMElement();
	});
});
