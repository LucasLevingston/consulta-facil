import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/StatusBadge", () => ({
	StatusBadge: ({ status }: { status: string }) => (
		<div data-testid="status-badge">{status}</div>
	),
}));
vi.mock("@/components/table/AppointmentActions", () => ({
	AppointmentActions: ({ appointment }: { appointment: { id: string } }) => (
		<div data-testid={`appointment-actions-${appointment.id}`}>Actions</div>
	),
}));
vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		asChild,
		className,
		...props
	}: {
		children: React.ReactNode;
		asChild?: boolean;
		className?: string;
	} & Record<string, unknown>) => {
		if (asChild) {
			return <div data-testid="button-link">{children}</div>;
		}
		return (
			<button type="button" {...props}>
				{children}
			</button>
		);
	},
}));
vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => (
		<a href={href} data-testid="next-link">
			{children}
		</a>
	),
}));
vi.mock("@/lib/utils/format-date-time", () => ({
	formatDateTime: (_date: Date) => ({
		dateTime: "2024-01-15 10:30",
	}),
}));

import { makeColumns } from "./columns";

describe("makeColumns", () => {
	it("returns array of column definitions", () => {
		const columns = makeColumns();

		expect(Array.isArray(columns)).toBe(true);
		expect(columns.length).toBeGreaterThan(0);
	});

	it("includes index column as first column", () => {
		const columns = makeColumns();

		expect(columns[0].header).toBe("#");
	});

	it("includes patient name column", () => {
		const columns = makeColumns();
		const patientColumn = columns.find(
			(col) => col.accessorKey === "patientName",
		);

		expect(patientColumn).toBeDefined();
		expect(patientColumn?.header).toBe("Paciente");
	});

	it("includes status column", () => {
		const columns = makeColumns();
		const statusColumn = columns.find((col) => col.accessorKey === "status");

		expect(statusColumn).toBeDefined();
		expect(statusColumn?.header).toBe("Status");
	});

	it("includes scheduled date column", () => {
		const columns = makeColumns();
		const dateColumn = columns.find((col) => col.accessorKey === "scheduledAt");

		expect(dateColumn).toBeDefined();
		expect(dateColumn?.header).toBe("Data");
	});

	it("includes professional name column", () => {
		const columns = makeColumns();
		const profColumn = columns.find(
			(col) => col.accessorKey === "professionalName",
		);

		expect(profColumn).toBeDefined();
		expect(profColumn?.header).toBe("Profissional");
	});

	it("includes actions column", () => {
		const columns = makeColumns();
		const actionsColumn = columns.find((col) => col.id === "actions");

		expect(actionsColumn).toBeDefined();
	});

	it("renders index cell correctly", () => {
		const columns = makeColumns();
		const indexColumn = columns[0];

		const mockRow = {
			index: 2,
		};

		const { container } = render(
			indexColumn.cell?.(
				{ row: mockRow } as never,
				0,
				null,
			) as React.ReactElement,
		);

		expect(container.textContent).toBe("3");
	});

	it("renders patient name cell with fallback dash when empty", () => {
		const columns = makeColumns();
		const patientColumn = columns.find(
			(col) => col.accessorKey === "patientName",
		);

		const mockRow = {
			original: { patientName: null },
		};

		const { container } = render(
			patientColumn?.cell?.(
				{ row: mockRow } as never,
				0,
				null,
			) as React.ReactElement,
		);

		expect(container.textContent).toContain("—");
	});

	it("renders patient name cell with value when provided", () => {
		const columns = makeColumns();
		const patientColumn = columns.find(
			(col) => col.accessorKey === "patientName",
		);

		const mockRow = {
			original: { patientName: "João Silva" },
		};

		const { container } = render(
			patientColumn?.cell?.(
				{ row: mockRow } as never,
				0,
				null,
			) as React.ReactElement,
		);

		expect(container.textContent).toContain("João Silva");
	});

	it("renders status badge in status column", () => {
		const columns = makeColumns();
		const statusColumn = columns.find((col) => col.accessorKey === "status");

		const mockRow = {
			original: { status: "CONFIRMED" },
		};

		render(
			statusColumn?.cell?.(
				{ row: mockRow } as never,
				0,
				null,
			) as React.ReactElement,
		);

		expect(screen.getByTestId("status-badge")).toBeInTheDocument();
	});

	it("renders formatted date time in date column", () => {
		const columns = makeColumns();
		const dateColumn = columns.find((col) => col.accessorKey === "scheduledAt");

		const mockRow = {
			original: {
				scheduledAt: "2024-01-15T10:30:00Z",
			},
		};

		const { container } = render(
			dateColumn?.cell?.(
				{ row: mockRow } as never,
				0,
				null,
			) as React.ReactElement,
		);

		expect(container.textContent).toContain("2024-01-15 10:30");
	});

	it("renders professional name with fallback dash when empty", () => {
		const columns = makeColumns();
		const profColumn = columns.find(
			(col) => col.accessorKey === "professionalName",
		);

		const mockRow = {
			original: { professionalName: undefined },
		};

		const { container } = render(
			profColumn?.cell?.(
				{ row: mockRow } as never,
				0,
				null,
			) as React.ReactElement,
		);

		expect(container.textContent).toContain("—");
	});

	it("renders actions cell with view link and appointment actions", () => {
		const columns = makeColumns();
		const actionsColumn = columns.find((col) => col.id === "actions");

		const mockRow = {
			original: {
				id: "apt-123",
				patientName: "João",
				status: "CONFIRMED",
				scheduledAt: "2024-01-15T10:30:00Z",
				professionalName: "Dr. Silva",
			},
		};

		render(
			actionsColumn?.cell?.(
				{ row: mockRow } as never,
				0,
				null,
			) as React.ReactElement,
		);

		expect(
			screen.getByTestId("appointment-actions-apt-123"),
		).toBeInTheDocument();
	});

	it("renders actions header correctly", () => {
		const columns = makeColumns();
		const actionsColumn = columns.find((col) => col.id === "actions");

		const { container } = render(
			actionsColumn?.header?.() as React.ReactElement,
		);

		expect(container.textContent).toContain("Ações");
	});

	it("contains 6 columns total", () => {
		const columns = makeColumns();

		expect(columns.length).toBe(6);
	});
});
