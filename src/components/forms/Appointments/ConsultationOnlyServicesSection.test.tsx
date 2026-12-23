import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ConsultationOnlyServicesSection } from "./ConsultationOnlyServicesSection";

function makeService(overrides = {}) {
	return {
		id: "s1",
		name: "Ultrassonografia",
		description: "Exame de imagem",
		price: 15000,
		durationMinutes: 30,
		...overrides,
	} as any;
}

describe("ConsultationOnlyServicesSection", () => {
	it("renders nothing when services is empty", () => {
		const { container } = render(
			<ConsultationOnlyServicesSection services={[]} />,
		);
		expect(container.firstChild).toBeNull();
	});

	it("renders service name", () => {
		render(<ConsultationOnlyServicesSection services={[makeService()]} />);
		expect(screen.getByText("Ultrassonografia")).toBeInTheDocument();
	});

	it("renders service description", () => {
		render(<ConsultationOnlyServicesSection services={[makeService()]} />);
		expect(screen.getByText("Exame de imagem")).toBeInTheDocument();
	});

	it("renders formatted price and duration", () => {
		render(<ConsultationOnlyServicesSection services={[makeService()]} />);
		expect(screen.getByText(/R\$.*150|150.*min|30 min/)).toBeInTheDocument();
	});

	it("renders requer consulta prévia badge", () => {
		render(<ConsultationOnlyServicesSection services={[makeService()]} />);
		expect(screen.getByText("requer consulta prévia")).toBeInTheDocument();
	});
});
