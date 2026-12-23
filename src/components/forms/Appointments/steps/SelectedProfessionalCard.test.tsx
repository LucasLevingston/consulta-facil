import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SelectedProfessionalCard } from "./SelectedProfessionalCard";

const professional = { name: "Dr. Carlos", specialty: "CARDIOLOGIA" } as never;

describe("SelectedProfessionalCard", () => {
	it("renders professional name", () => {
		render(
			<SelectedProfessionalCard
				professional={professional}
				showClear={false}
				onClear={vi.fn()}
			/>,
		);
		expect(screen.getByText("Dr. Carlos")).toBeInTheDocument();
	});

	it("renders specialty label", () => {
		render(
			<SelectedProfessionalCard
				professional={professional}
				showClear={false}
				onClear={vi.fn()}
			/>,
		);
		expect(screen.getByText("Cardiologia")).toBeInTheDocument();
	});

	it("hides clear button when showClear is false", () => {
		render(
			<SelectedProfessionalCard
				professional={professional}
				showClear={false}
				onClear={vi.fn()}
			/>,
		);
		expect(screen.queryByRole("button")).not.toBeInTheDocument();
	});

	it("shows clear button when showClear is true", () => {
		render(
			<SelectedProfessionalCard
				professional={professional}
				showClear={true}
				onClear={vi.fn()}
			/>,
		);
		expect(screen.getByRole("button")).toBeInTheDocument();
	});

	it("calls onClear when clear button is clicked", async () => {
		const onClear = vi.fn();
		render(
			<SelectedProfessionalCard
				professional={professional}
				showClear={true}
				onClear={onClear}
			/>,
		);
		await userEvent.click(screen.getByRole("button"));
		expect(onClear).toHaveBeenCalledOnce();
	});
});
