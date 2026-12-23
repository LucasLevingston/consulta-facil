import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ModalityStep } from "./ModalityStep";

const mockOnChange = vi.fn();

vi.mock("@/components/ui/form", () => ({
	FormField: ({ render: renderFn }: any) =>
		renderFn({ field: { value: "IN_PERSON", onChange: mockOnChange } }),
	FormItem: ({ children }: any) => <div>{children}</div>,
	FormMessage: () => null,
}));

describe("ModalityStep", () => {
	it("renders Modalidade heading", () => {
		render(<ModalityStep control={{} as any} />);
		expect(screen.getByText("Modalidade")).toBeInTheDocument();
	});

	it("renders both modality options", () => {
		render(<ModalityStep control={{} as any} />);
		expect(screen.getByText("Presencial")).toBeInTheDocument();
		expect(screen.getByText("Online")).toBeInTheDocument();
	});

	it("renders step number", () => {
		render(<ModalityStep control={{} as any} step={3} />);
		expect(screen.getByText("3")).toBeInTheDocument();
	});

	it("calls onChange when option clicked", async () => {
		mockOnChange.mockClear();
		render(<ModalityStep control={{} as any} />);
		await userEvent.click(screen.getByText("Online"));
		expect(mockOnChange).toHaveBeenCalledWith("ONLINE");
	});
});
