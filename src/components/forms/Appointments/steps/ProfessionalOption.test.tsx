import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ProfessionalResponse } from "@/features/professionals";
import { SPECIALTY_LABELS } from "@/utils/constants/profession-specialties";
import { ProfessionalOption } from "./ProfessionalOption";

vi.mock("@/components/ui/command", () => ({
	CommandItem: ({
		children,
		onSelect,
	}: {
		children: React.ReactNode;
		onSelect?: () => void;
	}) => (
		// biome-ignore lint/a11y/noStaticElementInteractions: mock stub
		// biome-ignore lint/a11y/useKeyWithClickEvents: mock stub
		<div onClick={onSelect}>{children}</div>
	),
}));

vi.mock("@/components/ui/avatar", () => ({
	Avatar: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	AvatarFallback: ({ children }: { children: React.ReactNode }) => (
		<span>{children}</span>
	),
}));

describe("ProfessionalOption", () => {
	it("renders professional name", () => {
		const professional: ProfessionalResponse = {
			id: "1",
			name: "João Silva",
			specialty: "CARDIOLOGIA",
		} as ProfessionalResponse;

		render(
			<ProfessionalOption
				professional={professional}
				isSelected={false}
				onSelect={() => {}}
			/>,
		);
		expect(screen.getByText("João Silva")).toBeInTheDocument();
	});

	it("renders specialty label from SPECIALTY_LABELS", () => {
		const professional: ProfessionalResponse = {
			id: "1",
			name: "João Silva",
			specialty: "CARDIOLOGIA",
		} as ProfessionalResponse;

		render(
			<ProfessionalOption
				professional={professional}
				isSelected={false}
				onSelect={() => {}}
			/>,
		);
		expect(screen.getByText(SPECIALTY_LABELS.CARDIOLOGIA)).toBeInTheDocument();
	});

	it("renders initials in AvatarFallback", () => {
		const professional: ProfessionalResponse = {
			id: "1",
			name: "João Silva",
			specialty: "CARDIOLOGIA",
		} as ProfessionalResponse;

		render(
			<ProfessionalOption
				professional={professional}
				isSelected={false}
				onSelect={() => {}}
			/>,
		);
		expect(screen.getByText("JS")).toBeInTheDocument();
	});

	it("calls onSelect when clicked", async () => {
		const user = userEvent.setup();
		const onSelect = vi.fn();
		const professional: ProfessionalResponse = {
			id: "1",
			name: "João Silva",
			specialty: "CARDIOLOGIA",
		} as ProfessionalResponse;

		const { container } = render(
			<ProfessionalOption
				professional={professional}
				isSelected={false}
				onSelect={onSelect}
			/>,
		);
		const clickableDiv = container.querySelector("div");
		if (clickableDiv) {
			await user.click(clickableDiv);
		}
		expect(onSelect).toHaveBeenCalled();
	});

	it("check mark visible when isSelected is true", () => {
		const professional: ProfessionalResponse = {
			id: "1",
			name: "João Silva",
			specialty: "CARDIOLOGIA",
		} as ProfessionalResponse;

		const { container } = render(
			<ProfessionalOption
				professional={professional}
				isSelected={true}
				onSelect={() => {}}
			/>,
		);
		expect(container.querySelector(".opacity-100")).toBeInTheDocument();
	});
});
