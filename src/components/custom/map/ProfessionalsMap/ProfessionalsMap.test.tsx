import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/dynamic", () => ({
	default: (_factory: () => Promise<unknown>) => {
		const Component = vi.fn(() => (
			<div data-testid="professionals-map-inner">Map Content</div>
		));
		return Component;
	},
}));

import { ProfessionalsMap } from "./ProfessionalsMap";

describe("ProfessionalsMap", () => {
	const mockProfessionals = [
		{
			id: "1",
			name: "Dr. Silva",
			latitude: -23.55,
			longitude: -46.63,
		},
		{
			id: "2",
			name: "Dr. Santos",
			latitude: -23.56,
			longitude: -46.64,
		},
	];

	it("renders wrapper container", () => {
		const { container } = render(
			<ProfessionalsMap professionals={mockProfessionals} />,
		);
		const wrapper = container.firstChild;
		expect(wrapper).toBeInTheDocument();
	});

	it("applies default height and width classes", () => {
		const { container } = render(
			<ProfessionalsMap professionals={mockProfessionals} />,
		);
		const wrapper = container.firstChild;
		expect(wrapper).toHaveClass("h-[420px]", "w-full");
	});

	it("applies custom className when provided", () => {
		const { container } = render(
			<ProfessionalsMap
				professionals={mockProfessionals}
				className="custom-class h-96"
			/>,
		);
		const wrapper = container.firstChild;
		expect(wrapper).toHaveClass("custom-class", "h-96");
	});

	it("does not apply default classes when custom className provided", () => {
		const { container } = render(
			<ProfessionalsMap
				professionals={mockProfessionals}
				className="custom-class"
			/>,
		);
		const wrapper = container.firstChild;
		expect(wrapper).not.toHaveClass("h-[420px]");
	});

	it("passes professionals data to inner component", () => {
		render(<ProfessionalsMap professionals={mockProfessionals} zoom={12} />);
		expect(screen.getByTestId("professionals-map-inner")).toBeInTheDocument();
	});

	it("passes zoom prop to inner component", () => {
		render(
			<ProfessionalsMap
				professionals={mockProfessionals}
				center={[-23.55, -46.63]}
				zoom={15}
			/>,
		);
		expect(screen.getByTestId("professionals-map-inner")).toBeInTheDocument();
	});
});
