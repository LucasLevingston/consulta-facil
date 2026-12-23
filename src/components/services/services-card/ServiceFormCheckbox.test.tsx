import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ServiceFormCheckbox } from "./ServiceFormCheckbox";

function makeForm(checked = false) {
	return {
		watch: vi.fn().mockReturnValue(checked),
		setValue: vi.fn(),
	} as any;
}

describe("ServiceFormCheckbox", () => {
	it("renders label text", () => {
		render(<ServiceFormCheckbox form={makeForm()} />);
		expect(screen.getByText("Requer consulta prévia")).toBeInTheDocument();
	});

	it("renders checkbox unchecked by default", () => {
		render(<ServiceFormCheckbox form={makeForm(false)} />);
		expect(
			screen.getByRole("checkbox", { name: /Requer consulta prévia/i }),
		).not.toBeChecked();
	});

	it("renders checkbox checked when form value is true", () => {
		render(<ServiceFormCheckbox form={makeForm(true)} />);
		expect(
			screen.getByRole("checkbox", { name: /Requer consulta prévia/i }),
		).toBeChecked();
	});
});
