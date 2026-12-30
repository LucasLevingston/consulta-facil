import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/features/schedule", () => ({
	DAYS_OF_WEEK: [
		"MONDAY",
		"TUESDAY",
		"WEDNESDAY",
		"THURSDAY",
		"FRIDAY",
		"SATURDAY",
		"SUNDAY",
	],
	useTranslateDay: vi.fn((day: string) => day),
}));

vi.mock("./use-save-clinic-working-hours", () => ({
	useSaveClinicWorkingHours: vi.fn(() => ({
		mutateAsync: vi.fn().mockResolvedValue(undefined),
		isPending: false,
	})),
}));

vi.mock("./ClinicHoursRow", () => ({
	ClinicHoursRow: ({ row, onUpdate }: never) => (
		<div data-testid={`hours-row-${row.dayOfWeek}`}>
			<input
				type="checkbox"
				checked={row.isOpen}
				onChange={(e) => onUpdate(row.dayOfWeek, { isOpen: e.target.checked })}
				data-testid={`toggle-${row.dayOfWeek}`}
			/>
			<input
				type="time"
				value={row.openTime}
				onChange={(e) => onUpdate(row.dayOfWeek, { openTime: e.target.value })}
				data-testid={`open-${row.dayOfWeek}`}
			/>
			<input
				type="time"
				value={row.closeTime}
				onChange={(e) => onUpdate(row.dayOfWeek, { closeTime: e.target.value })}
				data-testid={`close-${row.dayOfWeek}`}
			/>
		</div>
	),
}));

import { ClinicHoursEditor } from "./ClinicHoursEditor";

describe("ClinicHoursEditor", () => {
	it("renders save button", () => {
		render(<ClinicHoursEditor clinicId="clinic-1" savedHours={[]} />);
		expect(
			screen.getByRole("button", { name: "Salvar horários" }),
		).toBeInTheDocument();
	});

	it("renders all days of week", () => {
		render(<ClinicHoursEditor clinicId="clinic-1" savedHours={[]} />);
		expect(screen.getByTestId("hours-row-MONDAY")).toBeInTheDocument();
		expect(screen.getByTestId("hours-row-TUESDAY")).toBeInTheDocument();
		expect(screen.getByTestId("hours-row-FRIDAY")).toBeInTheDocument();
		expect(screen.getByTestId("hours-row-SATURDAY")).toBeInTheDocument();
		expect(screen.getByTestId("hours-row-SUNDAY")).toBeInTheDocument();
	});

	it("initializes weekdays as open and weekends as closed", () => {
		render(<ClinicHoursEditor clinicId="clinic-1" savedHours={[]} />);
		expect(
			(screen.getByTestId("toggle-MONDAY") as HTMLInputElement).checked,
		).toBe(true);
		expect(
			(screen.getByTestId("toggle-SATURDAY") as HTMLInputElement).checked,
		).toBe(false);
		expect(
			(screen.getByTestId("toggle-SUNDAY") as HTMLInputElement).checked,
		).toBe(false);
	});

	it("initializes with default opening times", () => {
		render(<ClinicHoursEditor clinicId="clinic-1" savedHours={[]} />);
		expect((screen.getByTestId("open-MONDAY") as HTMLInputElement).value).toBe(
			"08:00",
		);
		expect((screen.getByTestId("close-MONDAY") as HTMLInputElement).value).toBe(
			"18:00",
		);
	});

	it("updates row state when user changes open time", async () => {
		const user = userEvent.setup();
		render(<ClinicHoursEditor clinicId="clinic-1" savedHours={[]} />);

		const openInput = screen.getByTestId("open-MONDAY") as HTMLInputElement;
		await user.clear(openInput);
		await user.type(openInput, "09:00");

		expect(openInput.value).toBe("09:00");
	});

	it("updates row state when user toggles day open/closed", async () => {
		const user = userEvent.setup();
		render(<ClinicHoursEditor clinicId="clinic-1" savedHours={[]} />);

		const toggle = screen.getByTestId("toggle-MONDAY") as HTMLInputElement;
		await user.click(toggle);

		expect(toggle.checked).toBe(false);
	});

	it("updates row state when user changes close time", async () => {
		const user = userEvent.setup();
		render(<ClinicHoursEditor clinicId="clinic-1" savedHours={[]} />);

		const closeInput = screen.getByTestId("close-MONDAY") as HTMLInputElement;
		await user.clear(closeInput);
		await user.type(closeInput, "17:00");

		expect(closeInput.value).toBe("17:00");
	});

	it("mantém a edição do usuário quando os horários salvos chegam depois", async () => {
		const user = userEvent.setup();
		const saved = [
			{
				dayOfWeek: "MONDAY",
				isOpen: true,
				openTime: "09:00",
				closeTime: "17:00",
			},
		] as never;
		const { rerender } = render(
			<ClinicHoursEditor clinicId="clinic-1" savedHours={[]} />,
		);

		await user.click(screen.getByTestId("toggle-MONDAY"));
		rerender(<ClinicHoursEditor clinicId="clinic-1" savedHours={saved} />);

		expect(
			(screen.getByTestId("toggle-MONDAY") as HTMLInputElement).checked,
		).toBe(false);
	});
});
