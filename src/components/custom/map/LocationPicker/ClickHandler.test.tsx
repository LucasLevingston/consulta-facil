import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ClickHandler } from "./ClickHandler";

vi.mock("react-leaflet", () => ({
	useMapEvents: vi.fn((handlers) => {
		handlers.click({ latlng: { lat: -23.5505, lng: -46.6333 } });
		return null;
	}),
}));

describe("ClickHandler", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders without error", () => {
		const mockOnLocationSelect = vi.fn();
		const { container } = render(
			<ClickHandler onLocationSelect={mockOnLocationSelect} />,
		);
		expect(container).toBeTruthy();
	});

	it("returns null as it is an invisible component", () => {
		const mockOnLocationSelect = vi.fn();
		const { container } = render(
			<ClickHandler onLocationSelect={mockOnLocationSelect} />,
		);
		expect(container.firstChild).toBeNull();
	});

	it("calls onLocationSelect with latitude and longitude on map click", () => {
		const mockOnLocationSelect = vi.fn();
		render(<ClickHandler onLocationSelect={mockOnLocationSelect} />);
		expect(mockOnLocationSelect).toHaveBeenCalledWith(-23.5505, -46.6333);
	});

	it("passes correct prop type to useMapEvents handler", () => {
		const mockOnLocationSelect = vi.fn();
		render(<ClickHandler onLocationSelect={mockOnLocationSelect} />);
		expect(mockOnLocationSelect).toHaveBeenCalled();
		expect(typeof mockOnLocationSelect.mock.calls[0][0]).toBe("number");
		expect(typeof mockOnLocationSelect.mock.calls[0][1]).toBe("number");
	});

	it("accepts the onLocationSelect callback prop", () => {
		const mockCallback = vi.fn();
		const { rerender } = render(
			<ClickHandler onLocationSelect={mockCallback} />,
		);
		expect(mockCallback).toHaveBeenCalled();
		vi.clearAllMocks();
		const newCallback = vi.fn();
		rerender(<ClickHandler onLocationSelect={newCallback} />);
		expect(newCallback).toHaveBeenCalled();
	});
});
