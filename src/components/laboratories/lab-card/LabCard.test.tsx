import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Calendar: () => null,
	Clock: () => null,
}));

vi.mock("next/image", () => ({
	default: ({ src, alt }: { src: string; alt: string }) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img src={src} alt={alt} data-testid="lab-image" />
	),
}));

vi.mock("@/components/laboratories/slot-picker-dialog", () => ({
	SlotPickerDialog: ({ open }: { open: boolean }) =>
		open ? <div data-testid="slot-picker">Slot Picker Dialog</div> : null,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		...props
	}: {
		children: React.ReactNode;
		onClick?: () => unknown;
		disabled?: boolean;
	} & Record<string, unknown>) => (
		<button onClick={onClick} disabled={disabled} {...props} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("./LabCardHours", () => ({
	LabCardHours: ({ showHours }: { showHours: boolean }) =>
		showHours ? <div data-testid="lab-hours">Lab Hours</div> : null,
}));

vi.mock("./LabCardInfo", () => ({
	LabCardInfo: ({ lab }: { lab: { name: string } }) => (
		<div data-testid="lab-info">{lab.name}</div>
	),
}));

import type { ExamLabResponse } from "@/features/exams";
import { LabCard } from "./LabCard";

describe("LabCard", () => {
	const baseLab: ExamLabResponse = {
		id: "lab-1",
		name: "Laboratório Central",
		address: "Rua Principal, 123",
		city: "São Paulo",
		imageUrl: "https://example.com/lab.jpg",
		phone: "(11) 3456-7890",
		hours: [
			{
				dayOfWeek: "MONDAY",
				isOpen: true,
				startTime: "08:00",
				endTime: "18:00",
			},
			{
				dayOfWeek: "TUESDAY",
				isOpen: true,
				startTime: "08:00",
				endTime: "18:00",
			},
			{
				dayOfWeek: "SUNDAY",
				isOpen: false,
				startTime: null,
				endTime: null,
			},
		],
		examsOffered: [],
		createdAt: "2024-01-01T00:00:00Z",
		updatedAt: "2024-01-01T00:00:00Z",
	};

	it("renders lab card with image", () => {
		render(<LabCard lab={baseLab} examRequestId={null} />);
		expect(screen.getByTestId("lab-image")).toBeInTheDocument();
		expect(screen.getByTestId("lab-image")).toHaveAttribute(
			"src",
			"https://example.com/lab.jpg",
		);
	});

	it("renders lab info component", () => {
		render(<LabCard lab={baseLab} examRequestId={null} />);
		expect(screen.getByText("Laboratório Central")).toBeInTheDocument();
	});

	it("renders view hours button when no examRequestId", () => {
		render(<LabCard lab={baseLab} examRequestId={null} />);
		expect(screen.getByText("Ver horários")).toBeInTheDocument();
	});

	it("renders schedule button when examRequestId is provided", () => {
		render(<LabCard lab={baseLab} examRequestId="exam-123" />);
		expect(screen.getByText("Agendar aqui")).toBeInTheDocument();
	});

	it("toggles hours visibility when view hours button clicked", async () => {
		render(<LabCard lab={baseLab} examRequestId={null} />);
		expect(screen.queryByTestId("lab-hours")).not.toBeInTheDocument();
		const viewHoursButton = screen.getByText("Ver horários");
		await userEvent.click(viewHoursButton);
		expect(screen.getByTestId("lab-hours")).toBeInTheDocument();
		expect(screen.getByText("Ocultar horários")).toBeInTheDocument();
	});
});
